import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const fakeIndexedDb = vi.hoisted(() => ({
  records: new Map<string, Record<string, unknown>>(),
}));

vi.mock('idb', () => ({
  openDB: vi.fn(async () => ({
    transaction: () => ({
      store: {
        get: async (key: string) => fakeIndexedDb.records.get(key),
        put: async (record: Record<string, unknown>) => {
          fakeIndexedDb.records.set(String(record.idempotencyKey), { ...record });
        },
        delete: async (key: string) => {
          fakeIndexedDb.records.delete(key);
        },
      },
      done: Promise.resolve(),
    }),
  })),
}));

describe('removing an unsent tap from IndexedDB', () => {
  beforeEach(() => {
    vi.resetModules();
    fakeIndexedDb.records.clear();
    vi.stubGlobal('indexedDB', {});
  });

  afterEach(() => vi.unstubAllGlobals());

  it('deletes a pending tap so no sender can claim it afterwards', async () => {
    fakeIndexedDb.records.set('tap', { idempotencyKey: 'tap', ownerUserId: 1, status: 'pending' });
    const store = await import('../infrastructure/queue/indexeddb-sale-queue-store');
    await expect(store.removeUnsentQueueRecord('tap', 1, Date.now())).resolves.toBe('removed');
    await expect(store.claimQueueRecord('tap', 1, 'page', Date.now(), 90_000)).resolves.toBeNull();
  });

  it('leaves a tap alone once a sender holds a live lease on it', async () => {
    fakeIndexedDb.records.set('tap', { idempotencyKey: 'tap', ownerUserId: 1, status: 'pending' });
    const store = await import('../infrastructure/queue/indexeddb-sale-queue-store');
    const now = Date.now();
    expect(await store.claimQueueRecord('tap', 1, 'page', now, 90_000)).not.toBeNull();
    await expect(store.removeUnsentQueueRecord('tap', 1, now)).resolves.toBe('in-flight');
    expect(fakeIndexedDb.records.has('tap')).toBe(true);
  });

  it('removes a tap whose sender lease has expired', async () => {
    fakeIndexedDb.records.set('tap', {
      idempotencyKey: 'tap', ownerUserId: 1, status: 'sending', leaseOwner: 'page', leaseExpiresAt: Date.now() - 1,
    });
    const store = await import('../infrastructure/queue/indexeddb-sale-queue-store');
    await expect(store.removeUnsentQueueRecord('tap', 1, Date.now())).resolves.toBe('removed');
  });

  it('reports a tap another worker already saved, so the page can refresh', async () => {
    fakeIndexedDb.records.set('tap', { idempotencyKey: 'tap', ownerUserId: 1, status: 'synced', sale: { id: 3 } });
    const store = await import('../infrastructure/queue/indexeddb-sale-queue-store');
    await expect(store.removeUnsentQueueRecord('tap', 1, Date.now())).resolves.toBe('synced');
    expect(fakeIndexedDb.records.has('tap')).toBe(true);
  });
});
