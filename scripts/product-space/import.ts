// Usage: npm run import:product-space -- [--dry-run] --reviewer <admin username>
// Reads data/product-space/{products,matches,translations}.json and imports them
// into product_customer_info on DATABASE_URL. Safe to re-run: admin edits are kept.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { withTranslations, type ProductSpaceRecord, type ProductSpaceTranslations } from '../../domain/customer-info/product-space';
import type { ImportReport, ProductSpaceMatch } from '../../repositories/product-space-import-repository';

function argument(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

function print(report: ImportReport, dryRun: boolean) {
  const line = (ref: { productId: number; item: string; language: string; field: string }) => `#${ref.productId} ${ref.item} ${ref.language} ${ref.field}`;
  console.log(dryRun ? '── DRY RUN (nothing was written) ──' : '── Import finished ──');
  console.log(`products created: ${report.created.length}`);
  for (const product of report.created) console.log(`  + #${product.productId} ${product.name} (${product.exportId})`);
  console.log(`products classified: ${report.classified.length}`);
  console.log(`rows inserted: ${report.rows.inserted}, updated: ${report.rows.updated}, unchanged: ${report.rows.unchanged}`);
  console.log(`rows kept because an admin edited them: ${report.rows.kept_edited.length}`);
  for (const ref of report.rows.kept_edited) console.log(`  = ${line(ref)}`);
  console.log(`rows held as drafts (effect words or review): ${report.rows.drafted.length}`);
  for (const ref of report.rows.drafted) console.log(`  ! ${line(ref)}: ${ref.words.join(', ')}`);
}

async function main() {
  const reviewer = argument('--reviewer');
  const dryRun = process.argv.includes('--dry-run');
  if (!reviewer) throw new Error('usage: npm run import:product-space -- [--dry-run] --reviewer <admin username>');
  const dir = join(process.cwd(), 'data/product-space');
  const exported = JSON.parse(readFileSync(join(dir, 'products.json'), 'utf8')) as ProductSpaceRecord[];
  const translationsFile = join(dir, 'translations.json');
  const translations = existsSync(translationsFile)
    ? JSON.parse(readFileSync(translationsFile, 'utf8')) as ProductSpaceTranslations
    : {};
  const records = withTranslations(exported, translations, (id, problem) =>
    console.warn(`translations: skipped ${id} (held for review, English changed: ${problem}); redo its ko/th`));
  const matches = JSON.parse(readFileSync(join(dir, 'matches.json'), 'utf8')) as Record<string, ProductSpaceMatch>;
  // Imported after argument checks so a usage error never needs DATABASE_URL.
  const { runProductSpaceImport } = await import('../../repositories/product-space-import-repository');
  const { pool } = await import('../../lib/db');
  try {
    print(await runProductSpaceImport({ records, matches, reviewerUsername: reviewer, dryRun }), dryRun);
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
