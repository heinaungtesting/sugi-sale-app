import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PRODUCT_SPACE_LANGS, parseProductSpaceExport } from '@/domain/customer-info/product-space';

const markdown = readFileSync(join(process.cwd(), 'tests/fixtures/product-space-export.md'), 'utf8');
const records = parseProductSpaceExport(markdown);
const byId = (id: string) => records.find((record) => record.id === id)!;

describe('Product Space export parser', () => {
  it('parses all 58 products in export order', () => {
    expect(records).toHaveLength(58);
    expect(records[0].id).toBe('guard-kowa');
    expect(records.at(-1)?.id).toBe('elixir-retinol-l');
    expect(new Set(records.map((record) => record.id)).size).toBe(58);
  });

  it('every product has name, what and limits in all four languages', () => {
    for (const record of records) {
      for (const lang of PRODUCT_SPACE_LANGS) {
        expect(record.text[lang].name, `${record.id} ${lang}`).toBeTruthy();
        expect(record.text[lang].what, `${record.id} ${lang}`).toBeTruthy();
        expect(record.text[lang].limits, `${record.id} ${lang}`).toBeTruthy();
      }
    }
  });

  it('reads guard-kowa header, lists and languages', () => {
    const record = byId('guard-kowa');
    expect(record).toMatchObject({ nameJa: 'ザ・ガードコーワ整腸錠α³＋', nameEn: 'The Guard Kowa Intestinal Tablets α³+', brand: 'kowa', cat: 'medicine', classification: '第3類医薬品', quasi: false });
    expect(record.text.en.features).toHaveLength(12);
    expect(record.supports.ja).toHaveLength(10);
    expect(record.supports.en[0]).toMatch(/^Natto bacteria powder 10mg/);
    expect(record.text.ja.say).toBeTruthy();
    expect(record.text.en.dose).toMatch(/^Take after each meal/);
    expect(record.text['zh-Hant'].name).toBe('The Guard Kowa 整腸片 α³+');
    expect(record.text['zh-Hans'].best).toBe('排便不规律、软便与便秘交替、腹胀不适的顾客。');
  });

  it('counts classifications and quasi-drugs like the export summary', () => {
    expect(records.filter((record) => record.classification).length).toBe(17);
    expect(records.filter((record) => record.quasi).length).toBe(6);
    expect(records.filter((record) => record.cat === 'supplement').length).toBe(25);
  });

  it('never takes the staff-only Japanese text', () => {
    expect(byId('guard-kowa').text.ja.what.startsWith('腸の調子を整える第3類医薬品です')).toBe(false);
  });
});
