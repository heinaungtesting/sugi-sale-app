import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const source = (path: string) => readFileSync(join(process.cwd(), path), 'utf8');

describe('UX round two contracts', () => {
  it('shows a confirm bar with undo after each Home tap', () => {
    const home = source('components/HomeShiftLoggerClient.tsx');
    const css = source('app/globals.css');
    expect(home).toContain('tap-confirm-bar');
    expect(home).toContain('undoQueuedTap(');
    expect(home).toContain('role="status"');
    expect(css).toContain('.tap-confirm-bar');
  });

  it('tells the user when an edit did not save', () => {
    const home = source('components/HomeShiftLoggerClient.tsx');
    const calendar = source('components/SalesCalendarClient.tsx');
    expect(home).toContain('変更を保存できませんでした');
    expect(home).toContain('オフラインのため変更は保存されていません');
    expect(calendar).toContain('sendLogEdit');
  });

  it('keeps a full product catalog on the device for offline search', () => {
    const cache = source('lib/product-catalog-cache.ts');
    const route = source('app/api/products/route.ts');
    const logger = source('components/SearchProductLogger.tsx');
    const header = source('components/AppHeader.tsx');
    expect(cache).toContain("'/api/products?catalog=1'");
    expect(route).toContain("url.searchParams.get('catalog') === '1'");
    expect(logger).toContain('useProductCatalog(');
    expect(logger).toContain('search-offline-note');
    expect(header).toContain('clearCatalogCache()');
  });

  it('lets 履歴 switch between calendar and any past month, with copy', () => {
    const logs = source('app/logs/page.tsx');
    const sales = source('app/sales/page.tsx');
    const header = source('components/AppHeader.tsx');
    expect(logs).toContain('month-switcher');
    expect(logs).toContain('<CopyMonthSummaryButton');
    expect(logs).toContain('<HistoryTabs active="month"');
    expect(sales).toContain('<HistoryTabs active="calendar"');
    expect(header).toContain('header-devices-link');
  });

  it('keeps logging on Home and off the customer-facing product page', () => {
    const gallery = source('components/ProductGalleryClient.tsx');
    const detail = source('app/products/[id]/page.tsx');
    const home = source('app/page.tsx');
    expect(gallery).toContain('product-gallery-search');
    expect(detail).not.toContain('ProductLogButtons');
    expect(home).toContain('loadProductPhotoIds()');
  });
});
