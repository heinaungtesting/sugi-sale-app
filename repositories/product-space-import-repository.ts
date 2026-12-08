import type { PoolClient } from 'pg';
import { pool } from '@/lib/db';
import { findBlockedClaims, isClaimCheckedField, requiresClaimBlocklist, type ProductType } from '@/domain/customer-info/customer-info';
import {
  IMPORT_SOURCE,
  buildImportRows,
  categoryFor,
  classificationFor,
  importStamp,
  type ProductSpaceRecord,
} from '@/domain/customer-info/product-space';

export type ProductSpaceMatch = { productId: number } | { create: true };

export type ImportInput = {
  records: ProductSpaceRecord[];
  matches: Record<string, ProductSpaceMatch>;
  reviewerUsername: string;
  /** Runs everything, reports, then rolls back. */
  dryRun: boolean;
};

type RowRef = { productId: number; item: string; language: string; field: string };

export type ImportReport = {
  created: Array<{ exportId: string; productId: number; name: string }>;
  classified: number[];
  rows: {
    inserted: number;
    updated: number;
    unchanged: number;
    kept_edited: RowRef[];
    drafted: Array<RowRef & { words: string[] }>;
  };
};

const SHARED_ACTIVE = 'is_active = TRUE AND user_id IS NULL';

async function reviewerId(client: PoolClient, username: string): Promise<number> {
  const found = await client.query<{ id: string }>(
    `SELECT id FROM sugi_users WHERE username = $1 AND role = 'admin' AND is_active = TRUE`,
    [username],
  );
  if (!found.rows[0]) throw new Error(`reviewer not found or not admin: ${username}`);
  return Number(found.rows[0].id);
}

/** Every matched product must exist, be active and shared; checked before any write. */
async function checkMatches(client: PoolClient, input: ImportInput) {
  const missingRecords = Object.keys(input.matches).filter((id) => !input.records.some((record) => record.id === id));
  const unmatched = input.records.filter((record) => !input.matches[record.id]).map((record) => record.id);
  if (unmatched.length) throw new Error(`no match for: ${unmatched.join(', ')}`);
  if (missingRecords.length) throw new Error(`matches name unknown export ids: ${missingRecords.join(', ')}`);

  const wanted = Object.entries(input.matches).flatMap(([exportId, match]) => ('productId' in match ? [[exportId, match.productId] as const] : []));
  const found = await client.query<{ id: string }>(
    `SELECT id FROM products WHERE id = ANY($1::bigint[]) AND ${SHARED_ACTIVE}`,
    [wanted.map(([, id]) => id)],
  );
  const ok = new Set(found.rows.map((row) => Number(row.id)));
  const bad = wanted.filter(([, id]) => !ok.has(id)).map(([exportId, id]) => `${exportId} → #${id}`);
  if (bad.length) throw new Error(`matched products missing, inactive or private: ${bad.join(', ')}`);
}

async function createProduct(client: PoolClient, record: ProductSpaceRecord): Promise<number> {
  await client.query(
    `INSERT INTO products (product_name, category, point_value, nicknames)
     VALUES ($1, $2, 0, $3::text[])
     ON CONFLICT (product_name) DO NOTHING`,
    [record.nameJa, categoryFor(record), [record.nameEn, record.id]],
  );
  const row = await client.query<{ id: string; is_active: boolean; user_id: string | null }>(
    'SELECT id, is_active, user_id FROM products WHERE product_name = $1',
    [record.nameJa],
  );
  const product = row.rows[0];
  if (!product?.is_active || product.user_id !== null) {
    throw new Error(`${record.id}: a private or inactive product already uses the name ${record.nameJa}`);
  }
  return Number(product.id);
}

/**
 * Upserts the export into product_customer_info in one transaction. A row is
 * only overwritten while it is still the import's own, unedited text.
 */
export async function runProductSpaceImport(input: ImportInput): Promise<ImportReport> {
  const client = await pool.connect();
  const report: ImportReport = { created: [], classified: [], rows: { inserted: 0, updated: 0, unchanged: 0, kept_edited: [], drafted: [] } };
  try {
    await client.query('BEGIN');
    const reviewer = await reviewerId(client, input.reviewerUsername);
    await checkMatches(client, input);

    const productFor = new Map<string, number>();
    for (const record of input.records) {
      const match = input.matches[record.id];
      if ('productId' in match) {
        productFor.set(record.id, match.productId);
        continue;
      }
      const existed = await client.query('SELECT 1 FROM products WHERE product_name = $1', [record.nameJa]);
      const productId = await createProduct(client, record);
      productFor.set(record.id, productId);
      if (existed.rowCount === 0) report.created.push({ exportId: record.id, productId, name: record.nameJa });
    }

    // Only products still at the defaults take the export's classification, and
    // only when every item on that product agrees: the badge is per product.
    const classes = new Map<number, Set<string>>();
    for (const record of input.records) {
      const productId = productFor.get(record.id)!;
      const set = classes.get(productId) ?? new Set<string>();
      set.add(JSON.stringify(classificationFor(record)));
      classes.set(productId, set);
    }
    for (const [productId, set] of classes) {
      if (set.size !== 1) continue;
      const { product_type, risk_class } = JSON.parse([...set][0]) as ReturnType<typeof classificationFor>;
      if (product_type === 'other' && risk_class === null) continue;
      const updated = await client.query(
        `UPDATE products SET product_type = $2, risk_class = $3, updated_at = now()
         WHERE id = $1 AND product_type = 'other' AND risk_class IS NULL`,
        [productId, product_type, risk_class],
      );
      if (updated.rowCount) report.classified.push(productId);
    }

    for (const record of input.records) {
      const productId = productFor.get(record.id)!;
      const product = await client.query<{ product_type: ProductType }>('SELECT product_type FROM products WHERE id = $1', [productId]);
      const productType = product.rows[0].product_type;
      for (const row of buildImportRows(record)) {
        const ref: RowRef = { productId, item: record.id, language: row.language, field: row.field_key };
        const claim = await client.query(
          `SELECT 1 FROM product_customer_info
           WHERE product_id = $1 AND item_key = $3 AND language = $2 AND field_key = 'claim' AND status = 'published'`,
          [productId, row.language, record.id],
        );
        const words = requiresClaimBlocklist(productType, (claim.rowCount ?? 0) > 0) && isClaimCheckedField(row.field_key)
          ? findBlockedClaims(row.body)
          : [];
        const status = words.length > 0 ? 'draft' : 'published';

        const existing = await client.query<{ id: string; body: string; generated_by: string; prompt_version: string | null }>(
          `SELECT id, body, generated_by, prompt_version FROM product_customer_info
           WHERE product_id = $1 AND item_key = $2 AND language = $3 AND field_key = $4 FOR UPDATE`,
          [productId, record.id, row.language, row.field_key],
        );
        const current = existing.rows[0];
        if (current && current.body === row.body) {
          report.rows.unchanged += 1;
          continue;
        }
        if (current && (current.generated_by !== IMPORT_SOURCE || current.prompt_version !== importStamp(current.body))) {
          report.rows.kept_edited.push(ref);
          continue;
        }
        if (status === 'draft') report.rows.drafted.push({ ...ref, words });
        if (current) {
          await client.query(
            `UPDATE product_customer_info
             SET body = $2, status = $3, prompt_version = $4, reject_reason = NULL,
                 reviewed_by = CASE WHEN $3 = 'published' THEN $5::bigint END,
                 reviewed_at = CASE WHEN $3 = 'published' THEN now() END,
                 content_version = nextval('customer_info_content_version_seq'),
                 updated_at = now()
             WHERE id = $1`,
            [current.id, row.body, status, importStamp(row.body), reviewer],
          );
          report.rows.updated += 1;
        } else {
          await client.query(
            `INSERT INTO product_customer_info
               (product_id, item_key, language, field_key, body, status, generated_by, prompt_version, reviewed_by, reviewed_at)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8,
                     CASE WHEN $6 = 'published' THEN $9::bigint END,
                     CASE WHEN $6 = 'published' THEN now() END)`,
            [productId, record.id, row.language, row.field_key, row.body, status, IMPORT_SOURCE, importStamp(row.body), reviewer],
          );
          report.rows.inserted += 1;
        }
      }
    }

    if (!input.dryRun) {
      await client.query(
        `INSERT INTO sugi_activity_logs (actor_user_id, action, summary, details)
         VALUES ($1, 'product_space_import', $2, $3::jsonb)`,
        [
          reviewer,
          `Product Space取込: 新規${report.rows.inserted}件・更新${report.rows.updated}件・商品作成${report.created.length}件`,
          JSON.stringify({
            created: report.created,
            classified: report.classified,
            inserted: report.rows.inserted,
            updated: report.rows.updated,
            unchanged: report.rows.unchanged,
            kept_edited: report.rows.kept_edited.length,
            drafted: report.rows.drafted.length,
          }),
        ],
      );
    }
    await client.query(input.dryRun ? 'ROLLBACK' : 'COMMIT');
    return report;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
