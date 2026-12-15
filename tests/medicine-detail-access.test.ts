import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cardAccessFor, isMedicineClassification, MEDICINE_RESTRICTED_COPY } from '@/domain/customer-info/customer-info';
import { isMedicineGalleryItem, listGalleryProducts } from '@/lib/product-gallery';

// A medicine's card text (dose, limits, who should not take it) is served to
// admin accounts only. These tests run the real repository code against an
// in-memory stand-in for the two tables it reads.

type Product = { id: string; product_name: string; product_type: string; risk_class: string | null };
type Row = { id: string; product_id: string; item_key: string; language: string; field_key: string; body: string; status: string; ja_source_hash: null; content_version: string; reviewed_at: null };

const db = vi.hoisted(() => ({ products: [] as Product[], rows: [] as Row[] }));

vi.mock('@/lib/db', () => {
  const ids = (params: unknown[]) => new Set((params[0] as number[]).map(String));
  async function query(text: string, params: unknown[] = []) {
    if (text.includes('FROM products p') && text.includes('ANY($1::bigint[])')) {
      const wanted = ids(params);
      return db.products.filter((product) => wanted.has(product.id));
    }
    if (text.includes('FROM product_customer_info') && text.includes('ANY($1::bigint[])')) {
      const wanted = ids(params);
      return db.rows.filter((row) => wanted.has(row.product_id) && row.status === 'published');
    }
    if (text.includes('SELECT DISTINCT pci.product_id') && text.includes('content_version > $1')) {
      const since = Number(params[0]);
      return [...new Set(db.rows.filter((row) => Number(row.content_version) > since).map((row) => row.product_id))].map((product_id) => ({ product_id }));
    }
    if (text.includes('SELECT DISTINCT pci.product_id') && text.includes("pci.status = 'published'")) {
      return [...new Set(db.rows.filter((row) => row.status === 'published').map((row) => row.product_id))].map((product_id) => ({ product_id }));
    }
    throw new Error(`unexpected query: ${text}`);
  }
  async function queryOne(text: string, params: unknown[] = []) {
    if (text.includes('MAX(content_version)')) return { version: String(Math.max(0, ...db.rows.map((row) => Number(row.content_version)))) };
    if (text.includes('pci.item_key = $1')) {
      const row = db.rows.find((candidate) => candidate.item_key === params[0] && candidate.status === 'published');
      return row ? { product_id: row.product_id } : null;
    }
    throw new Error(`unexpected queryOne: ${text}`);
  }
  return { pool: {}, query, queryOne };
});

import { getCustomerInfoBundle, getCustomerInfoCards, getItemCards, isMedicineSource } from '@/repositories/customer-info-repository';

const STAFF = cardAccessFor({ role: 'user' });
const ADMIN = cardAccessFor({ role: 'admin' });
const DOSE = 'Adults: 3 tablets, 3 times a day';

let nextRowId = 1;
function guide(productId: string, itemKey: string, language: string, extra: Record<string, string> = {}) {
  const fields = { display_name: `${itemKey} ${language}`, what: 'What it is', limits: 'Not for children under 5', ...extra };
  for (const [field_key, body] of Object.entries(fields)) {
    db.rows.push({ id: String(nextRowId++), product_id: productId, item_key: itemKey, language, field_key, body, status: 'published', ja_source_hash: null, content_version: String(nextRowId), reviewed_at: null });
  }
}

beforeEach(() => {
  nextRowId = 1;
  db.products = [
    // A medicine item whose product was left at the default classification: caught by its catalogue id.
    { id: '146', product_name: 'ザ・ガードコーワ整腸錠α³＋', product_type: 'other', risk_class: null },
    // A kampo product classified by an admin, with the product's own (non-catalogue) card.
    { id: '200', product_name: '葛根湯エキス錠', product_type: 'kampo', risk_class: 'class2' },
    // A cosmetic: open to all staff.
    { id: '53', product_name: 'アルージェ', product_type: 'other', risk_class: null },
  ];
  db.rows = [];
  guide('146', 'guard-kowa', 'en', { dose: DOSE });
  guide('146', 'guard-kowa', 'ja', { dose: '成人1回3錠' });
  guide('200', 'kakkonto', 'en', { dose: DOSE });
  guide('53', 'arouge-lip', 'en');
});

describe('who may read medicine text', () => {
  it('treats OTC medicines and kampo as medicines, and quasi-drugs and foods as not', () => {
    expect(isMedicineClassification('medicine', null)).toBe(true);
    expect(isMedicineClassification('kampo', null)).toBe(true);
    for (const risk of ['class2', 'designated2', 'class3']) expect(isMedicineClassification('other', risk)).toBe(true);
    expect(isMedicineClassification('other', 'quasi_drug')).toBe(false);
    expect(isMedicineClassification('supplement', 'food')).toBe(false);
    expect(isMedicineClassification('other', null)).toBe(false);
  });

  it('gives medicine access to admins only', () => {
    expect(cardAccessFor({ role: 'admin' })).toEqual({ medicineDetail: true });
    expect(cardAccessFor({ role: 'user' })).toEqual({ medicineDetail: false });
    expect(cardAccessFor(null)).toEqual({ medicineDetail: false });
  });

  it('knows every medicine in the product catalogue', () => {
    const medicines = listGalleryProducts().filter((product) => product.category === 'medicine');
    expect(medicines.length).toBe(17);
    for (const product of medicines) expect(isMedicineGalleryItem(product.id)).toBe(true);
    expect(isMedicineGalleryItem('coq10')).toBe(false);
    expect(isMedicineGalleryItem('arouge-lip')).toBe(false);
  });

  it('asks staff to check with a pharmacist or registered seller', () => {
    expect(MEDICINE_RESTRICTED_COPY.ja).toContain('薬剤師・登録販売者にご確認ください');
  });
});

describe('ⓘ card lookup', () => {
  it('returns no medicine text to staff', async () => {
    const staffLookup = await getCustomerInfoCards(146, 'en', STAFF);
    expect(staffLookup).toEqual({ status: 'restricted' });
    expect(JSON.stringify(staffLookup)).not.toContain(DOSE);
    expect(await getCustomerInfoCards(200, 'en', STAFF)).toEqual({ status: 'restricted' });
  });

  it('returns medicine text to admins', async () => {
    const lookup = await getCustomerInfoCards(146, 'en', ADMIN);
    expect(lookup.status).toBe('ok');
    if (lookup.status === 'ok') expect(lookup.items[0].fields.dose).toBe(DOSE);
  });

  it('leaves non-medicine cards open to staff', async () => {
    expect(await getCustomerInfoCards(53, 'en', STAFF)).toMatchObject({ status: 'ok', items: [{ item_key: 'arouge-lip' }] });
  });

  it('flags a product as a medicine by class or by any catalogue item', () => {
    expect(isMedicineSource({ product_type: 'other', risk_class: null, rows: [{ item_key: 'guard-kowa' } as never] })).toBe(true);
    expect(isMedicineSource({ product_type: 'other', risk_class: 'designated2', rows: [] })).toBe(true);
    expect(isMedicineSource({ product_type: 'other', risk_class: null, rows: [{ item_key: 'arouge-lip' } as never] })).toBe(false);
  });
});

describe('product detail page data', () => {
  it('keeps the product (for logging) but drops medicine text for staff', async () => {
    const item = await getItemCards('guard-kowa', STAFF);
    expect(item).toEqual({ product_id: 146, product_name: 'ザ・ガードコーワ整腸錠α³＋', cards: {}, restricted: true });
  });

  it('gives admins the medicine text', async () => {
    const item = await getItemCards('guard-kowa', ADMIN);
    expect(item?.restricted).toBe(false);
    expect(item?.cards.en?.fields.dose).toBe(DOSE);
    expect(item?.cards.ja?.fields.dose).toBe('成人1回3錠');
  });

  it('leaves non-medicine items open to staff', async () => {
    const item = await getItemCards('arouge-lip', STAFF);
    expect(item?.restricted).toBe(false);
    expect(item?.cards.en?.fields.what).toBe('What it is');
  });
});

describe('offline bundle', () => {
  it('never carries medicine text, for staff or admins, and lists medicine ids separately', async () => {
    for (const since of [0, 1]) {
      const bundle = await getCustomerInfoBundle(since);
      expect(bundle.products.map((product) => product.product_id)).toEqual([53]);
      expect(bundle.carded_product_ids).toEqual([53]);
      expect(bundle.restricted_product_ids.sort()).toEqual([146, 200]);
      expect(JSON.stringify(bundle)).not.toContain(DOSE);
      expect(JSON.stringify(bundle)).not.toContain('成人1回3錠');
    }
  });
});

describe('pages and device cache (source checks)', () => {
  const source = (path: string) => readFileSync(path, 'utf8');

  it('checks the role on the server for the detail page and the ⓘ endpoint', () => {
    const page = source('app/products/[id]/page.tsx');
    expect(page).toContain('cardAccessFor(user)');
    expect(page).toContain('restricted ? {} : info?.cards');
    const route = source('app/api/products/[id]/customer-info/route.ts');
    expect(route).toContain('getCustomerInfoCards(productId, language, cardAccessFor(user))');
    expect(route).toContain("status: 403");
  });

  it('shows the note instead of medicine text', () => {
    expect(source('components/ProductDetailClient.tsx')).toContain('MEDICINE_RESTRICTED_COPY.ja');
    const card = source('components/CustomerInfoCard.tsx');
    expect(card).toContain('response?.status === 403');
    expect(card).toContain('MEDICINE_RESTRICTED_COPY.ja');
  });

  it('drops caches made before this change and stores only allowed cards', () => {
    const cache = source('lib/customer-info-cache.ts');
    expect(cache).toContain('const DB_VERSION = 3;');
    expect(cache).toContain('if (keep.has(product.product_id)) await cards.put(product);');
    expect(cache).toContain('restricted_product_ids');
  });

  it('replaces the offline app shell so phones reload into the new cache code', () => {
    // A new worker deletes the old page and script caches and reloads open windows.
    const worker = source('public/sw.js');
    expect(worker).toContain("const CACHE_VERSION = 'sugi-pwa-v25';");
    expect(worker).toContain('client.navigate(client.url)');
  });
});
