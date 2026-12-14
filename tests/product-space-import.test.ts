import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { findBlockedClaims, isClaimCheckedField } from '@/domain/customer-info/customer-info';
import { buildImportRows, classificationFor, importStamp, type ProductSpaceRecord } from '@/domain/customer-info/product-space';

const load = (path: string) => JSON.parse(readFileSync(join(process.cwd(), path), 'utf8'));
const records = load('data/product-space/products.json') as ProductSpaceRecord[];
const matches = load('data/product-space/matches.json') as Record<string, { productId: number } | { create: true }>;
const byId = (id: string) => records.find((record) => record.id === id)!;

describe('Product Space import rows', () => {
  it('turns one product into nine fields in four languages', () => {
    const rows = buildImportRows(byId('guard-kowa'));
    expect(rows).toHaveLength(36);
    const features = rows.find((row) => row.language === 'en' && row.field_key === 'features')!;
    expect(features.body.split('\n')).toHaveLength(12);
    expect(rows.find((row) => row.language === 'zh-Hant' && row.field_key === 'display_name')?.body).toBe('The Guard Kowa 整腸片 α³+');
    expect(rows.find((row) => row.language === 'ja' && row.field_key === 'best_for')?.body).toBe(byId('guard-kowa').text.ja.best);
  });

  it('skips empty fields', () => {
    const record = structuredClone(byId('guard-kowa'));
    record.text.en.why = '';
    record.supports.ja = [];
    const rows = buildImportRows(record);
    expect(rows.some((row) => row.language === 'en' && row.field_key === 'why')).toBe(false);
    expect(rows.some((row) => row.language === 'ja' && row.field_key === 'supports')).toBe(false);
  });

  it('classifies medicines, quasi-drugs and supplements', () => {
    expect(classificationFor(byId('guard-kowa'))).toEqual({ product_type: 'medicine', risk_class: 'class3' });
    expect(classificationFor(byId('vc60000'))).toEqual({ product_type: 'supplement', risk_class: 'food' });
    const designated = records.find((record) => record.classification === '指定第2類医薬品')!;
    expect(classificationFor(designated).risk_class).toBe('designated2');
    const quasi = records.find((record) => record.quasi)!;
    expect(classificationFor(quasi)).toEqual({ product_type: 'other', risk_class: 'quasi_drug' });
    expect(classificationFor(byId('elixir-serum-aa'))).toEqual({ product_type: 'other', risk_class: 'quasi_drug' });
    expect(classificationFor(byId('ppt-shampoo'))).toEqual({ product_type: 'other', risk_class: null });
  });

  it('ships supplement text that the claim check would publish', () => {
    const flagged = records
      .filter((record) => classificationFor(record).product_type === 'supplement')
      .flatMap((record) => buildImportRows(record)
        .filter((row) => isClaimCheckedField(row.field_key))
        .map((row) => ({ item: record.id, language: row.language, field: row.field_key, words: findBlockedClaims(row.body) })))
      .filter((hit) => hit.words.length > 0);
    expect(flagged).toEqual([]);
  });

  it('stamps what it wrote with a short body hash', () => {
    expect(importStamp('abc')).toBe('export-v32:ba7816bf8f01cfea');
    expect(importStamp('abc')).not.toBe(importStamp('abd'));
  });

  it('has a confirmed match for every product', () => {
    expect(Object.keys(matches).sort()).toEqual(records.map((record) => record.id).sort());
    expect(Object.values(matches).filter((match) => 'create' in match)).toHaveLength(8);
    expect(matches['arouge-lip']).toEqual({ productId: 53 });
    expect(matches['arouge-liquid']).toEqual({ productId: 53 });
    expect(matches['prieclat-serum']).toEqual({ productId: 247 });
  });
});
