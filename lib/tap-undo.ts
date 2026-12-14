'use client';

import { csrfFetch } from '@/lib/csrf-client';
import { cancelUnsentEntry, getSnapshot, isClaiming, removeEntry, subscribe, type QueueEntry } from '@/lib/sale-queue';

export const UNDO_WAIT_MS = 10_000;

export type UndoResult =
  | { ok: true; action: 'dropped' | 'decreased' | 'deleted'; saleId?: number }
  | { ok: false; reason: 'offline' | 'failed' | 'missing' };

function findEntry(queueKey: string): QueueEntry | undefined {
  return getSnapshot().entries.find((entry) => entry.idempotencyKey === queueKey);
}

/** A tap that is being sent right now cannot be pulled back; wait for its answer. */
export function waitUntilSettled(queueKey: string, timeoutMs = UNDO_WAIT_MS): Promise<QueueEntry | undefined> {
  return new Promise((resolve) => {
    const settled = (entry: QueueEntry | undefined) => !entry || (entry.status !== 'sending' && !isClaiming(queueKey));
    const current = findEntry(queueKey);
    if (settled(current)) {
      resolve(current);
      return;
    }
    let finished = false;
    let unsubscribe: (() => void) | null = null;
    const finish = (entry: QueueEntry | undefined) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      unsubscribe?.();
      resolve(entry);
    };
    const timer = setTimeout(() => finish(findEntry(queueKey)), timeoutMs);
    // subscribe() calls back at once, so the unsubscribe handle may arrive after finish().
    unsubscribe = subscribe((next) => {
      const entry = next.entries.find((item) => item.idempotencyKey === queueKey);
      if (settled(entry)) finish(entry);
    });
    if (finished) unsubscribe();
  });
}

/**
 * Takes back exactly one tap. A tap still on the phone is dropped from the
 * queue. A tap the server has saved is taken off its sale row: repeated taps
 * share one row, so a row above 1 is decreased and a row of 1 is deleted.
 * `knownQuantity` is the row's quantity as the screen shows it now.
 */
/** How often undo looks again while another worker is sending the tap. */
export const UNDO_RETRY_MS = 500;

export async function undoQueuedTap(queueKey: string, knownQuantity?: number): Promise<UndoResult> {
  // A send held by the service worker or another tab is only seen here once it
  // finishes, so keep looking for the whole undo window before giving up.
  const deadline = Date.now() + UNDO_WAIT_MS;
  let entry: QueueEntry | undefined;
  for (;;) {
    entry = await waitUntilSettled(queueKey, Math.max(0, deadline - Date.now()));
    if (!entry) return { ok: false, reason: 'missing' };
    if (entry.status !== 'pending' && entry.status !== 'failed') break;
    // An unsent tap is taken back only if no sender has claimed it; otherwise wait for the send to finish.
    const cancel = await cancelUnsentEntry(queueKey);
    if (cancel === 'cancelled') return { ok: true, action: 'dropped' };
    if (cancel === 'missing') return { ok: false, reason: 'missing' };
    const current = getSnapshot().entries.find((item) => item.idempotencyKey === queueKey);
    if (current && current.status !== 'pending' && current.status !== 'failed') continue;
    if (Date.now() + UNDO_RETRY_MS > deadline) return { ok: false, reason: 'failed' };
    await new Promise<void>((resolve) => setTimeout(resolve, UNDO_RETRY_MS));
  }
  if (entry.status !== 'synced' || !entry.sale) return { ok: false, reason: 'failed' };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return { ok: false, reason: 'offline' };

  const saleId = Number(entry.sale.id);
  const quantities = getSnapshot().entries
    .filter((item) => item.sale && Number(item.sale.id) === saleId)
    .map((item) => Number(item.sale?.quantity ?? 0));
  const quantity = Math.max(Number(knownQuantity ?? 0), Number(entry.sale.quantity), ...quantities);
  const decrease = quantity > 1;
  try {
    const res = decrease
      ? await csrfFetch(`/api/sales/${saleId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delta: -1 }),
      })
      : await csrfFetch(`/api/sales/${saleId}`, { method: 'DELETE' });
    if (!res.ok && !(res.status === 404 && !decrease)) return { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'offline' };
  }
  removeEntry(queueKey);
  return { ok: true, action: decrease ? 'decreased' : 'deleted', saleId };
}
