import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CARD_COPY, CUSTOMER_LANGUAGES, parseSourceLines, safeSourceUrl } from '@/domain/customer-info/customer-info';
import {
  buildImportRows,
  classificationFor,
  sourceLines,
  withTranslations,
  type ProductSpaceRecord,
  type ProductSpaceTranslations,
} from '@/domain/customer-info/product-space';

const load = (path: string) => JSON.parse(readFileSync(join(process.cwd(), path), 'utf8'));
const records = load('data/product-space/products.json') as ProductSpaceRecord[];
const translations = load('data/product-space/translations.json') as ProductSpaceTranslations;
const byId = (id: string) => records.find((record) => record.id === id)!;

describe('official source links', () => {
  it('every source in the export is an official https page', () => {
    for (const record of records) {
      expect(() => sourceLines(record), record.id).not.toThrow();
      for (const source of record.sources ?? []) {
        expect(['pmda', 'caa', 'maker'], record.id).toContain(source.kind);
      }
    }
  });

  it('medicines with a PMDA page list it first', () => {
    for (const record of records.filter((r) => classificationFor(r).product_type === 'medicine')) {
      const kinds = (record.sources ?? []).map((source) => source.kind);
      if (kinds.includes('pmda')) expect(kinds[0], record.id).toBe('pmda');
    }
    expect(byId('chondroitin').sources?.[0].url).toMatch(/^https:\/\/www\.pmda\.go\.jp\//);
  });

  it('writes the same sources row in every language', () => {
    const [record] = withTranslations([byId('bufferin-dx')], { 'bufferin-dx': translations['bufferin-dx'] });
    const rows = buildImportRows(record).filter((row) => row.field_key === 'sources');
    expect(rows.map((row) => row.language).sort()).toEqual(['en', 'ja', 'ko', 'th', 'zh-Hans', 'zh-Hant']);
    expect(new Set(rows.map((row) => row.body)).size).toBe(1);
    expect(parseSourceLines(rows[0].body)).toEqual(
      (record.sources ?? []).map((source) => ({ title: source.title, url: source.url })),
    );
  });

  it('skips the row when a product has no source', () => {
    const record = { ...structuredClone(byId('guard-kowa')), sources: [] };
    expect(buildImportRows(record).some((row) => row.field_key === 'sources')).toBe(false);
  });

  it('refuses links that are not https or titles that break the line format', () => {
    const base = byId('guard-kowa');
    expect(() => sourceLines({ id: 'x', sources: [{ title: 'a', url: 'http://example.jp/', kind: 'maker' }] })).toThrow(/https/);
    expect(() => sourceLines({ id: 'x', sources: [{ title: 'a', url: 'javascript:alert(1)', kind: 'maker' }] })).toThrow(/https/);
    expect(() => sourceLines({ id: 'x', sources: [{ title: 'a | b', url: 'https://example.jp/', kind: 'maker' }] })).toThrow(/title/);
    expect(() => sourceLines({ id: 'x', sources: [{ title: 'a', url: 'https://example.jp/', kind: 'blog' as 'maker' }] })).toThrow(/kind/);
    expect(sourceLines(base)).not.toBe('');
  });

  it('shows only safe https links', () => {
    expect(safeSourceUrl('https://www.pmda.go.jp/x')).toBe('https://www.pmda.go.jp/x');
    expect(safeSourceUrl('http://www.pmda.go.jp/x')).toBeNull();
    expect(safeSourceUrl('javascript:alert(1)')).toBeNull();
    expect(safeSourceUrl('https://user:pw@example.jp/')).toBeNull();
    expect(parseSourceLines('添付文書 | https://www.pmda.go.jp/a\nbad | javascript:alert(1)\nno separator\n | https://example.jp/')).toEqual([
      { title: '添付文書', url: 'https://www.pmda.go.jp/a' },
    ]);
  });

  it('every language has a heading for the sources section', () => {
    for (const language of CUSTOMER_LANGUAGES) expect(CARD_COPY[language].sections.sources).toBeTruthy();
  });
});
