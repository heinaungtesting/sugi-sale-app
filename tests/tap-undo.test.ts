import { beforeEach, describe, expect, it, vi } from 'vitest';

type Entry = {
  idempotencyKey: string;
  status: 'pending' | 'sending' | 'synced' | 'failed';
  sale?: { id: number; quantity: number };
};

const state: { entries: Entry[] } = { entries: [] };
const removeEntry = vi.fn((key: string) => {
  const before = state.entries.length;
  state.entries = state.entries.filter((entry) => entry.idempotencyKey !== key);
  return state.entries.length < before;
});
const csrfFetch = vi.fn();

vi.mock('@/lib/sale-queue', () => ({
  getSnapshot: () => state,
  removeEntry: (key: string) => removeEntry(key),
  subscribe: (cb: (snap: typeof state) => void) => {
    cb(state);
    return () => {};
  },
}));
vi.mock('@/lib/csrf-client', () => ({ csrfFetch: (...args: unknown[]) => csrfFetch(...args) }));

const { undoQueuedTap } = await import('@/lib/tap-undo');

describe('undoQueuedTap takes back exactly one tap', () => {
  beforeEach(() => {
    state.entries = [];
    removeEntry.mockClear();
    csrfFetch.mockReset();
  });

  it('drops a tap that is still waiting on the phone without calling the server', async () => {
    state.entries = [{ idempotencyKey: 'a', status: 'pending' }];
    await expect(undoQueuedTap('a')).resolves.toEqual({ ok: true, action: 'dropped' });
    expect(csrfFetch).not.toHaveBeenCalled();
  });

  it('decreases a shared sale row by one when it holds more than one tap', async () => {
    state.entries = [{ idempotencyKey: 'a', status: 'synced', sale: { id: 7, quantity: 1 } }];
    csrfFetch.mockResolvedValue({ ok: true, status: 200 });
    await expect(undoQueuedTap('a', 3)).resolves.toEqual({ ok: true, action: 'decreased', saleId: 7 });
    expect(csrfFetch).toHaveBeenCalledWith('/api/sales/7', expect.objectContaining({ method: 'PATCH', body: JSON.stringify({ delta: -1 }) }));
  });

  it('deletes the row when it holds a single tap, and treats 404 as already gone', async () => {
    state.entries = [{ idempotencyKey: 'a', status: 'synced', sale: { id: 9, quantity: 1 } }];
    csrfFetch.mockResolvedValue({ ok: false, status: 404 });
    await expect(undoQueuedTap('a', 1)).resolves.toEqual({ ok: true, action: 'deleted', saleId: 9 });
    expect(csrfFetch).toHaveBeenCalledWith('/api/sales/9', { method: 'DELETE' });
  });

  it('reports a failure and keeps the tap when the server refuses', async () => {
    state.entries = [{ idempotencyKey: 'a', status: 'synced', sale: { id: 9, quantity: 2 } }];
    csrfFetch.mockResolvedValue({ ok: false, status: 500 });
    await expect(undoQueuedTap('a')).resolves.toEqual({ ok: false, reason: 'failed' });
    expect(removeEntry).not.toHaveBeenCalled();
  });

  it('reports a missing tap', async () => {
    await expect(undoQueuedTap('nope')).resolves.toEqual({ ok: false, reason: 'missing' });
  });
});
