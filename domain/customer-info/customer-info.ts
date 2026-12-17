// Pure rules for customer-facing product info cards. No I/O here so the API,
// repository, and client cache can share one definition of "a complete card".

export const CUSTOMER_LANGUAGES = ['en', 'zh-Hans', 'zh-Hant', 'ko', 'th', 'ja'] as const;
export const CONTENT_LANGUAGES = ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko', 'th'] as const;
/** Hermes drafts classic cards from a Japanese source into these languages only. */
export const HERMES_LANGUAGES = ['ja', 'en', 'zh-Hans'] as const;
export const PRODUCT_TYPES = ['medicine', 'kampo', 'supplement', 'other'] as const;
export const RISK_CLASSES = ['class2', 'designated2', 'class3', 'quasi_drug', 'food'] as const;
export const ROW_STATUSES = ['draft', 'published', 'rejected', 'stale'] as const;

// Card sections in display order: what makes it different, what it is for,
// who should not take it, then what is in it.
export const REQUIRED_FIELDS = ['display_name', 'unique_features', 'purpose', 'risks', 'ingredients'] as const;
export const OPTIONAL_FIELDS = ['kampo_formula', 'claim'] as const;
export const HERMES_FIELD_KEYS = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS] as const;
// Guide cards come from the Product Space export: every language is its own
// reviewed text (no Japanese source), and one product can carry several items.
export const GUIDE_FIELDS = ['what', 'why', 'features', 'best_for', 'limits', 'dose', 'supports', 'say', 'sources'] as const;
export const GUIDE_REQUIRED_FIELDS = ['display_name', 'what', 'limits'] as const;
export const FIELD_KEYS = [...HERMES_FIELD_KEYS, ...GUIDE_FIELDS] as const;
/** Stored as one line per bullet. */
export const LIST_FIELDS = ['features', 'supports', 'sources'] as const;
/** Official pages the text was checked against: one `title | https://…` per line, the same in every language. */
export const SOURCE_FIELD = 'sources' as const;
/** Safety text: allowed to say "consult a doctor if under treatment". */
export const CAUTION_FIELDS = ['limits', 'dose', 'risks'] as const;

export type CustomerLanguage = (typeof CUSTOMER_LANGUAGES)[number];
export type ContentLanguage = (typeof CONTENT_LANGUAGES)[number];
export type ProductType = (typeof PRODUCT_TYPES)[number];
export type RiskClass = (typeof RISK_CLASSES)[number];
export type RowStatus = (typeof ROW_STATUSES)[number];
export type FieldKey = (typeof FIELD_KEYS)[number];
export type HermesLanguage = (typeof HERMES_LANGUAGES)[number];
export type HermesFieldKey = (typeof HERMES_FIELD_KEYS)[number];
export type CardLayout = 'classic' | 'guide';

export const MAX_BODY_LENGTH = 4000;
export const MAX_INGEST_ROWS = 64;

export type CustomerInfoRow = {
  id: number;
  product_id: number;
  item_key: string;
  language: ContentLanguage;
  field_key: FieldKey;
  body: string;
  status: RowStatus;
  ja_source_hash: string | null;
  content_version: number;
  reviewed_at: string | null;
};

export type CustomerInfoCard = {
  product_id: number;
  /** '' = the product's own (Hermes) card; otherwise the Product Space item id. */
  item_key: string;
  layout: CardLayout;
  product_name: string;
  language: CustomerLanguage;
  available_languages: CustomerLanguage[];
  product_type: ProductType;
  risk_class: RiskClass | null;
  fields: Partial<Record<FieldKey, string>>;
  content_version: number;
  reviewed_at: string | null;
};

export type ProductCardSource = {
  product_id: number;
  product_name: string;
  product_type: ProductType;
  risk_class: RiskClass | null;
  rows: CustomerInfoRow[];
};

export function isCustomerLanguage(value: unknown): value is CustomerLanguage {
  return typeof value === 'string' && (CUSTOMER_LANGUAGES as readonly string[]).includes(value);
}

export function isContentLanguage(value: unknown): value is ContentLanguage {
  return typeof value === 'string' && (CONTENT_LANGUAGES as readonly string[]).includes(value);
}

export function isFieldKey(value: unknown): value is FieldKey {
  return typeof value === 'string' && (FIELD_KEYS as readonly string[]).includes(value);
}

export function isProductType(value: unknown): value is ProductType {
  return typeof value === 'string' && (PRODUCT_TYPES as readonly string[]).includes(value);
}

export function isRiskClass(value: unknown): value is RiskClass {
  return typeof value === 'string' && (RISK_CLASSES as readonly string[]).includes(value);
}

export function isHermesLanguage(value: unknown): value is HermesLanguage {
  return typeof value === 'string' && (HERMES_LANGUAGES as readonly string[]).includes(value);
}

export function isHermesFieldKey(value: unknown): value is HermesFieldKey {
  return typeof value === 'string' && (HERMES_FIELD_KEYS as readonly string[]).includes(value);
}

/** Caution text and registered claims are never run through the effect-word blocklist. */
export function isClaimCheckedField(field: FieldKey): boolean {
  // Source lines are page titles and links, not our claims about the product.
  return field !== 'claim' && field !== SOURCE_FIELD && !(CAUTION_FIELDS as readonly string[]).includes(field);
}

export type SourceLink = { title: string; url: string };

/** Only absolute https links are ever shown; anything else on a line is dropped. */
export function safeSourceUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' && url.hostname.includes('.') && !url.username && !url.password ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Parses a `sources` body (`title | url` per line) into safe links. */
export function parseSourceLines(body: string): SourceLink[] {
  const links: SourceLink[] = [];
  for (const line of body.split('\n')) {
    const cut = line.lastIndexOf(' | ');
    if (cut < 0) continue;
    const url = safeSourceUrl(line.slice(cut + 3));
    const title = line.slice(0, cut).trim();
    if (url && title) links.push({ title, url });
  }
  return links;
}

function publishedFields(rows: CustomerInfoRow[], itemKey: string, language: CustomerLanguage) {
  const fields: Partial<Record<FieldKey, string>> = {};
  for (const row of rows) {
    if (row.item_key === itemKey && row.language === language && row.status === 'published') fields[row.field_key] = row.body;
  }
  return fields;
}

const hasAll = (fields: Partial<Record<FieldKey, string>>, keys: readonly FieldKey[]) => keys.every((key) => Boolean(fields[key]?.trim()));

/** Guide wins when both are complete; classic cards are never shown in Japanese (it is their source). */
function layoutFor(fields: Partial<Record<FieldKey, string>>, language: CustomerLanguage): CardLayout | null {
  if (hasAll(fields, GUIDE_REQUIRED_FIELDS)) return 'guide';
  if (language !== 'ja' && hasAll(fields, REQUIRED_FIELDS)) return 'classic';
  return null;
}

function itemKeys(rows: CustomerInfoRow[]): string[] {
  return [...new Set(rows.map((row) => row.item_key))].sort();
}

/** A language is offered when at least one item has a complete card in it (FR-4). */
export function availableLanguages(rows: CustomerInfoRow[]): CustomerLanguage[] {
  const items = itemKeys(rows);
  return CUSTOMER_LANGUAGES.filter((language) => items.some((item) => layoutFor(publishedFields(rows, item, language), language)));
}

/** Builds every complete card for one product, per language, '' item first; an empty object means no card. */
export function buildCards(source: ProductCardSource): Partial<Record<CustomerLanguage, CustomerInfoCard[]>> {
  const languages = availableLanguages(source.rows);
  const cards: Partial<Record<CustomerLanguage, CustomerInfoCard[]>> = {};
  for (const language of languages) {
    const list: CustomerInfoCard[] = [];
    for (const item of itemKeys(source.rows)) {
      const all = publishedFields(source.rows, item, language);
      const layout = layoutFor(all, language);
      if (!layout) continue;
      const allowed: readonly FieldKey[] = layout === 'guide' ? ['display_name', ...GUIDE_FIELDS] : HERMES_FIELD_KEYS;
      const fields: Partial<Record<FieldKey, string>> = {};
      for (const key of allowed) if (all[key]) fields[key] = all[key];
      // Optional sections only apply to their product type.
      if (source.product_type !== 'kampo') delete fields.kampo_formula;
      if (source.product_type !== 'supplement') delete fields.claim;
      const itemRows = source.rows.filter((row) => row.item_key === item);
      list.push({
        product_id: source.product_id,
        item_key: item,
        layout,
        product_name: source.product_name,
        language,
        available_languages: languages,
        product_type: source.product_type,
        risk_class: source.risk_class,
        fields,
        content_version: Math.max(0, ...itemRows.map((row) => row.content_version)),
        reviewed_at: itemRows
          .filter((row) => row.language === language && row.status === 'published')
          .map((row) => row.reviewed_at)
          .filter((value): value is string => Boolean(value))
          .sort()
          .at(-1) ?? null,
      });
    }
    cards[language] = list;
  }
  return cards;
}

/**
 * Which item card to show: the chosen one if it exists in this language,
 * otherwise the only item when nothing was chosen. undefined = show the picker.
 * A chosen item is never silently replaced by a different product.
 */
export function selectCard(items: CustomerInfoCard[], itemKey: string | null): CustomerInfoCard | undefined {
  if (itemKey !== null) return items.find((item) => item.item_key === itemKey);
  return items.length === 1 ? items[0] : undefined;
}

// Effect words that must never appear on a plain health food (健康食品 with no
// registered claim). The review screen highlights them; approval is refused.
export const EFFECT_CLAIM_BLOCKLIST = [
  '治る', '治す', '治療', '効く', '予防', '若返り', 'アンチエイジング', '免疫力',
  'cure', 'cures', 'heal', 'heals', 'treats', 'prevents', 'anti-aging', 'antiaging', 'boosts immunity',
  '治疗', '治愈', '预防', '抗衰老', '增强免疫',
  '治癒', '預防', '增強免疫',
  // Body-function claims a plain health food may not make (薬機法 / 46通知): organs,
  // blood, joints, sleep, fatigue, digestion, weight and ageing. Words that also name
  // ingredients or nutrition facts (脂肪酸, 軟骨抽出物) or appear in official 栄養機能
  // wording (metabolism) are left out so that honest text still passes.
  '免疫', '肝臓', '肝機能', '血のめぐり', '血流', 'サラサラ', '血液', '血糖', '血圧', 'コレステロール',
  '疲労', '疲れ', '関節', '眠り', '不眠', '寝つき', '熟睡', 'むくみ', '冷え',
  '燃焼', '痩せ', 'お通じ', '便通', '便秘', '腸内環境', '整腸', '若々', '老化', 'エイジングケア',
  'スタミナ', '体力', '滋養', 'ホルモン',
  'immune system', 'liver', 'blood flow', 'circulation', 'blood sugar', 'blood pressure', 'cholesterol',
  'fatigue', 'tired eyes', 'joint', 'joints', 'sleep', 'swelling', 'puffiness',
  'fat burning', 'burns fat', 'bowel', 'constipation', 'intestinal', 'gut', 'youthful',
  'aging care', 'ageing care', 'stamina', 'hormone', 'hormonal',
  '肝脏', '血液循环', '血液顺畅', '疲劳', '关节', '失眠', '入睡', '睡眠不', '睡眠质量', '睡眠質量', '浮肿', '燃烧',
  '血压', '胆固醇', '排便', '肠道环境', '耐力', '滋养', '激素',
  '肝臟', '血液循環', '血液順暢', '疲勞', '關節', '浮腫', '燃燒', '血壓', '膽固醇', '腸道環境', '體力',
  '치료', '완치', '예방', '노화 방지', '안티에이징', '면역력 강화', '면역력 증진',
  'รักษาโรค', 'รักษาอาการ', 'หายขาด', 'ป้องกันโรค', 'ชะลอวัย', 'ต่อต้านริ้วรอย', 'เสริมภูมิคุ้มกัน', 'เพิ่มภูมิคุ้มกัน',
  // Korean and Thai for the body-function words above. Kept to whole phrases where a
  // short stem would also match ordinary words (간 in 시간, 피로 in 피로인산철, เลือด in เถาเลือดไก่).
  '면역', '간 건강', '간 기능', '혈류', '혈액', '순환', '혈당', '혈압', '콜레스테롤',
  '피로감', '피로 회복', '피로 해소', '피로를', '피로가', '피로에', '눈의 피로', '관절', '수면', '숙면', '불면', '잠들', '부기', '붓기', '냉증',
  '지방 연소', '체지방', '배변', '변비', '장 건강', '장내', '젊음', '젊게', '노화', '에이징 케어',
  '스태미나', '체력', '자양', '호르몬',
  'ภูมิคุ้มกัน', 'ตับ', 'ไหลเวียน', 'น้ำตาลในเลือด', 'ความดันโลหิต', 'คอเลสเตอรอล',
  'เหนื่อยล้า', 'อ่อนล้า', 'ข้อต่อ', 'นอนหลับ', 'นอนไม่หลับ', 'บวมน้ำ', 'อาการบวม', 'มือเท้าเย็น',
  'เผาผลาญไขมัน', 'ลำไส้', 'ท้องผูก', 'ขับถ่าย', 'อ่อนเยาว์', 'ความชรา', 'ดูแลตามวัย',
  'สตามิน่า', 'ความอึด', 'ฮอร์โมน',
] as const;

export function findBlockedClaims(text: string): string[] {
  const lower = text.toLowerCase();
  return EFFECT_CLAIM_BLOCKLIST.filter((word) => {
    if (!/^[a-z -]+$/.test(word)) return lower.includes(word);
    return new RegExp(`(^|[^a-z])${word.replace(/[-\s]/g, '[-\\s]?')}([^a-z]|$)`).test(lower);
  });
}

/** Plain 健康食品 = a supplement with no published registered claim in that language. */
export function requiresClaimBlocklist(productType: ProductType, hasRegisteredClaim: boolean): boolean {
  return productType === 'supplement' && !hasRegisteredClaim;
}

/**
 * The bulk import publishes without a person reading each row, so every supplement
 * row is checked there, even when the product has a registered claim: the claim
 * field itself is exempt (see isClaimCheckedField), but the rest of the text is not.
 * An admin approving by hand still follows requiresClaimBlocklist.
 */
export function importRequiresClaimBlocklist(productType: ProductType): boolean {
  return productType === 'supplement';
}

// ── Ingest validation ────────────────────────────────────────────────────────

const REVIEW_KEYS = ['status', 'reviewed_by', 'reviewed_at', 'reviewedBy', 'reviewedAt'];

export type IngestRow = {
  language: HermesLanguage;
  field_key: HermesFieldKey;
  body: string;
  source_ids: number[];
  ja_source_hash: string | null;
  model_id: string | null;
  prompt_version: string | null;
};

export type IngestPayload = { product_id: number; rows: IngestRow[] };

export type IngestValidation = { ok: true; value: IngestPayload } | { ok: false; error: string };

function optionalText(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || value.length > max) return undefined;
  return value;
}

/** Hermes may only write drafts: any review field anywhere in the payload is refused. */
export function validateIngestPayload(input: unknown): IngestValidation {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, error: 'invalid payload' };
  const body = input as Record<string, unknown>;
  if (REVIEW_KEYS.some((key) => key in body)) return { ok: false, error: 'review fields are not accepted' };
  const productId = Number(body.product_id);
  if (!Number.isSafeInteger(productId) || productId <= 0) return { ok: false, error: 'invalid product_id' };
  if (!Array.isArray(body.rows) || body.rows.length === 0 || body.rows.length > MAX_INGEST_ROWS) {
    return { ok: false, error: `rows must contain 1-${MAX_INGEST_ROWS} items` };
  }

  const rows: IngestRow[] = [];
  const seen = new Set<string>();
  for (const raw of body.rows) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ok: false, error: 'invalid row' };
    const row = raw as Record<string, unknown>;
    if (REVIEW_KEYS.some((key) => key in row)) return { ok: false, error: 'review fields are not accepted' };
    if (!isHermesLanguage(row.language)) return { ok: false, error: 'invalid language' };
    if (!isHermesFieldKey(row.field_key)) return { ok: false, error: 'invalid field_key' };
    if (typeof row.body !== 'string' || !row.body.trim() || row.body.length > MAX_BODY_LENGTH) {
      return { ok: false, error: 'invalid body' };
    }
    const key = `${row.language}:${row.field_key}`;
    if (seen.has(key)) return { ok: false, error: `duplicate row ${key}` };
    seen.add(key);

    const sourceIds = Array.isArray(row.source_ids) ? row.source_ids.map(Number) : [];
    if (sourceIds.length === 0 || sourceIds.some((id) => !Number.isSafeInteger(id) || id <= 0)) {
      return { ok: false, error: 'every row must cite source_ids' };
    }

    const jaSourceHash = optionalText(row.ja_source_hash, 128);
    if (jaSourceHash === undefined) return { ok: false, error: 'invalid ja_source_hash' };
    if (row.language !== 'ja' && !jaSourceHash) return { ok: false, error: 'translations require ja_source_hash' };
    const modelId = optionalText(row.model_id, 200);
    const promptVersion = optionalText(row.prompt_version, 200);
    if (modelId === undefined || promptVersion === undefined) return { ok: false, error: 'invalid model metadata' };

    rows.push({
      language: row.language,
      field_key: row.field_key,
      body: row.body.trim(),
      source_ids: [...new Set(sourceIds)],
      ja_source_hash: row.language === 'ja' ? null : jaSourceHash,
      model_id: modelId,
      prompt_version: promptVersion,
    });
  }
  return { ok: true, value: { product_id: productId, rows } };
}

// ── Review actions ───────────────────────────────────────────────────────────

export type ReviewAction =
  | { action: 'approve'; body: string | null }
  | { action: 'edit'; body: string }
  | { action: 'reject'; reason: string };

export function validateReviewAction(input: unknown): ReviewAction | null {
  if (!input || typeof input !== 'object') return null;
  const body = input as Record<string, unknown>;
  const text = typeof body.body === 'string' ? body.body.trim() : null;
  if (text !== null && (!text || text.length > MAX_BODY_LENGTH)) return null;
  if (body.action === 'approve') return { action: 'approve', body: text };
  if (body.action === 'edit') return text ? { action: 'edit', body: text } : null;
  if (body.action === 'reject') {
    const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
    return reason && reason.length <= 500 ? { action: 'reject', reason } : null;
  }
  return null;
}

// ── Customer-facing copy ─────────────────────────────────────────────────────

export const CARD_COPY = {
  en: {
    toggle: 'EN',
    close: 'Close',
    back: 'Back',
    choose: 'Choose a product',
    sections: {
      unique_features: 'What makes it different',
      purpose: 'What it is for',
      risks: 'Risks',
      ingredients: 'Ingredients',
      kampo_formula: 'Formula',
      claim: 'Registered claim',
      what: 'What it does',
      why: 'Why it is good',
      features: 'Key features',
      best_for: 'Best suited for',
      limits: 'Limitations',
      dose: 'How to use',
      supports: 'Also in this product',
      say: 'Say to the customer',
      sources: 'Official sources',
    },
    productType: { medicine: 'Pharmacy medicine', kampo: 'Kampo medicine', supplement: 'Food supplement', other: 'Product' },
    riskClass: {
      class2: 'Class 2', designated2: 'Designated Class 2', class3: 'Class 3', quasi_drug: 'Quasi-drug', food: 'Food',
    },
    supplementNote: 'This is a food, not a medicine.',
    disclaimer: 'For reference. Read the package insert and ask staff if unsure.',
  },
  'zh-Hans': {
    toggle: '简体',
    close: '关闭',
    back: '返回',
    choose: '请选择商品',
    sections: {
      unique_features: '产品特点',
      purpose: '用途',
      risks: '风险与注意事项',
      ingredients: '成分',
      kampo_formula: '处方',
      claim: '注册功能声明',
      what: '产品功效',
      why: '推荐理由',
      features: '主要特点',
      best_for: '适合人群',
      limits: '注意事项',
      dose: '用法用量',
      supports: '其他成分',
      say: '对顾客说',
      sources: '官方资料来源',
    },
    productType: { medicine: '药店药品', kampo: '汉方药', supplement: '保健食品', other: '商品' },
    riskClass: {
      class2: '第2类', designated2: '指定第2类', class3: '第3类', quasi_drug: '医药部外品', food: '食品',
    },
    supplementNote: '本品为食品，不是药品。',
    disclaimer: '仅供参考。请阅读说明书，如有疑问请咨询店员。',
  },
  'zh-Hant': {
    toggle: '繁體',
    close: '關閉',
    back: '返回',
    choose: '請選擇商品',
    sections: {
      unique_features: '產品特點',
      purpose: '用途',
      risks: '風險與注意事項',
      ingredients: '成分',
      kampo_formula: '處方',
      claim: '註冊功能聲明',
      what: '產品功效',
      why: '推薦理由',
      features: '主要特點',
      best_for: '適合對象',
      limits: '注意事項',
      dose: '用法用量',
      supports: '其他成分',
      say: '對顧客說',
      sources: '官方資料來源',
    },
    productType: { medicine: '藥局藥品', kampo: '漢方藥', supplement: '保健食品', other: '商品' },
    riskClass: {
      class2: '第2類', designated2: '指定第2類', class3: '第3類', quasi_drug: '醫藥部外品', food: '食品',
    },
    supplementNote: '本品為食品，不是藥品。',
    disclaimer: '僅供參考。請閱讀說明書，如有疑問請洽詢店員。',
  },
  ko: {
    toggle: '한국어',
    close: '닫기',
    back: '뒤로',
    choose: '상품을 선택하세요',
    sections: {
      unique_features: '제품 특징',
      purpose: '용도',
      risks: '위험 및 주의사항',
      ingredients: '성분',
      kampo_formula: '처방',
      claim: '등록된 기능 표시',
      what: '어떤 제품인가요',
      why: '추천 이유',
      features: '주요 특징',
      best_for: '이런 분께 추천',
      limits: '주의사항',
      dose: '사용 방법',
      supports: '그 밖의 성분',
      say: '고객에게 할 말',
      sources: '공식 정보 출처',
    },
    productType: { medicine: '일반의약품', kampo: '한방약', supplement: '건강식품', other: '상품' },
    riskClass: {
      class2: '제2류', designated2: '지정 제2류', class3: '제3류', quasi_drug: '의약부외품', food: '식품',
    },
    supplementNote: '이 제품은 식품이며 의약품이 아닙니다.',
    disclaimer: '참고용 정보입니다. 첨부 설명서를 읽고, 궁금한 점은 직원에게 문의하세요.',
  },
  th: {
    toggle: 'ไทย',
    close: 'ปิด',
    back: 'กลับ',
    choose: 'กรุณาเลือกสินค้า',
    sections: {
      unique_features: 'จุดเด่นของสินค้า',
      purpose: 'ใช้สำหรับ',
      risks: 'ความเสี่ยงและข้อควรระวัง',
      ingredients: 'ส่วนประกอบ',
      kampo_formula: 'ตำรับยา',
      claim: 'ข้อความกล่าวอ้างที่จดแจ้ง',
      what: 'สินค้านี้คืออะไร',
      why: 'ทำไมจึงแนะนำ',
      features: 'จุดเด่นหลัก',
      best_for: 'เหมาะสำหรับ',
      limits: 'ข้อควรระวัง',
      dose: 'วิธีใช้',
      supports: 'ส่วนประกอบอื่น ๆ',
      say: 'สิ่งที่บอกลูกค้า',
      sources: 'แหล่งข้อมูลทางการ',
    },
    productType: { medicine: 'ยาจำหน่ายในร้านยา', kampo: 'ยาคัมโป', supplement: 'อาหารเสริม', other: 'สินค้า' },
    riskClass: {
      class2: 'ประเภท 2', designated2: 'ประเภท 2 (กำหนดพิเศษ)', class3: 'ประเภท 3', quasi_drug: 'กึ่งยา (quasi-drug)', food: 'อาหาร',
    },
    supplementNote: 'สินค้านี้เป็นอาหาร ไม่ใช่ยา',
    disclaimer: 'ข้อมูลเพื่อการอ้างอิงเท่านั้น กรุณาอ่านเอกสารกำกับยา และสอบถามพนักงานหากไม่แน่ใจ',
  },
  ja: {
    toggle: '日本語',
    close: '閉じる',
    back: '戻る',
    choose: '商品を選んでください',
    sections: {
      unique_features: '特徴',
      purpose: '用途',
      risks: '注意事項',
      ingredients: '成分',
      kampo_formula: '処方',
      claim: '届出表示',
      what: 'どんな商品か',
      why: 'おすすめの理由',
      features: '主な特徴',
      best_for: 'こんな方に',
      limits: 'ご注意',
      dose: '使い方',
      supports: 'その他の成分',
      say: 'お客様へのひとこと',
      sources: '公式情報（確認元）',
    },
    productType: { medicine: '一般用医薬品', kampo: '漢方薬', supplement: '健康食品', other: '商品' },
    riskClass: {
      class2: '第2類医薬品', designated2: '指定第2類医薬品', class3: '第3類医薬品', quasi_drug: '医薬部外品', food: '食品',
    },
    supplementNote: 'この商品は食品であり、医薬品ではありません。',
    disclaimer: '参考情報です。添付文書をお読みいただき、ご不明な点は店員にお尋ねください。',
  },
} as const satisfies Record<CustomerLanguage, unknown>;

export const CARD_SECTION_ORDER: Exclude<HermesFieldKey, 'display_name'>[] = ['unique_features', 'purpose', 'risks', 'ingredients', 'kampo_formula', 'claim'];
export const GUIDE_SECTION_ORDER: (typeof GUIDE_FIELDS)[number][] = [...GUIDE_FIELDS];

// ── Product detail page (customer display) ───────────────────────────────────
// The detail page is shown to the customer, not read aloud by staff. The `say`
// text is already written to the customer, so it leads the page as a short
// summary (no "Say to the customer" heading, no quote marks) and is not
// repeated in the section list.

/** Guide sections on the detail page: `say` is shown as the summary instead. */
export const DETAIL_GUIDE_SECTION_ORDER = GUIDE_SECTION_ORDER.filter((field) => field !== 'say');

const QUOTE_PAIRS: Record<string, string> = { '“': '”', '"': '"', '「': '」', '『': '』', '„': '“', '«': '»' };

/** The `say` text as a plain customer summary: drops one pair of quote marks wrapping the whole text. */
export function customerSummary(say: string | undefined): string {
  const text = (say ?? '').trim();
  const close = QUOTE_PAIRS[text[0]];
  if (close && text.length > 1 && text.endsWith(close)) return text.slice(1, -1).trim();
  return text;
}

export function badgeText(card: Pick<CustomerInfoCard, 'language' | 'product_type' | 'risk_class'>): string {
  const copy = CARD_COPY[card.language];
  const type = copy.productType[card.product_type];
  return card.risk_class ? `${type} (${copy.riskClass[card.risk_class]})` : type;
}

// ── Medicine detail access ───────────────────────────────────────────────────
// Dose, limits and who should not take an OTC medicine are for a 薬剤師 or
// 登録販売者 to explain (薬機法 36条の10), so a medicine's card text is served to
// admin accounts only. Other staff still see and log the product itself.

/** Product types that are 医薬品: OTC medicines and OTC kampo. */
export const MEDICINE_PRODUCT_TYPES = ['medicine', 'kampo'] as const satisfies readonly ProductType[];
/** 第2類, 指定第2類 and 第3類 医薬品; quasi-drugs and foods stay open to all staff. */
export const MEDICINE_RISK_CLASSES = ['class2', 'designated2', 'class3'] as const satisfies readonly RiskClass[];

export type CardAccess = { medicineDetail: boolean };

export function isMedicineClassification(productType: ProductType | string | null, riskClass: RiskClass | string | null): boolean {
  return (MEDICINE_PRODUCT_TYPES as readonly string[]).includes(productType ?? '')
    || (MEDICINE_RISK_CLASSES as readonly string[]).includes(riskClass ?? '');
}

/** Only admin accounts may read a medicine's card text. */
export function cardAccessFor(user: { role: string } | null | undefined): CardAccess {
  return { medicineDetail: user?.role === 'admin' };
}

/** Shown to staff in place of a medicine's card text. */
export const MEDICINE_RESTRICTED_COPY = {
  ja: 'この医薬品の説明は、薬剤師・登録販売者にご確認ください。',
  en: 'Please ask a pharmacist or registered seller about this medicine.',
} as const;
