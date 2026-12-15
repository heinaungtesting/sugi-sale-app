import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Pool } from 'pg';

// Runs the real SQL against a disposable PostgreSQL database that already has
// the Prisma migrations applied. Opt in with CUSTOMER_INFO_TEST_DATABASE_URL;
// the suite TRUNCATEs product tables, so never point it at a shared database.
const databaseUrl = process.env.CUSTOMER_INFO_TEST_DATABASE_URL;
// The test product is a kampo (第2類) medicine: its text is admin-only.
const ADMIN = { medicineDetail: true };
const STAFF = { medicineDetail: false };

describe.skipIf(!databaseUrl)('customer info repository (PostgreSQL)', () => {
  let repo: typeof import('@/repositories/customer-info-repository');
  let pool: Pool;
  let productId: number;
  let privateProductId: number;
  let officialSource: number;
  let reviewSource: number;
  const reviewer = { id: 0, username: 'reviewer' };

  async function rowId(language: string, field: string) {
    const result = await pool.query(`SELECT id FROM product_customer_info WHERE product_id = $1 AND item_key = '' AND language = $2 AND field_key = $3`, [productId, language, field]);
    return Number(result.rows[0].id);
  }

  const REQUIRED = ['display_name', 'unique_features', 'purpose', 'risks', 'ingredients'] as const;

  beforeAll(async () => {
    process.env.DATABASE_URL = databaseUrl;
    ({ pool } = await import('@/lib/db'));
    repo = await import('@/repositories/customer-info-repository');
    await pool.query('TRUNCATE product_customer_info, enrichment_audit, enrichment_sources, products, sugi_users RESTART IDENTITY CASCADE');
    const user = await pool.query(`INSERT INTO sugi_users (username, display_name, pin_hash, role) VALUES ('reviewer', 'Reviewer', 'x', 'admin') RETURNING id`);
    reviewer.id = Number(user.rows[0].id);
    const product = await pool.query(`INSERT INTO products (product_name, product_type, risk_class) VALUES ('葛根湯エキス錠', 'kampo', 'class2') RETURNING id`);
    productId = Number(product.rows[0].id);
    const privateProduct = await pool.query(`INSERT INTO products (product_name, user_id) VALUES ('私の商品', $1) RETURNING id`, [reviewer.id]);
    privateProductId = Number(privateProduct.rows[0].id);
    const sources = await pool.query(
      `INSERT INTO enrichment_sources (product_id, url, source_type, is_official, fetch_status)
       VALUES ($1, 'https://example.jp/insert.pdf', 'official_pdf', TRUE, 'ok'),
              ($1, 'https://example.jp/reviews', 'review_aggregate', FALSE, 'ok')
       RETURNING id`,
      [productId],
    );
    officialSource = Number(sources.rows[0].id);
    reviewSource = Number(sources.rows[1].id);
  });


  it('refuses private products and non-official sources', async () => {
    const row = { language: 'ja' as const, field_key: 'purpose' as const, body: '風邪のひきはじめに', source_ids: [officialSource], ja_source_hash: null, model_id: null, prompt_version: null };
    expect(await repo.ingestCustomerInfo({ product_id: privateProductId, rows: [row] })).toEqual({ ok: false, code: 'not_found' });
    const bad = await repo.ingestCustomerInfo({ product_id: productId, rows: [{ ...row, source_ids: [reviewSource] }] });
    expect(bad).toMatchObject({ ok: false, code: 'invalid_sources' });
  });

  it('drafts Japanese and translations, and refuses a translation of a different source', async () => {
    const ja = REQUIRED.map((field) => ({ language: 'ja' as const, field_key: field, body: `JA ${field}`, source_ids: [officialSource], ja_source_hash: null, model_id: 'm', prompt_version: 'v1' }));
    const drafted = await repo.ingestCustomerInfo({ product_id: productId, rows: ja });
    expect(drafted.ok && drafted.written.every((row) => row.outcome === 'drafted')).toBe(true);

    const wrong = await repo.ingestCustomerInfo({ product_id: productId, rows: [{ language: 'en', field_key: 'purpose', body: 'EN purpose', source_ids: [officialSource], ja_source_hash: 'not-the-hash', model_id: null, prompt_version: null }] });
    expect(wrong).toMatchObject({ ok: false, code: 'ja_source_changed' });

    const en = REQUIRED.map((field) => ({ language: 'en' as const, field_key: field, body: `EN ${field}`, source_ids: [officialSource], ja_source_hash: repo.hashJaBody(`JA ${field}`), model_id: 'm', prompt_version: 'v1' }));
    expect((await repo.ingestCustomerInfo({ product_id: productId, rows: en })).ok).toBe(true);
    const status = await pool.query(`SELECT DISTINCT status FROM product_customer_info WHERE product_id = $1`, [productId]);
    expect(status.rows).toEqual([{ status: 'draft' }]);
  });

  it('will not publish a translation before its Japanese source', async () => {
    const result = await repo.reviewCustomerInfoRow(await rowId('en', 'purpose'), { action: 'approve', body: null }, reviewer);
    expect(result).toEqual({ ok: false, code: 'ja_not_published' });
  });

  it('publishes a card only when every required field is approved, with one audit row per approval', async () => {
    const before = Number((await pool.query('SELECT COUNT(*) FROM enrichment_audit WHERE event = $1', ['customer_info_approve'])).rows[0].count);
    for (const field of REQUIRED) {
      expect((await repo.reviewCustomerInfoRow(await rowId('ja', field), { action: 'approve', body: null }, reviewer)).ok).toBe(true);
    }
    for (const field of REQUIRED.slice(0, -1)) {
      expect((await repo.reviewCustomerInfoRow(await rowId('en', field), { action: 'approve', body: null }, reviewer)).ok).toBe(true);
    }
    expect(await repo.getCustomerInfoCards(productId, 'en', ADMIN)).toEqual({ status: 'unavailable', available_languages: [] });

    await repo.reviewCustomerInfoRow(await rowId('en', 'ingredients'), { action: 'approve', body: null }, reviewer);
    const lookup = await repo.getCustomerInfoCards(productId, 'en', ADMIN);
    expect(lookup.status).toBe('ok');
    if (lookup.status === 'ok') {
      expect(lookup.items).toHaveLength(1);
      expect(lookup.items[0]).toMatchObject({ item_key: '', layout: 'classic', product_name: '葛根湯エキス錠' });
      expect(lookup.items[0].fields.unique_features).toBe('EN unique_features');
      expect(lookup.items[0].available_languages).toEqual(['en']);
    }
    expect(await repo.getCustomerInfoCards(productId, 'zh-Hans', ADMIN)).toMatchObject({ status: 'unavailable' });
    expect(await repo.getCustomerInfoCards(privateProductId, 'en', ADMIN)).toEqual({ status: 'not_found' });
    const after = Number((await pool.query('SELECT COUNT(*) FROM enrichment_audit WHERE event = $1', ['customer_info_approve'])).rows[0].count);
    expect(after - before).toBe(REQUIRED.length * 2);
  });

  it('hides a medicine card from staff without medicine access, on the server', async () => {
    expect(await repo.getCustomerInfoCards(productId, 'en', STAFF)).toEqual({ status: 'restricted' });
    // Every language answers the same, so staff can't tell which languages exist.
    expect(await repo.getCustomerInfoCards(productId, 'zh-Hans', STAFF)).toEqual({ status: 'restricted' });
    expect(await repo.getCustomerInfoCards(privateProductId, 'en', STAFF)).toEqual({ status: 'not_found' });
  });

  it('never puts a medicine card in the offline bundle, only its id', async () => {
    const bundle = await repo.getCustomerInfoBundle(0);
    expect(bundle.products).toEqual([]);
    expect(bundle.carded_product_ids).toEqual([]);
    expect(bundle.restricted_product_ids).toEqual([productId]);
    expect(JSON.stringify(bundle)).not.toContain('EN purpose');
    expect(await repo.getCustomerInfoBundle(bundle.version)).toMatchObject({ products: [], carded_product_ids: [], restricted_product_ids: [productId] });
  });

  it('marks translations stale and hides the card when the Japanese source changes', async () => {
    const { version } = await repo.getCustomerInfoBundle(0);
    const result = await repo.reviewCustomerInfoRow(await rowId('ja', 'purpose'), { action: 'approve', body: 'JA purpose (改訂)' }, reviewer);
    expect(result.ok && result.staled_row_ids).toEqual([await rowId('en', 'purpose')]);
    expect(await repo.getCustomerInfoCards(productId, 'en', ADMIN)).toMatchObject({ status: 'unavailable' });

    const bundle = await repo.getCustomerInfoBundle(version);
    expect(bundle.version).toBeGreaterThan(version);
    expect(bundle.carded_product_ids).toEqual([]);
    expect(bundle.restricted_product_ids).toEqual([]);
  });

  it('rejects with a reason and audits it', async () => {
    const id = await rowId('en', 'purpose');
    const result = await repo.reviewCustomerInfoRow(id, { action: 'reject', reason: 'out of date' }, reviewer);
    expect(result).toMatchObject({ ok: true, status: 'rejected' });
    const audit = await pool.query(`SELECT details FROM enrichment_audit WHERE event = 'customer_info_reject' ORDER BY id DESC LIMIT 1`);
    expect(audit.rows[0].details).toMatchObject({ row_id: id, reason: 'out of date', status_after: 'rejected' });
  });

  it('blocks effect claims on a plain health food', async () => {
    expect(await repo.setProductClassification(productId, 'supplement', 'food', reviewer)).toBe(true);
    const result = await repo.reviewCustomerInfoRow(await rowId('ja', 'unique_features'), { action: 'approve', body: '免疫力を高める' }, reviewer);
    expect(result).toEqual({ ok: false, code: 'blocked_claims', blocked: ['免疫力', '免疫'] });
  });

  it('guide rows on another item survive a Hermes Japanese approve', async () => {
    for (const [language, field, body] of [['en', 'display_name', 'Guide EN'], ['en', 'what', 'What EN'], ['en', 'limits', 'Limits EN'], ['ja', 'display_name', 'ガイド'], ['ja', 'what', '何'], ['ja', 'limits', '注意']]) {
      await pool.query(
        `INSERT INTO product_customer_info (product_id, item_key, language, field_key, body, status, generated_by, reviewed_by, reviewed_at)
         VALUES ($1, 'kakkonto-guide', $2, $3, $4, 'published', 'product-space-v32', $5, now())`,
        [productId, language, field, body, reviewer.id],
      );
    }
    const result = await repo.reviewCustomerInfoRow(await rowId('ja', 'display_name'), { action: 'approve', body: 'JA display_name (改訂)' }, reviewer);
    expect(result.ok).toBe(true);
    const guide = await pool.query(`SELECT DISTINCT status FROM product_customer_info WHERE product_id = $1 AND item_key = 'kakkonto-guide'`, [productId]);
    expect(guide.rows).toEqual([{ status: 'published' }]);
    const lookup = await repo.getCustomerInfoCards(productId, 'ja', ADMIN);
    expect(lookup).toMatchObject({ status: 'ok', items: [{ item_key: 'kakkonto-guide', layout: 'guide' }] });
  });

  it('approves caution text on a supplement but still blocks selling claims', async () => {
    const insert = async (field: string, body: string) => Number((await pool.query(
      `INSERT INTO product_customer_info (product_id, item_key, language, field_key, body, status, generated_by)
       VALUES ($1, 'kakkonto-guide', 'zh-Hant', $2, $3, 'draft', 'product-space-v32') RETURNING id`,
      [productId, field, body],
    )).rows[0].id);
    const limits = await insert('limits', '治療中の方は医師に相談');
    expect(await repo.reviewCustomerInfoRow(limits, { action: 'approve', body: null }, reviewer)).toMatchObject({ ok: true, status: 'published' });
    const what = await insert('what', '病気が治る');
    expect(await repo.reviewCustomerInfoRow(what, { action: 'approve', body: null }, reviewer)).toMatchObject({ ok: false, code: 'blocked_claims' });
  });

  it("a registered claim only exempts its own item's text", async () => {
    await pool.query(
      `INSERT INTO product_customer_info (product_id, item_key, language, field_key, body, status, reviewed_by, reviewed_at)
       VALUES ($1, '', 'en', 'claim', 'Registered claim text', 'published', $2, now())
       ON CONFLICT (product_id, item_key, language, field_key) DO UPDATE SET status = 'published', reviewed_by = $2, reviewed_at = now()`,
      [productId, reviewer.id],
    );
    const what = Number((await pool.query(
      `INSERT INTO product_customer_info (product_id, item_key, language, field_key, body, status, generated_by)
       VALUES ($1, 'other-sku', 'en', 'what', 'It cures colds.', 'draft', 'product-space-v32') RETURNING id`,
      [productId],
    )).rows[0].id);
    expect(await repo.reviewCustomerInfoRow(what, { action: 'approve', body: null }, reviewer)).toMatchObject({ ok: false, code: 'blocked_claims' });
  });

  it('enforces that a published row has a reviewer', async () => {
    await expect(pool.query(`UPDATE product_customer_info SET status = 'published', reviewed_by = NULL WHERE id = $1`, [await rowId('en', 'risks')]))
      .rejects.toThrow(/product_customer_info_published_reviewed/);
  });
});

describe.skipIf(!databaseUrl)('Hermes settings and draft requests (PostgreSQL)', () => {
  it('stores the endpoint, keeps the token unless replaced, and hides it publicly', async () => {
    process.env.DATABASE_URL = databaseUrl;
    const { pool } = await import('@/lib/db');
    const settings = await import('@/repositories/app-settings-repository');
    const repo = await import('@/repositories/customer-info-repository');
    await pool.query('DELETE FROM app_settings');
    const user = await pool.query(`SELECT id FROM sugi_users ORDER BY id LIMIT 1`);
    const userId = Number(user.rows[0].id);

    await settings.saveHermesSettings({ endpoint_url: 'http://100.64.0.5:8787/drafts', token: 't'.repeat(20) }, userId);
    await settings.saveHermesSettings({ endpoint_url: 'http://100.64.0.5:9000/drafts', token: undefined }, userId);
    const stored = await settings.getHermesSettings();
    expect(stored).toMatchObject({ endpoint_url: 'http://100.64.0.5:9000/drafts', token: 't'.repeat(20), updated_by: 'Reviewer' });
    expect(settings.publicHermesSettings(stored)).not.toHaveProperty('token');

    await settings.saveHermesSettings({ endpoint_url: null, token: null }, userId);
    expect((await settings.getHermesSettings()).endpoint_url).toBeNull();

    const product = await pool.query(`SELECT id FROM products WHERE user_id IS NULL LIMIT 1`);
    const draft = await repo.getDraftRequestProduct(Number(product.rows[0].id));
    expect(draft?.sources.map((source) => source.source_type)).toEqual(['official_pdf']);
    expect(draft?.existing.length).toBeGreaterThan(0);
    const jaRow = draft?.existing.find((row) => row.language === 'ja' && row.field_key === 'purpose');
    expect(jaRow?.body).toBe('JA purpose (改訂)');
    expect(jaRow?.ja_source_hash).toBe(repo.hashJaBody('JA purpose (改訂)'));
    expect(draft?.existing.find((row) => row.language === 'en')?.body).toBeNull();
    const privateProduct = await pool.query(`SELECT id FROM products WHERE user_id IS NOT NULL LIMIT 1`);
    expect(await repo.getDraftRequestProduct(Number(privateProduct.rows[0].id))).toBeNull();

    await repo.recordDraftRequest(Number(product.rows[0].id), { id: userId, username: 'reviewer' }, { outcome: 'accepted' });
    const audit = await pool.query(`SELECT details FROM enrichment_audit WHERE event = 'customer_info_draft_requested'`);
    expect(audit.rows[0].details).toMatchObject({ outcome: 'accepted', requested_by_id: userId });
  });
});

afterAll(async () => {
  if (!databaseUrl) return;
  const { pool } = await import('@/lib/db');
  await pool.end();
});
