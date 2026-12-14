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
const cancelUnsentEntry = vi.fn(async (key: string): Promise<'cancelled' | 'in-flight' | 'missing'> => (removeEntry(key) ? 'cancelled' : 'missing'));

vi.mock('@/lib/sale-queue', () => ({
  getSnapshot: () => state,
  removeEntry: (key: string) => removeEntry(key),
  cancelUnsentEntry: (key: string) => cancelUnsentEntry(key),
  isClaiming: () => false,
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
    cancelUnsentEntry.mockClear();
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

  it('does not report an unsent tap as undone while a sender holds it', async () => {
    vi.useFakeTimers();
    try {
      state.entries = [{ idempotencyKey: 'a', status: 'pending' }];
      cancelUnsentEntry.mockImplementation(async () => 'in-flight');
      const result = undoQueuedTap('a');
      await vi.runAllTimersAsync();
      await expect(result).resolves.toEqual({ ok: false, reason: 'failed' });
      expect(removeEntry).not.toHaveBeenCalled();
      expect(csrfFetch).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
      cancelUnsentEntry.mockImplementation(async (key: string) => (removeEntry(key) ? 'cancelled' : 'missing'));
    }
  });

  it('keeps waiting while a background worker sends the tap, then takes back the saved sale', async () => {
    vi.useFakeTimers();
    try {
      state.entries = [{ idempotencyKey: 'a', status: 'pending' }];
      let calls = 0;
      cancelUnsentEntry.mockImplementation(async () => {
        calls += 1;
        // The worker's send lands after about 3 seconds.
        if (calls >= 6) state.entries = [{ idempotencyKey: 'a', status: 'synced', sale: { id: 4, quantity: 1 } }];
        return 'in-flight';
      });
      csrfFetch.mockResolvedValue({ ok: true, status: 200 });
      const result = undoQueuedTap('a', 1);
      await vi.runAllTimersAsync();
      await expect(result).resolves.toEqual({ ok: true, action: 'deleted', saleId: 4 });
      expect(csrfFetch).toHaveBeenCalledWith('/api/sales/4', { method: 'DELETE' });
    } finally {
      vi.useRealTimers();
      cancelUnsentEntry.mockImplementation(async (key: string) => (removeEntry(key) ? 'cancelled' : 'missing'));
    }
  });
});
