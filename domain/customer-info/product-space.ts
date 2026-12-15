// Product Space export (v32) → structured records. Pure: no I/O, so the
// parser, the import and the tests share one reading of the export.
// Server/script only (uses node:crypto); the client never imports it.
import { createHash } from 'node:crypto';
import { safeSourceUrl, type FieldKey, type ProductType, type RiskClass } from './customer-info';

export const IMPORT_SOURCE = 'product-space-v32';

export const PRODUCT_SPACE_LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ja'] as const;
export type ProductSpaceLang = (typeof PRODUCT_SPACE_LANGS)[number];

/** Languages added after the export, from data/product-space/translations.json. */
export const TRANSLATION_LANGS = ['ko', 'th'] as const;
export type TranslationLang = (typeof TRANSLATION_LANGS)[number];
export const IMPORT_LANGS = [...PRODUCT_SPACE_LANGS, ...TRANSLATION_LANGS] as const;
export type ImportLang = (typeof IMPORT_LANGS)[number];

export type ProductSpaceText = {
  name: string;
  what: string;
  why: string;
  features: string[];
  best: string;
  limits: string;
  say: string;
  dose: string;
};

export type ProductSpaceRecord = {
  id: string;
  nameJa: string;
  nameEn: string;
  brand: string;
  cat: string;
  classification: string | null;
  quasi: boolean;
  text: Record<ProductSpaceLang, ProductSpaceText> & Partial<Record<TranslationLang, ProductSpaceText>>;
  supports: Record<ProductSpaceLang, string[]> & Partial<Record<TranslationLang, string[]>>;
  /** Why this record's ko/th rows wait as drafts for an admin instead of going live. */
  translationReview?: string;
  /** Official Japanese pages the text was checked against (PMDA, 消費者庁, the maker); best first. */
  sources?: ProductSpaceSource[];
};

export const SOURCE_KINDS = ['pmda', 'caa', 'maker'] as const;
export type ProductSpaceSource = { title: string; url: string; kind: (typeof SOURCE_KINDS)[number] };

/** One `title | url` line per source; throws on anything that is not an official https page. */
export function sourceLines(record: Pick<ProductSpaceRecord, 'id' | 'sources'>): string {
  return (record.sources ?? []).map((source) => {
    const title = source.title.trim();
    const url = safeSourceUrl(source.url);
    if (!url || url !== source.url) throw new Error(`${record.id}: source url must be an absolute https link: ${source.url}`);
    if (!title || /[\n\r]| \| /.test(title)) throw new Error(`${record.id}: source title must be one line without " | ": ${source.title}`);
    if (!(SOURCE_KINDS as readonly string[]).includes(source.kind)) throw new Error(`${record.id}: unknown source kind ${source.kind}`);
    return `${title} | ${url}`;
  }).join('\n');
}

export type ProductSpaceTranslation = { text: ProductSpaceText; supports: string[] };
export type ProductSpaceTranslationEntry = Partial<Record<TranslationLang, ProductSpaceTranslation>> & {
  /** Set when the source text is under review: the ko/th rows import as drafts, never published. */
  review?: string;
};
export type ProductSpaceTranslations = Record<string, ProductSpaceTranslationEntry>;

/**
 * Adds the reviewed ko/th translations to the export records. A translation
 * must mirror its English source: same fields filled, same number of list
 * lines, so nothing is added or dropped in translation. An entry marked
 * `review` is held as drafts; if its English source has since changed shape,
 * that product's ko/th is skipped (reported via onSkip) instead of failing the
 * whole import, because the translation is waiting to be redone anyway.
 */
export function withTranslations(
  records: ProductSpaceRecord[],
  translations: ProductSpaceTranslations,
  onSkip: (id: string, problem: string) => void = () => undefined,
): ProductSpaceRecord[] {
  const ids = new Set(records.map((record) => record.id));
  for (const id of Object.keys(translations)) {
    if (!ids.has(id)) throw new Error(`translations: unknown product ${id}`);
  }
  return records.map((record) => {
    const extra = translations[record.id];
    if (!extra) return record;
    const text = { ...record.text };
    const supports = { ...record.supports };
    for (const language of TRANSLATION_LANGS) {
      const translation = extra[language];
      if (!translation) continue;
      const problem = translationProblem(record, translation);
      if (problem && extra.review) {
        onSkip(record.id, `${language}: ${problem}`);
        return record;
      }
      if (problem) throw new Error(`translations: ${record.id} ${language}: ${problem}`);
      text[language] = translation.text;
      supports[language] = translation.supports;
    }
    return extra.review ? { ...record, text, supports, translationReview: extra.review } : { ...record, text, supports };
  });
}

function translationProblem(record: ProductSpaceRecord, translation: ProductSpaceTranslation): string | null {
  const source = record.text.en;
  for (const key of Object.keys(source) as Array<keyof ProductSpaceText>) {
    const from = source[key];
    const to = translation.text[key];
    if (Array.isArray(from)) {
      if (!Array.isArray(to) || to.length !== from.length || to.some((line) => !line.trim())) return `${key} must have ${from.length} lines`;
    } else if (typeof to !== 'string' || Boolean(from.trim()) !== Boolean(to.trim())) {
      return `${key} must be ${from.trim() ? 'filled' : 'empty'} like the English text`;
    }
  }
  if (translation.supports.length !== record.supports.en.length || translation.supports.some((line) => !line.trim())) {
    return `supports must have ${record.supports.en.length} lines`;
  }
  return null;
}

const EXPORT_LANG: Record<string, ProductSpaceLang> = { en: 'en', sc: 'zh-Hans', tc: 'zh-Hant', ja: 'ja' };

const SUPPORT_HEADINGS: Record<string, ProductSpaceLang> = {
  'English': 'en',
  'Simplified Chinese (简体中文)': 'zh-Hans',
  'Traditional Chinese (繁體中文)': 'zh-Hant',
  'Japanese (日本語)': 'ja',
};

const TEXT_LABELS: Record<string, keyof ProductSpaceText> = {
  'Name': 'name',
  'What it does': 'what',
  'Why it is good': 'why',
  'Key features': 'features',
  'Best suited for': 'best',
  'Limitations': 'limits',
  'Say to the customer': 'say',
  'Dose / how to use (`dose`)': 'dose',
};

type Block = { label: string; text: string[]; list: string[] };

/** Splits lines into `**Label:** value` blocks; following lines extend the block. */
function labelledBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  for (const line of lines) {
    const match = /^\*\*(.+?):\*\*\s*(.*)$/.exec(line);
    if (match) {
      blocks.push({ label: match[1], text: match[2] ? [match[2]] : [], list: [] });
      continue;
    }
    const current = blocks.at(-1);
    if (!current || !line.trim()) continue;
    if (line.startsWith('- ')) current.list.push(line.slice(2).trim());
    else current.text.push(line.trim());
  }
  return blocks;
}

function headerValue(lines: string[], label: string): string | null {
  const prefix = `- **${label}:**`;
  const line = lines.find((candidate) => candidate.startsWith(prefix));
  return line ? line.slice(prefix.length).trim().replace(/^`|`$/g, '') : null;
}

function emptyText(): ProductSpaceText {
  return { name: '', what: '', why: '', features: [], best: '', limits: '', say: '', dose: '' };
}

function between(lines: string[], start: RegExp, end: RegExp): string[] {
  const from = lines.findIndex((line) => start.test(line));
  if (from < 0) return [];
  const to = lines.findIndex((line, index) => index > from && end.test(line));
  return lines.slice(from + 1, to < 0 ? undefined : to);
}

function parseProduct(chunk: string): ProductSpaceRecord {
  const lines = chunk.split('\n');
  const id = /— `([^`]+)`\s*$/.exec(lines[0])?.[1];
  if (!id) throw new Error(`product heading without id: ${lines[0]}`);

  const supports = Object.fromEntries(PRODUCT_SPACE_LANGS.map((lang) => [lang, [] as string[]])) as Record<ProductSpaceLang, string[]>;
  for (const block of labelledBlocks(between(lines, /^#### Also in this product/, /^#### /))) {
    const lang = SUPPORT_HEADINGS[block.label];
    if (lang) supports[lang] = block.list;
  }

  const text = {} as Record<ProductSpaceLang, ProductSpaceText>;
  const customer = between(lines, /^#### Customer text by language/, /^#### /);
  const starts = customer.flatMap((line, index) => (line.startsWith('##### ') ? [index] : []));
  starts.forEach((start, n) => {
    const code = /\(`(en|sc|tc|ja)`\)/.exec(customer[start])?.[1];
    if (!code) throw new Error(`${id}: language heading without code: ${customer[start]}`);
    const entry = emptyText();
    for (const block of labelledBlocks(customer.slice(start + 1, starts[n + 1]))) {
      const key = TEXT_LABELS[block.label];
      if (!key) continue;
      if (key === 'features') entry.features = block.list;
      else entry[key] = block.text.join('\n');
    }
    text[EXPORT_LANG[code]] = entry;
  });
  for (const lang of PRODUCT_SPACE_LANGS) {
    if (!text[lang]) throw new Error(`${id}: missing ${lang} customer text`);
  }

  return {
    id,
    nameJa: headerValue(lines, 'Japanese name') ?? '',
    nameEn: headerValue(lines, 'English name') ?? '',
    brand: headerValue(lines, 'Brand key') ?? '',
    cat: headerValue(lines, 'Category') ?? '',
    classification: headerValue(lines, 'OTC classification'),
    quasi: (headerValue(lines, 'Quasi-drug') ?? '').startsWith('yes'),
    text,
    supports,
  };
}

/** Reads section 5 ("Products — full data") of the export; other sections are ignored. */
export function parseProductSpaceExport(markdown: string): ProductSpaceRecord[] {
  const start = markdown.indexOf('\n## 5. ');
  const end = markdown.indexOf('\n## 6. ', start);
  if (start < 0) throw new Error('export has no "## 5." products section');
  const section = markdown.slice(start, end < 0 ? undefined : end);
  return section.split(/\n### 5\.\d+ /).slice(1).map(parseProduct);
}

// ── Import mapping ───────────────────────────────────────────────────────────

/** `review` set: the row must import as a draft for an admin, whatever the blocklist says. */
export type ImportRow = { language: ImportLang; field_key: FieldKey; body: string; review?: string };

const TEXT_FIELDS: Array<[keyof ProductSpaceText, FieldKey]> = [
  ['name', 'display_name'],
  ['what', 'what'],
  ['why', 'why'],
  ['features', 'features'],
  ['best', 'best_for'],
  ['limits', 'limits'],
  ['dose', 'dose'],
  ['say', 'say'],
];

/** One row per language and field; lists become one line per bullet; empty fields are skipped. */
export function buildImportRows(record: ProductSpaceRecord): ImportRow[] {
  const rows: ImportRow[] = [];
  const sources = sourceLines(record);
  for (const language of IMPORT_LANGS) {
    const text = record.text[language];
    if (!text) continue;
    for (const [source, field_key] of TEXT_FIELDS) {
      const value = text[source];
      const body = (Array.isArray(value) ? value.join('\n') : value).trim();
      if (body) rows.push(withReview(record, { language, field_key, body }));
    }
    const supports = (record.supports[language] ?? []).join('\n').trim();
    if (supports) rows.push(withReview(record, { language, field_key: 'supports', body: supports }));
    // The official pages are Japanese, so every language shows the same lines.
    if (sources) rows.push(withReview(record, { language, field_key: 'sources', body: sources }));
  }
  return rows;
}

function withReview(record: ProductSpaceRecord, row: ImportRow): ImportRow {
  const translated = (TRANSLATION_LANGS as readonly string[]).includes(row.language);
  return translated && record.translationReview ? { ...row, review: record.translationReview } : row;
}

const RISK_BY_CLASSIFICATION: Record<string, RiskClass> = {
  '指定第2類医薬品': 'designated2',
  '第2類医薬品': 'class2',
  '第3類医薬品': 'class3',
  '医薬部外品': 'quasi_drug',
};

/** The badge classification the export implies (spec 6.3). */
export function classificationFor(record: ProductSpaceRecord): { product_type: ProductType; risk_class: RiskClass | null } {
  if (record.cat === 'supplement') return { product_type: 'supplement', risk_class: 'food' };
  const fromLabel = record.classification ? RISK_BY_CLASSIFICATION[record.classification] ?? null : null;
  if (record.cat === 'medicine') return { product_type: 'medicine', risk_class: fromLabel };
  if (record.quasi || fromLabel === 'quasi_drug') return { product_type: 'other', risk_class: 'quasi_drug' };
  return { product_type: 'other', risk_class: null };
}

/** Recorded in prompt_version so a re-run can tell its own text from an admin edit. */
export function importStamp(body: string): string {
  return `export-v32:${createHash('sha256').update(body, 'utf8').digest('hex').slice(0, 16)}`;
}

/** App category for products the import has to create. */
export function categoryFor(record: ProductSpaceRecord): string {
  return ['medicine', 'supplement', 'oralcare'].includes(record.cat) ? 'ヘルスケア' : '化粧品';
}
