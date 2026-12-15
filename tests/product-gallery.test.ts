import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { fullSrc, getGalleryProduct, listGalleryProducts, thumbSrc } from '@/lib/product-gallery';

const ROOT = process.cwd();
const source = (path: string) => readFileSync(join(ROOT, path), 'utf8');
const exportIds = new Set((JSON.parse(source('data/product-space/products.json')) as Array<{ id: string }>).map((product) => product.id));

describe('product gallery data', () => {
  const products = listGalleryProducts();

  it('lists all 58 photographed products in photo order with unique ids', () => {
    expect(products).toHaveLength(58);
    expect(new Set(products.map((product) => product.id)).size).toBe(58);
    expect(products.map((product) => product.order)).toEqual([...products.map((product) => product.order)].sort((a, b) => a - b));
    expect(products[0]?.id).toBe('guard-kowa');
  });

  it('links every photo to a Product Space export item', () => {
    for (const product of products) expect(exportIds.has(product.id)).toBe(true);
  });

  it('ships a thumbnail and a full image for every product', () => {
    for (const product of products) {
      expect(existsSync(join(ROOT, 'public', thumbSrc(product.id)))).toBe(true);
      expect(existsSync(join(ROOT, 'public', fullSrc(product.id)))).toBe(true);
      expect(product.thumb.width).toBeGreaterThan(0);
      expect(product.thumb.height).toBeLessThanOrEqual(360);
      expect(product.full.width).toBeLessThanOrEqual(720);
    }
  });

  it('finds a product by id and rejects anything that is not a plain id', () => {
    expect(getGalleryProduct('hepalyse-ex')?.nameJa).toBe('ヘパリーゼEX');
    expect(getGalleryProduct('no-such-product')).toBeUndefined();
    expect(getGalleryProduct('../hepalyse-ex')).toBeUndefined();
    expect(getGalleryProduct('Hepalyse-EX')).toBeUndefined();
  });

  it('leaves the package size empty where the photo index gave none', () => {
    expect(getGalleryProduct('hepalyse-ex')?.size).toBe('240錠');
    expect(getGalleryProduct('ss-uv-aqua')?.size).toBe('');
  });
});

describe('product gallery pages source contract', () => {
  it('guards both pages behind login and uses the shared page layout', () => {
    for (const path of ['app/products/page.tsx', 'app/products/[id]/page.tsx']) {
      const page = source(path);
      expect(page).toContain('await currentUser()');
      expect(page).toContain("redirect('/login')");
      expect(page).toContain('<AppShell>');
      expect(page).toContain('activePage="products"');
      expect(page).toContain('<PageCard');
    }
  });

  it('opens a separate detail page per product from the grid', () => {
    const grid = source('components/ProductGalleryClient.tsx');
    expect(grid).toContain('href={`/products/${product.id}`}');
    expect(grid).toContain("loading={index < 6 ? 'eager' : 'lazy'}");
    const detail = source('app/products/[id]/page.tsx');
    expect(detail).toContain('notFound()');
    expect(detail).toContain('getItemCards(product.id, access)');
    expect(detail).toContain('href="/products"');
  });

  it('shows only published customer text on the detail page', () => {
    const repository = source('repositories/customer-info-repository.ts');
    const start = repository.indexOf('export async function getItemCards');
    const body = repository.slice(start, repository.indexOf('export type CustomerInfoBundle'));
    expect(start).toBeGreaterThan(0);
    expect(body).toContain("pci.status = 'published'");
    expect(body).toContain('CARD_PRODUCT_FILTER');
    expect(source('components/ProductDetailClient.tsx')).toContain('商品説明は準備中です');
  });

  it('adds the gallery to the bottom navigation', () => {
    const header = source('components/AppHeader.tsx');
    expect(header).toContain('href="/products"');
    expect(header).toContain("products: '商品'");
    expect(header).toContain("products: 'Products'");
  });
});
