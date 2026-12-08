// Product Space export (v32) → structured records. Pure: no I/O, so the
// parser, the import and the tests share one reading of the export.

export const PRODUCT_SPACE_LANGS = ['en', 'zh-Hans', 'zh-Hant', 'ja'] as const;
export type ProductSpaceLang = (typeof PRODUCT_SPACE_LANGS)[number];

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
  text: Record<ProductSpaceLang, ProductSpaceText>;
  supports: Record<ProductSpaceLang, string[]>;
};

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
