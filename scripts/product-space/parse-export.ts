// Usage: npx tsx scripts/product-space/parse-export.ts <export.md>
// Writes data/product-space/products.json, which the import reads.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseProductSpaceExport } from '../../domain/customer-info/product-space';

const input = process.argv[2];
if (!input) {
  console.error('usage: tsx scripts/product-space/parse-export.ts <export.md>');
  process.exit(1);
}
const records = parseProductSpaceExport(readFileSync(input, 'utf8'));
const output = join(process.cwd(), 'data/product-space/products.json');
writeFileSync(output, `${JSON.stringify(records, null, 2)}\n`);
console.log(`wrote ${records.length} products to ${output}`);
