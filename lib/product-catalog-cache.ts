'use client';

import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import { useEffect, useState } from 'react';
import type { SearchableProduct } from '@/lib/sugi-domain';

// The signed-in user's whole searchable catalog (shared products plus their own
// quick-adds), kept on the device so search works with no signal and answers
// instantly while the server search is still on its way. Each record belongs to
// one user and is never shown to another account on the same phone.

const DB_NAME = 'sugi-product-catalog';
const DB_VERSION = 1;
const SYNC_INTERVAL_MS = 30 * 60 * 1000;
const CACHE_OPEN_TIMEOUT_MS = 1500;
export const CATALOG_URL = '/api/products?catalog=1';

type CatalogRecord = { user_id: number; products: SearchableProduct[]; syncedAt: number };

interface CatalogDb extends DBSchema {
  catalogs: { key: number; value: CatalogRecord };
}

let dbPromise: Promise<IDBPDatabase<CatalogDb>> | null = null;
const memory = new Map<number, CatalogRecord>();
const inFlight = new Map<number, Promise<SearchableProduct[] | null>>();
const listeners = new Set<(userId: number, products: SearchableProduct[]) => void>();

function db(): Promise<IDBPDatabase<CatalogDb>> {
  if (!dbPromise) {
    dbPromise = openDB<CatalogDb>(DB_NAME, DB_VERSION, {
      upgrade(database) {
        database.createObjectStore('catalogs', { keyPath: 'user_id' });
      },
      blocking() {
        void dbPromise?.then((database) => database.close());
        dbPromise = null;
      },
    });
  }
  return Promise.race([
    dbPromise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('catalog cache unavailable')), CACHE_OPEN_TIMEOUT_MS)),
  ]);
}

function publish(userId: number, products: SearchableProduct[]) {
  for (const listener of listeners) listener(userId, products);
}

/** The cached catalog for this user, or null when none is stored yet. */
export async function readCachedCatalog(userId: number): Promise<CatalogRecord | null> {
  const cached = memory.get(userId);
  if (cached) return cached;
  try {
    const record = await (await db()).get('catalogs', userId);
    if (record && record.user_id === userId && Array.isArray(record.products)) {
      memory.set(userId, record);
      return record;
    }
  } catch {
    // Private mode or a blocked upgrade: search falls back to the network.
  }
  return null;
}

/** Bumped by every invalidation, so a fetch that started before a change can't pass as fresh. */
const generations = new Map<number, number>();
/** Bumped on logout, so a fetch that was running then is never written back. */
let cacheEpoch = 0;

/** Downloads the catalog when it is missing or older than the sync interval. */
export function syncCatalog(userId: number, options: { force?: boolean } = {}): Promise<SearchableProduct[] | null> {
  const running = inFlight.get(userId);
  if (running) {
    if (!options.force) return running;
    // The running fetch may predate the change that forced this sync: fetch again once it ends.
    return running.then(() => syncCatalog(userId, { force: true }));
  }
  const task = (async () => {
    try {
      const cached = await readCachedCatalog(userId);
      if (!options.force && cached && Date.now() - cached.syncedAt < SYNC_INTERVAL_MS) return cached.products;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return cached?.products ?? null;
      const generation = generations.get(userId) ?? 0;
      const epoch = cacheEpoch;
      const response = await fetch(CATALOG_URL, { cache: 'no-store', credentials: 'same-origin' });
      if (!response.ok) return cached?.products ?? null;
      const products = await response.json() as SearchableProduct[];
      if (!Array.isArray(products)) return cached?.products ?? null;
      if (epoch !== cacheEpoch) return null;
      // A change made while this fetch ran leaves the result marked stale, so the next sync refetches.
      const stale = (generations.get(userId) ?? 0) !== generation;
      const record: CatalogRecord = { user_id: userId, products, syncedAt: stale ? 0 : Date.now() };
      memory.set(userId, record);
      try {
        await (await db()).put('catalogs', record);
      } catch {
        // Kept in memory for this page session.
      }
      publish(userId, products);
      return products;
    } catch {
      return memory.get(userId)?.products ?? null;
    } finally {
      inFlight.delete(userId);
    }
  })();
  inFlight.set(userId, task);
  return task;
}

/** Call after a product's points change or a quick-add, so the next search sees it. */
export function invalidateCatalog(userId: number): void {
  generations.set(userId, (generations.get(userId) ?? 0) + 1);
  const cached = memory.get(userId);
  if (cached) memory.set(userId, { ...cached, syncedAt: 0 });
  void syncCatalog(userId, { force: true });
}

/** Removes every stored catalog; used on logout so the next account starts clean. */
export async function clearCatalogCache(): Promise<void> {
  cacheEpoch += 1;
  memory.clear();
  try {
    await (await db()).clear('catalogs');
  } catch {
    // Nothing stored.
  }
}

/** The user's full catalog: cached first, refreshed in the background. */
export function useProductCatalog(userId: number): SearchableProduct[] | null {
  const [products, setProducts] = useState<SearchableProduct[] | null>(() => memory.get(userId)?.products ?? null);

  useEffect(() => {
    let cancelled = false;
    const listener = (owner: number, next: SearchableProduct[]) => {
      if (!cancelled && owner === userId) setProducts(next);
    };
    listeners.add(listener);
    void readCachedCatalog(userId).then((record) => {
      if (!cancelled && record) setProducts(record.products);
      return syncCatalog(userId);
    }).then((fresh) => {
      if (!cancelled && fresh) setProducts(fresh);
    });
    const onOnline = () => void syncCatalog(userId);
    window.addEventListener('online', onOnline);
    return () => {
      cancelled = true;
      listeners.delete(listener);
      window.removeEventListener('online', onOnline);
    };
  }, [userId]);

  return products;
}
