import { describe, expect, it } from 'vitest';
import {
  availableLanguages,
  badgeText,
  buildCards,
  CARD_COPY,
  CARD_SECTION_ORDER,
  CUSTOMER_LANGUAGES,
  findBlockedClaims,
  GUIDE_SECTION_ORDER,
  isClaimCheckedField,
  selectCard,
  REQUIRED_FIELDS,
  importRequiresClaimBlocklist,
  requiresClaimBlocklist,
  validateIngestPayload,
  validateReviewAction,
  type CustomerInfoRow,
  type FieldKey,
} from '@/domain/customer-info/customer-info';

let nextId = 1;
function row(language: CustomerInfoRow['language'], field_key: FieldKey, status: CustomerInfoRow['status'] = 'published', body = `${language} ${field_key}`, item_key = ''): CustomerInfoRow {
  return { id: nextId++, product_id: 12, item_key, language, field_key, body, status, ja_source_hash: 'h', content_version: nextId, reviewed_at: '2026-10-20T03:12:00.000Z' };
}
const guide = (language: CustomerInfoRow['language'], item: string) =>
  (['display_name', 'what', 'limits'] as const).map((key) => row(language, key, 'published', `${language} ${key}`, item));
const source = (rows: CustomerInfoRow[]) => ({ product_id: 12, product_name: 'アルージェ', product_type: 'other' as const, risk_class: null, rows });
const complete = (language: 'en' | 'zh-Hans') => REQUIRED_FIELDS.map((key) => row(language, key));

describe('customer info cards', () => {
  it('orders sections as unique features, purpose, risks, ingredients', () => {
    expect(CARD_SECTION_ORDER.slice(0, 4)).toEqual(['unique_features', 'purpose', 'risks', 'ingredients']);
    expect(REQUIRED_FIELDS).toEqual(['display_name', 'unique_features', 'purpose', 'risks', 'ingredients']);
  });

  it('shows a language only when every required field is published in it', () => {
    const rows = [...complete('en'), ...complete('zh-Hans').map((r) => (r.field_key === 'risks' ? { ...r, status: 'draft' as const } : r))];
    expect(availableLanguages(rows)).toEqual(['en']);
  });

  it('hides stale and rejected rows', () => {
    const rows = complete('en').map((r) => (r.field_key === 'purpose' ? { ...r, status: 'stale' as const } : r));
    expect(availableLanguages(rows)).toEqual([]);
    expect(buildCards({ product_id: 12, product_name: '葛根湯', product_type: 'kampo', risk_class: 'class2', rows })).toEqual({});
  });

  it('builds a card with the Japanese name and only the fields its type allows', () => {
    const rows = [...complete('en'), row('en', 'kampo_formula'), row('en', 'claim')];
    const cards = buildCards({ product_id: 12, product_name: '葛根湯', product_type: 'kampo', risk_class: 'class2', rows });
    expect(cards.en?.[0].product_name).toBe('葛根湯');
    expect(cards.en?.[0].layout).toBe('classic');
    expect(cards.en?.[0].fields.kampo_formula).toBe('en kampo_formula');
    expect(cards.en?.[0].fields.claim).toBeUndefined();
    expect(cards.en?.[0].available_languages).toEqual(['en']);
    expect(cards['zh-Hans']).toBeUndefined();
  });

  it('describes the risk class in plain words', () => {
    expect(badgeText({ language: 'en', product_type: 'medicine', risk_class: 'class2' })).toBe('Pharmacy medicine (Class 2)');
    expect(badgeText({ language: 'zh-Hans', product_type: 'supplement', risk_class: null })).toBe('保健食品');
  });
});

describe('guide cards and items', () => {
  it('guide card needs display_name, what and limits', () => {
    const cards = buildCards(source(guide('ja', 'guard-kowa')));
    expect(cards.ja?.[0]).toMatchObject({ layout: 'guide', item_key: 'guard-kowa' });
    expect(cards.ja?.[0].fields.what).toBe('ja what');
    const missing = guide('ja', 'guard-kowa').filter((r) => r.field_key !== 'limits');
    expect(buildCards(source(missing)).ja).toBeUndefined();
  });

  it('classic cards never show in Japanese', () => {
    const rows = [...REQUIRED_FIELDS.map((key) => row('ja', key)), ...complete('en')];
    const cards = buildCards(source(rows));
    expect(cards.en).toHaveLength(1);
    expect(cards.en?.[0].layout).toBe('classic');
    expect(cards.ja).toBeUndefined();
  });

  it("two items on one product are both returned, '' first", () => {
    const cards = buildCards(source([...guide('en', 'arouge-lip'), ...complete('en')]));
    expect(cards.en?.map((card) => card.item_key)).toEqual(['', 'arouge-lip']);
    expect(cards.en?.[1].fields).not.toHaveProperty('purpose');
  });

  it('an item complete in one language only shows only there', () => {
    const cards = buildCards(source([...guide('en', 'arouge-lip'), ...guide('ja', 'arouge-liquid')]));
    expect(cards.en?.map((card) => card.item_key)).toEqual(['arouge-lip']);
    expect(cards.ja?.map((card) => card.item_key)).toEqual(['arouge-liquid']);
    expect(availableLanguages(source([...guide('zh-Hant', 'x')]).rows)).toEqual(['zh-Hant']);
  });

  it('never swaps the chosen item for another when the language changes', () => {
    const en = buildCards(source([...guide('en', 'arouge-lip'), ...guide('en', 'arouge-liquid'), ...guide('zh-Hans', 'arouge-liquid')]));
    const zh = en['zh-Hans']!;
    expect(selectCard(zh, null)?.item_key).toBe('arouge-liquid');
    expect(selectCard(zh, 'arouge-liquid')?.item_key).toBe('arouge-liquid');
    expect(selectCard(zh, 'arouge-lip')).toBeUndefined();
    expect(selectCard(en.en!, null)).toBeUndefined();
    expect(selectCard(en.en!, 'arouge-lip')?.item_key).toBe('arouge-lip');
  });

  it('every language has copy for every section', () => {
    expect(CUSTOMER_LANGUAGES).toEqual(['en', 'zh-Hans', 'zh-Hant', 'ko', 'th', 'ja']);
    expect(GUIDE_SECTION_ORDER).toEqual(['what', 'why', 'features', 'best_for', 'limits', 'dose', 'supports', 'say', 'sources']);
    for (const language of CUSTOMER_LANGUAGES) {
      for (const key of [...CARD_SECTION_ORDER, ...GUIDE_SECTION_ORDER]) {
        expect(CARD_COPY[language].sections[key], `${language} ${key}`).toBeTruthy();
      }
      expect(CARD_COPY[language].back).toBeTruthy();
      expect(CARD_COPY[language].choose).toBeTruthy();
    }
    expect(CARD_COPY['zh-Hant'].toggle).toBe('繁體');
    expect(CARD_COPY.ko.toggle).toBe('한국어');
    expect(CARD_COPY.th.toggle).toBe('ไทย');
    expect(badgeText({ language: 'ja', product_type: 'medicine', risk_class: 'class3' })).toContain('第3類');
  });
});

describe('effect-claim blocklist', () => {
  it('does not check caution fields', () => {
    expect(isClaimCheckedField('limits')).toBe(false);
    expect(isClaimCheckedField('dose')).toBe(false);
    expect(isClaimCheckedField('risks')).toBe(false);
    expect(isClaimCheckedField('claim')).toBe(false);
    expect(isClaimCheckedField('what')).toBe(true);
    expect(isClaimCheckedField('supports')).toBe(true);
    expect(isClaimCheckedField('sources')).toBe(false);
  });

  it('flags Traditional Chinese effect words', () => {
    expect(findBlockedClaims('可治癒疾病')).toContain('治癒');
    expect(findBlockedClaims('預防感冒')).toContain('預防');
    expect(findBlockedClaims('增強免疫力')).toContain('增強免疫');
  });

  it('flags effect words in Japanese, English, and Chinese', () => {
    expect(findBlockedClaims('Boosts immunity and is anti-aging')).toEqual(['anti-aging', 'boosts immunity']);
    expect(findBlockedClaims('風邪を予防します')).toEqual(['予防']);
    expect(findBlockedClaims('可以抗衰老')).toEqual(['抗衰老']);
  });

  it('does not flag words that only contain a blocked English word', () => {
    expect(findBlockedClaims('Secure cap. Treatsy snack.')).toEqual([]);
  });

  it('applies only to plain health foods', () => {
    expect(requiresClaimBlocklist('supplement', false)).toBe(true);
    expect(requiresClaimBlocklist('supplement', true)).toBe(false);
    expect(requiresClaimBlocklist('medicine', false)).toBe(false);
  });

  it('checks every supplement row in the bulk import, registered claim or not', () => {
    expect(importRequiresClaimBlocklist('supplement')).toBe(true);
    expect(importRequiresClaimBlocklist('medicine')).toBe(false);
    expect(importRequiresClaimBlocklist('kampo')).toBe(false);
  });

  it('flags body-function words a plain health food may not use', () => {
    expect(findBlockedClaims('毎日のサラサラ習慣に')).toContain('サラサラ');
    expect(findBlockedClaims('関節と動きのためのサプリ')).toContain('関節');
    expect(findBlockedClaims('Supports your liver and blood flow')).toEqual(expect.arrayContaining(['liver', 'blood flow']));
    expect(findBlockedClaims('适合在意血液循环的人')).toContain('血液循环');
  });

  it('lets official nutrient-function wording and ingredient names through', () => {
    expect(findBlockedClaims('ビタミンCは、皮膚や粘膜の健康維持を助けるとともに、抗酸化作用を持つ栄養素です。')).toEqual([]);
    expect(findBlockedClaims('Zinc is a nutrient involved in protein and nucleic acid metabolism.')).toEqual([]);
    expect(findBlockedClaims('DHAを含む不飽和脂肪酸')).toEqual([]);
    expect(findBlockedClaims('MSMと軟骨由来素材')).toEqual([]);
  });
});

describe('ingest validation', () => {
  const valid = {
    product_id: 12,
    rows: [
      { language: 'ja', field_key: 'purpose', body: '風邪のひきはじめに', source_ids: [3] },
      { language: 'en', field_key: 'purpose', body: 'For early colds', source_ids: [3], ja_source_hash: 'abc' },
    ],
  };

  it('accepts drafts that cite sources', () => {
    const result = validateIngestPayload(valid);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.rows[0].ja_source_hash).toBeNull();
  });

  it('refuses any review field, at the top level or in a row', () => {
    expect(validateIngestPayload({ ...valid, status: 'published' })).toEqual({ ok: false, error: 'review fields are not accepted' });
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], status: 'published' }] })).toEqual({ ok: false, error: 'review fields are not accepted' });
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], reviewed_by: 1 }] })).toEqual({ ok: false, error: 'review fields are not accepted' });
  });

  it('requires sources, a known field and language, and a hash on translations', () => {
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], source_ids: [] }] }).ok).toBe(false);
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], field_key: 'how_to_take' }] }).ok).toBe(false);
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], language: 'ko' }] }).ok).toBe(false);
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[1], ja_source_hash: undefined }] })).toEqual({ ok: false, error: 'translations require ja_source_hash' });
    expect(validateIngestPayload({ ...valid, rows: [valid.rows[0], valid.rows[0]] }).ok).toBe(false);
  });
  it('blocks Korean and Thai effect claims outside caution fields', () => {
    expect(findBlockedClaims('면역력 강화에 좋아요')).not.toEqual([]);
    expect(findBlockedClaims('ช่วยเสริมภูมิคุ้มกัน')).not.toEqual([]);
    expect(findBlockedClaims('관절과 혈류를 위해')).toEqual(expect.arrayContaining(['관절', '혈류']));
    expect(findBlockedClaims('ช่วยการนอนหลับและบำรุงตับ')).toEqual(expect.arrayContaining(['นอนหลับ', 'ตับ']));
    expect(findBlockedClaims('눈의 피로가 신경 쓰이는 분')).not.toEqual([]);
    expect(findBlockedClaims('피로인산철과 헴철')).toEqual([]);
    expect(findBlockedClaims('시간을 들여 천천히')).toEqual([]);
    expect(findBlockedClaims('เถาเลือดไก่และเปลือกส้ม')).toEqual([]);
  });
  it('Hermes ingest refuses guide fields and Traditional Chinese', () => {
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[1], language: 'zh-Hant' }] })).toEqual({ ok: false, error: 'invalid language' });
    expect(validateIngestPayload({ ...valid, rows: [{ ...valid.rows[0], field_key: 'what' }] })).toEqual({ ok: false, error: 'invalid field_key' });
  });
});

describe('review actions', () => {
  it('accepts approve, edit, and reject with a reason', () => {
    expect(validateReviewAction({ action: 'approve' })).toEqual({ action: 'approve', body: null });
    expect(validateReviewAction({ action: 'approve', body: ' fixed ' })).toEqual({ action: 'approve', body: 'fixed' });
    expect(validateReviewAction({ action: 'edit', body: 'new text' })).toEqual({ action: 'edit', body: 'new text' });
    expect(validateReviewAction({ action: 'reject', reason: 'wrong dose' })).toEqual({ action: 'reject', reason: 'wrong dose' });
  });

  it('refuses unknown actions, empty edits, and rejects without a reason', () => {
    expect(validateReviewAction({ action: 'publish_all' })).toBeNull();
    expect(validateReviewAction({ action: 'edit', body: '  ' })).toBeNull();
    expect(validateReviewAction({ action: 'reject' })).toBeNull();
  });
});
