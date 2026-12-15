import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const migrationPath = join(
  process.cwd(),
  'prisma/migrations/20260821_initial_sugi_schema/migration.sql',
);

describe('Prisma initial migration contract', () => {
  it('preserves the PostgreSQL-only schema behavior without data mutations', () => {
    const migration = readFileSync(migrationPath, 'utf8');
    const requiredSql = [
      'CREATE SCHEMA IF NOT EXISTS "sugi"',
      'CREATE EXTENSION IF NOT EXISTS pg_trgm',
      'CREATE UNLOGGED TABLE "sugi"."sugi_rate_limits"',
      'GENERATED ALWAYS AS (quantity * points_per_item) STORED',
      'uniq_sales_logs_user_idem',
      'uniq_sales_logs_daily_product',
      'idx_products_name_trgm',
      'idx_product_variants_label_trgm',
      'idx_enrichment_jobs_claim',
      'CHECK (request_count >= 0)',
      'CHECK (quantity > 0)',
      'CHECK (points_per_item >= 0)',
    ];

    for (const sql of requiredSql) {
      expect(migration).toContain(sql);
    }

    expect(migration).not.toContain('INSERT INTO "sugi"."sugi_users"');
    expect(migration).not.toContain('SUGI_DEFAULT_PIN');
    expect(migration).not.toContain('UPDATE "sugi"."products" SET category');
    expect(migration).not.toMatch(/^\s*(?:INSERT|UPDATE|DELETE)\b/im);
    expect(migration).not.toMatch(/^\s*WITH\b/im);
  });
});

describe('Product Space content migration', () => {
  it('adds item_key, zh-Hant and guide field keys', () => {
    const migration = readFileSync(
      join(process.cwd(), 'prisma/migrations/20261208_product_space_content/migration.sql'),
      'utf8',
    );
    expect(migration).toMatch(/^BEGIN;/m);
    expect(migration).toMatch(/^COMMIT;/m);
    expect(migration).toContain(`ADD COLUMN "item_key" TEXT NOT NULL DEFAULT ''`);
    expect(migration).toContain(`'zh-Hant'`);
    for (const key of ['what', 'why', 'features', 'best_for', 'limits', 'dose', 'supports', 'say']) {
      expect(migration).toContain(`'${key}'`);
    }
    expect(migration).toContain('DROP INDEX IF EXISTS "sugi"."product_customer_info_product_language_field_key"');
    expect(migration).toContain('CREATE UNIQUE INDEX "product_customer_info_product_item_language_field_key"');
    expect(migration).not.toMatch(/^\s*(?:INSERT|DELETE)\b/im);
  });
});

describe('Korean and Thai content migration', () => {
  it('only widens the language check to ko and th', () => {
    const migration = readFileSync(
      join(process.cwd(), 'prisma/migrations/20261214_customer_info_ko_th/migration.sql'),
      'utf8',
    );
    expect(migration).toMatch(/^BEGIN;/m);
    expect(migration).toMatch(/^COMMIT;/m);
    expect(migration).toContain('DROP CONSTRAINT IF EXISTS "product_customer_info_language_check"');
    expect(migration).toContain(`('ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'th')`);
    expect(migration).not.toMatch(/^\s*(?:INSERT|UPDATE|DELETE|DROP TABLE|TRUNCATE)\b/im);
  });
});

describe('Official sources field migration', () => {
  it('only widens the field key check to sources', () => {
    const migration = readFileSync(
      join(process.cwd(), 'prisma/migrations/20261215_customer_info_sources/migration.sql'),
      'utf8',
    );
    expect(migration).toMatch(/^BEGIN;/m);
    expect(migration).toMatch(/^COMMIT;/m);
    expect(migration).toContain('DROP CONSTRAINT IF EXISTS "product_customer_info_field_key_check"');
    for (const key of ['display_name', 'unique_features', 'claim', 'what', 'features', 'supports', 'say', 'sources']) {
      expect(migration).toContain(`'${key}'`);
    }
    expect(migration).not.toMatch(/^\s*(?:INSERT|UPDATE|DELETE|DROP TABLE|TRUNCATE)\b/im);
  });
});
