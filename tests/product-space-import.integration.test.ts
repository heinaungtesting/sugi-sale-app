import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Pool } from 'pg';
import { withTranslations, type ProductSpaceRecord, type ProductSpaceTranslations } from '@/domain/customer-info/product-space';

// Runs against a disposable PostgreSQL database with the migrations applied.
// Uses its own variable (and database) because the suite TRUNCATEs products
// and vitest runs files in parallel with the customer-info suite.
const databaseUrl = process.env.PRODUCT_SPACE_TEST_DATABASE_URL;

const all = JSON.parse(readFileSync(join(process.cwd(), 'data/product-space/products.json'), 'utf8')) as ProductSpaceRecord[];
const translations = JSON.parse(readFileSync(join(process.cwd(), 'data/product-space/translations.json'), 'utf8')) as ProductSpaceTranslations;
const record = (id: string) => structuredClone(all.find((candidate) => candidate.id === id)!);
const translated = (id: string, review?: string) => withTranslations([record(id)], { [id]: { ...translations[id], review } })[0];

describe.skipIf(!databaseUrl)('Product Space import (PostgreSQL)', () => {

// Medicine cards (guard-kowa) are admin-only; these checks read as an admin.
const ADMIN = { medicineDetail: true };
  let pool: Pool;
  let importer: typeof import('@/repositories/product-space-import-repository');
  let repo: typeof import('@/repositories/customer-info-repository');
  const ids = { arouge: 0, guard: 0, supplement: 0, privateProduct: 0, reviewer: 0 };
  let records: ProductSpaceRecord[];
  let matches: Record<string, { productId: number } | { create: true }>;

  const run = (dryRun = false, overrides: Partial<{ records: ProductSpaceRecord[]; matches: typeof matches }> = {}) =>
    importer.runProductSpaceImport({ records: overrides.records ?? records, matches: overrides.matches ?? matches, reviewerUsername: 'reviewer', dryRun });
  const count = async (sql: string, params: unknown[] = []) => Number((await pool.query(sql, params)).rows[0].count);

  beforeAll(async () => {
    process.env.DATABASE_URL = databaseUrl;
    ({ pool } = await import('@/lib/db'));
    importer = await import('@/repositories/product-space-import-repository');
    repo = await import('@/repositories/customer-info-repository');
    await pool.query('TRUNCATE product_customer_info, enrichment_audit, sugi_activity_logs, products, sugi_users RESTART IDENTITY CASCADE');
    ids.reviewer = Number((await pool.query(`INSERT INTO sugi_users (username, display_name, pin_hash, role) VALUES ('reviewer', 'Reviewer', 'x', 'admin') RETURNING id`)).rows[0].id);
    await pool.query(`INSERT INTO sugi_users (username, display_name, pin_hash, role) VALUES ('staff', 'Staff', 'x', 'user')`);
    const insert = async (name: string, userId: number | null = null) =>
      Number((await pool.query('INSERT INTO products (product_name, user_id) VALUES ($1, $2) RETURNING id', [name, userId])).rows[0].id);
    ids.arouge = await insert('アルージェ');
    ids.guard = await insert('ザ・ガードコーワ 整腸錠 α3+');
    ids.supplement = await insert('テストサプリ');
    ids.privateProduct = await insert('私の商品', ids.reviewer);

    // A translation marked for review must land as ko/th drafts.
    const blocked = translated('vc60000', 'wording under review');
    blocked.id = 'blocked-supp';
    blocked.text.ja.what = '病気が治るサプリです。';
    blocked.text.ja.limits = '治療中の方は医師に相談してください。';
    records = [translated('guard-kowa'), record('arouge-lip'), record('arouge-liquid'), record('kakkisei'), blocked];
    matches = {
      'guard-kowa': { productId: ids.guard },
      'arouge-lip': { productId: ids.arouge },
      'arouge-liquid': { productId: ids.arouge },
      'kakkisei': { create: true },
      'blocked-supp': { productId: ids.supplement },
    };
  });

  afterAll(async () => {
    await pool?.end();
  });

  it('dry run writes nothing', async () => {
    const report = await run(true);
    expect(report.created).toHaveLength(1);
    expect(report.rows.inserted).toBeGreaterThan(100);
    expect(await count('SELECT count(*) FROM product_customer_info')).toBe(0);
    expect(await count(`SELECT count(*) FROM products WHERE product_name = $1`, [record('kakkisei').nameJa])).toBe(0);
    expect(await count('SELECT count(*) FROM sugi_activity_logs')).toBe(0);
  });

  it('refuses an unknown or private product before writing anything', async () => {
    await expect(run(false, { matches: { ...matches, 'guard-kowa': { productId: 999999 } } })).rejects.toThrow(/guard-kowa/);
    await expect(run(false, { matches: { ...matches, 'guard-kowa': { productId: ids.privateProduct } } })).rejects.toThrow(/guard-kowa/);
    await expect(importer.runProductSpaceImport({ records, matches, reviewerUsername: 'staff', dryRun: false })).rejects.toThrow(/reviewer/);
    expect(await count('SELECT count(*) FROM product_customer_info')).toBe(0);
  });

  it('imports, creates and classifies', async () => {
    const report = await run();
    expect(report.created).toEqual([expect.objectContaining({ exportId: 'kakkisei', name: record('kakkisei').nameJa })]);
    const created = await pool.query('SELECT point_value, category, nicknames, user_id FROM products WHERE id = $1', [report.created[0].productId]);
    expect(created.rows[0]).toMatchObject({ point_value: 0, category: 'ヘルスケア', user_id: null });
    expect(created.rows[0].nicknames).toEqual([record('kakkisei').nameEn, 'kakkisei']);

    const guard = await pool.query('SELECT product_type, risk_class FROM products WHERE id = $1', [ids.guard]);
    expect(guard.rows[0]).toEqual({ product_type: 'medicine', risk_class: 'class3' });

    // arouge-lip (not quasi) and arouge-liquid (quasi) disagree: one badge can't describe both.
    const arougeClass = await pool.query('SELECT product_type, risk_class FROM products WHERE id = $1', [ids.arouge]);
    expect(arougeClass.rows[0]).toEqual({ product_type: 'other', risk_class: null });
    expect(report.classified).not.toContain(ids.arouge);
    const arouge = await repo.getCustomerInfoCards(ids.arouge, 'en', ADMIN);
    expect(arouge.status === 'ok' && arouge.items.map((item) => item.item_key)).toEqual(['arouge-lip', 'arouge-liquid']);
    const guardJa = await repo.getCustomerInfoCards(ids.guard, 'ja', ADMIN);
    expect(guardJa).toMatchObject({ status: 'ok', items: [{ item_key: 'guard-kowa', layout: 'guide' }] });
    expect(await repo.getCustomerInfoCards(ids.guard, 'ja', { medicineDetail: false })).toEqual({ status: 'restricted' });
    expect(await repo.getCustomerInfoCards(ids.arouge, 'en', { medicineDetail: false })).toMatchObject({ status: 'ok' });
    const reviewed = await pool.query(`SELECT DISTINCT reviewed_by, generated_by FROM product_customer_info WHERE status = 'published'`);
    expect(reviewed.rows).toEqual([{ reviewed_by: String(ids.reviewer), generated_by: 'product-space-v32' }]);
    expect(await count(`SELECT count(*) FROM sugi_activity_logs WHERE action = 'product_space_import'`)).toBe(1);
  });

  it('drafts blocked selling text but publishes caution text', async () => {
    const rows = await pool.query(
      `SELECT field_key, status FROM product_customer_info WHERE product_id = $1 AND language = 'ja' AND field_key IN ('what', 'limits') ORDER BY field_key`,
      [ids.supplement],
    );
    expect(rows.rows).toEqual([{ field_key: 'limits', status: 'published' }, { field_key: 'what', status: 'draft' }]);
  });

  it('publishes Korean and Thai, but holds reviewed products as drafts', async () => {
    const guardKo = await repo.getCustomerInfoCards(ids.guard, 'ko', ADMIN);
    expect(guardKo).toMatchObject({ status: 'ok', items: [{ item_key: 'guard-kowa', layout: 'guide' }] });
    expect(await count(`SELECT count(*) FROM product_customer_info WHERE product_id = $1 AND language = 'th' AND status = 'published'`, [ids.guard])).toBe(10);
    expect(await count(`SELECT count(*) FROM product_customer_info WHERE product_id = $1 AND language IN ('ko', 'th') AND status <> 'draft'`, [ids.supplement])).toBe(0);
    expect(await count(`SELECT count(*) FROM product_customer_info WHERE product_id = $1 AND language IN ('ko', 'th') AND status = 'draft'`, [ids.supplement])).toBeGreaterThan(0);
    expect((await repo.getCustomerInfoCards(ids.supplement, 'ko', ADMIN)).status).not.toBe('ok');
  });

  it('re-run is idempotent and keeps admin edits', async () => {
    const version = await count('SELECT MAX(content_version) AS count FROM product_customer_info');
    const again = await run();
    expect(again.created).toEqual([]);
    expect(again.rows).toMatchObject({ inserted: 0, updated: 0, kept_edited: [] });
    expect(await count('SELECT MAX(content_version) AS count FROM product_customer_info')).toBe(version);

    const edited = Number((await pool.query(
      `SELECT id FROM product_customer_info WHERE product_id = $1 AND item_key = 'guard-kowa' AND language = 'en' AND field_key = 'say'`,
      [ids.guard],
    )).rows[0].id);
    expect((await repo.reviewCustomerInfoRow(edited, { action: 'approve', body: 'Ask our pharmacist.' }, { id: ids.reviewer, username: 'reviewer' })).ok).toBe(true);

    const third = await run();
    expect(third.rows.kept_edited).toEqual([{ productId: ids.guard, item: 'guard-kowa', language: 'en', field: 'say' }]);
    expect((await pool.query('SELECT body FROM product_customer_info WHERE id = $1', [edited])).rows[0].body).toBe('Ask our pharmacist.');
  });

  it('updates its own rows when the export text changes', async () => {
    const changed = records.map((candidate) => structuredClone(candidate));
    changed[0].text.en.why = 'A new reason.';
    const report = await run(false, { records: changed });
    expect(report.rows.updated).toBe(1);
    const why = await pool.query(
      `SELECT body FROM product_customer_info WHERE product_id = $1 AND item_key = 'guard-kowa' AND language = 'en' AND field_key = 'why'`,
      [ids.guard],
    );
    expect(why.rows[0].body).toBe('A new reason.');
  });
});
