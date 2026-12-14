import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { findBlockedClaims, isClaimCheckedField } from '@/domain/customer-info/customer-info';
import {
  buildImportRows,
  classificationFor,
  importStamp,
  withTranslations,
  type ProductSpaceRecord,
  type ProductSpaceTranslations,
} from '@/domain/customer-info/product-space';

const load = (path: string) => JSON.parse(readFileSync(join(process.cwd(), path), 'utf8'));
const records = load('data/product-space/products.json') as ProductSpaceRecord[];
const matches = load('data/product-space/matches.json') as Record<string, { productId: number } | { create: true }>;
const byId = (id: string) => records.find((record) => record.id === id)!;
const translations = load('data/product-space/translations.json') as ProductSpaceTranslations;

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

describe('Korean and Thai translations', () => {
  const translated = withTranslations(records, translations);

  it('covers every product in both languages', () => {
    expect(Object.keys(translations).sort()).toEqual(records.map((record) => record.id).sort());
    for (const id of Object.keys(translations)) {
      expect(translations[id].ko, `${id} ko`).toBeTruthy();
      expect(translations[id].th, `${id} th`).toBeTruthy();
    }
  });

  it('adds ko and th rows through the same import path', () => {
    const rows = buildImportRows(translated.find((record) => record.id === 'guard-kowa')!);
    expect(rows).toHaveLength(54);
    expect(rows.filter((row) => row.language === 'ko')).toHaveLength(9);
    expect(rows.filter((row) => row.language === 'th')).toHaveLength(9);
    const enFeatures = rows.find((row) => row.language === 'en' && row.field_key === 'features')!.body.split('\n');
    const koFeatures = rows.find((row) => row.language === 'ko' && row.field_key === 'features')!.body.split('\n');
    expect(koFeatures).toHaveLength(enFeatures.length);
  });

  it('keeps published supplement guide text free of blocked effect words', () => {
    for (const record of translated.filter((item) => classificationFor(item).product_type === 'supplement' && !item.translationReview)) {
      for (const row of buildImportRows(record).filter((item) => item.language === 'ko' || item.language === 'th')) {
        if (!isClaimCheckedField(row.field_key)) continue;
        expect(findBlockedClaims(row.body), `${record.id} ${row.language} ${row.field_key}`).toEqual([]);
      }
    }
  });

  it('holds the products under 薬機法 review as ko/th drafts, never published', () => {
    const held = ['vc60000', 'ppt-shampoo', 'coq10', 'nmn50000', 'nmn88800', 'clever', 'ss-aojiru', 'nu-nattokinase', 'nu-crocetin', 'nu-glucosamine'];
    expect(Object.keys(translations).filter((id) => translations[id].review).sort()).toEqual([...held].sort());
    for (const id of held) {
      const rows = buildImportRows(translated.find((record) => record.id === id)!);
      const translatedRows = rows.filter((row) => row.language === 'ko' || row.language === 'th');
      expect(translatedRows.length, id).toBeGreaterThan(0);
      expect(translatedRows.every((row) => row.review), id).toBe(true);
      expect(rows.filter((row) => row.language !== 'ko' && row.language !== 'th').some((row) => row.review), id).toBe(false);
    }
    expect(buildImportRows(translated.find((record) => record.id === 'guard-kowa')!).some((row) => row.review)).toBe(false);
  });

  it('skips a held translation whose English source changed shape instead of failing the import', () => {
    const changed = structuredClone(records);
    changed.find((record) => record.id === 'coq10')!.supports.en.push('new line');
    const skipped: string[] = [];
    const result = withTranslations(changed, translations, (id) => skipped.push(id));
    expect(skipped).toEqual(['coq10']);
    expect(result.find((record) => record.id === 'coq10')!.text.ko).toBeUndefined();
    expect(result.find((record) => record.id === 'guard-kowa')!.text.ko).toBeTruthy();
  });

  it('refuses unknown products and translations that drop lines', () => {
    expect(() => withTranslations(records, { 'no-such-product': translations['guard-kowa'] })).toThrow(/unknown product/);
    const short = structuredClone(translations['guard-kowa']);
    short.ko!.text.features = short.ko!.text.features.slice(1);
    expect(() => withTranslations(records, { 'guard-kowa': short })).toThrow(/features must have/);
    const fewer = structuredClone(translations['guard-kowa']);
    fewer.th!.supports = fewer.th!.supports.slice(1);
    expect(() => withTranslations(records, { 'guard-kowa': fewer })).toThrow(/supports must have/);
  });
});
