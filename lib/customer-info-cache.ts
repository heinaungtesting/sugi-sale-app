'use client';

import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import { useEffect, useState } from 'react';
import { isCustomerLanguage, type CustomerInfoCard, type CustomerLanguage } from '@/domain/customer-info/customer-info';

// Published customer cards cached on the device so the card opens with no
// signal (FR offline). Cards are shared catalog content, not per-user data.
// Medicine cards are never cached: only admins may read them, and the server
// checks that on every open. The device keeps just their product ids so the ⓘ
// button still shows.

const DB_NAME = 'sugi-customer-info';
// v2: a product holds a list of item cards per language (Product Space import).
// v3: medicine cards leave the cache; the upgrade drops anything cached before.
const DB_VERSION = 3;
const SYNC_INTERVAL_MS = 6 * 60 * 60 * 1000;
const CACHE_OPEN_TIMEOUT_MS = 1500;
export const CARD_LANGUAGE_STORAGE_KEY = 'sugi-customer-info-language';

export type CachedProductCards = { product_id: number; cards: Partial<Record<CustomerLanguage, CustomerInfoCard[]>> };

type BundleResponse = {
  version: number;
  products: CachedProductCards[];
  carded_product_ids: number[];
  /** Medicines with a card: ids only, their text is read online each time. */
  restricted_product_ids?: number[];
};

interface CustomerInfoDb extends DBSchema {
  cards: { key: number; value: CachedProductCards };
  meta: { key: string; value: { key: string; version: number; syncedAt: number; restrictedIds?: number[] } };
}

let dbPromise: Promise<IDBPDatabase<CustomerInfoDb>> | null = null;
let cardedIds = new Set<number>();
let lastSyncAt = 0;
let syncInFlight: Promise<void> | null = null;
let syncedThisSession = false;
const listeners = new Set<(ids: Set<number>) => void>();

function db() {
  if (!dbPromise) {
    dbPromise = openDB<CustomerInfoDb>(DB_NAME, DB_VERSION, {
      upgrade(database, oldVersion) {
        // Older caches hold one card per language (v1) or medicine text (v2):
        // drop them and the sync version so the next sync is a full one.
        if (oldVersion >= 1) {
          database.deleteObjectStore('cards');
          database.deleteObjectStore('meta');
        }
        database.createObjectStore('cards', { keyPath: 'product_id' });
        database.createObjectStore('meta', { keyPath: 'key' });
      },
      blocked() {
        // Another tab still has the old version open; the service worker
        // reload releases it. Until then callers time out and use the network.
      },
      blocking() {
        // A newer version wants to upgrade: let go so this tab never blocks it.
        void dbPromise?.then((database) => database.close());
        dbPromise = null;
      },
    });
  }
  // An upgrade blocked by another tab never resolves; never let a card wait on it.
  return Promise.race([
    dbPromise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error('customer info cache unavailable')), CACHE_OPEN_TIMEOUT_MS)),
  ]);
}

function publish(ids: Set<number>) {
  cardedIds = ids;
  for (const listener of listeners) listener(ids);
}

export async function getCachedCards(productId: number): Promise<CachedProductCards | undefined> {
  try {
    return await (await db()).get('cards', productId);
  } catch {
    return undefined;
  }
}

async function loadCachedIndex(): Promise<void> {
  try {
    const database = await db();
    const [keys, meta] = await Promise.all([database.getAllKeys('cards'), database.get('meta', 'bundle')]);
    lastSyncAt = meta?.syncedAt ?? 0;
    publish(new Set([...keys.map(Number), ...(meta?.restrictedIds ?? [])]));
  } catch {
    // IndexedDB unavailable (private mode): the card still opens online.
  }
}

/**
 * Pulls changed cards since the cached version. The first sync of each page
 * session is a full sync, so a device never trusts a stale version forever.
 */
export function syncCustomerInfo(options: { force?: boolean } = {}): Promise<void> {
  if (syncInFlight) return syncInFlight;
  syncInFlight = (async () => {
    try {
      const database = await db();
      const meta = await database.get('meta', 'bundle');
      const since = options.force || !syncedThisSession ? 0 : meta?.version ?? 0;
      const response = await fetch(`/api/customer-info/bundle?since=${since}`, { cache: 'no-store' });
      if (!response.ok) return;
      const bundle = await response.json() as BundleResponse;
      const keep = new Set(bundle.carded_product_ids);
      const restrictedIds = (bundle.restricted_product_ids ?? []).filter((id) => Number.isSafeInteger(id));
      const tx = database.transaction(['cards', 'meta'], 'readwrite');
      const cards = tx.objectStore('cards');
      for (const key of await cards.getAllKeys()) {
        if (!keep.has(Number(key))) await cards.delete(key);
      }
      for (const product of bundle.products) {
        if (keep.has(product.product_id)) await cards.put(product);
      }
      const syncedAt = Date.now();
      await tx.objectStore('meta').put({ key: 'bundle', version: bundle.version, syncedAt, restrictedIds });
      await tx.done;
      lastSyncAt = syncedAt;
      syncedThisSession = true;
      publish(new Set([...keep, ...restrictedIds]));
    } catch {
      // Offline or server error: keep serving the cached cards.
    } finally {
      syncInFlight = null;
    }
  })();
  return syncInFlight;
}

let started = false;

function startSync() {
  if (started || typeof window === 'undefined') return;
  started = true;
  void loadCachedIndex().then(() => {
    if (navigator.onLine !== false) void syncCustomerInfo();
  });
  window.addEventListener('online', () => void syncCustomerInfo());
  window.setInterval(() => {
    if (navigator.onLine !== false && Date.now() - lastSyncAt >= SYNC_INTERVAL_MS) void syncCustomerInfo();
  }, 15 * 60 * 1000);
}

/** Product ids with a published card on this device; starts background sync once. */
export function useCustomerInfoIndex(): Set<number> {
  const [ids, setIds] = useState<Set<number>>(cardedIds);
  useEffect(() => {
    listeners.add(setIds);
    setIds(cardedIds);
    startSync();
    return () => {
      listeners.delete(setIds);
    };
  }, []);
  return ids;
}

export function readCardLanguage(): CustomerLanguage {
  try {
    const stored = window.localStorage.getItem(CARD_LANGUAGE_STORAGE_KEY);
    return isCustomerLanguage(stored) ? stored : 'en';
  } catch {
    return 'en';
  }
}

export function saveCardLanguage(language: CustomerLanguage) {
  try {
    window.localStorage.setItem(CARD_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Storage blocked: the toggle still works for this card.
  }
}
