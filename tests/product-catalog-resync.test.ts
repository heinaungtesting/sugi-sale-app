import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('idb', () => ({
  openDB: vi.fn(async () => { throw new Error('no idb in tests'); }),
}));

describe('catalog invalidation during a running sync', () => {
  beforeEach(() => vi.resetModules());
  afterEach(() => vi.unstubAllGlobals());

  it('fetches again after a sync that started before the change', async () => {
    let release: (() => void) | null = null;
    const bodies = [[{ id: 1, name: 'old' }], [{ id: 1, name: 'old' }, { id: 2, name: 'new' }]];
    const fetchMock = vi.fn(() => {
      const body = bodies.shift();
      if (fetchMock.mock.calls.length === 1) {
        return new Promise((resolve) => {
          release = () => resolve({ ok: true, json: async () => body });
        });
      }
      return Promise.resolve({ ok: true, json: async () => body });
    });
    vi.stubGlobal('fetch', fetchMock);
    const cache = await import('@/lib/product-catalog-cache');

    const first = cache.syncCatalog(5, { force: true });
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const forced = cache.syncCatalog(5, { force: true });
    release!();
    await first;
    const fresh = await forced;

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fresh?.map((product) => product.id)).toEqual([1, 2]);
  });

  it('marks a result fetched across an invalidation as stale', async () => {
    let release: (() => void) | null = null;
    const fetchMock = vi.fn(() => new Promise((resolve) => {
      release = () => resolve({ ok: true, json: async () => [{ id: 1 }] });
    }));
    vi.stubGlobal('fetch', fetchMock);
    const cache = await import('@/lib/product-catalog-cache');

    const first = cache.syncCatalog(6, { force: true });
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    cache.invalidateCatalog(6);
    release!();
    await first;
    const record = await cache.readCachedCatalog(6);
    expect(record?.syncedAt).toBe(0);
  });
});
