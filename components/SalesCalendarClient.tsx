'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { PageCard } from '@/components/PageCard';
import { groupProductsIntoFamilies, rankProductsForSearch, type ProductFamily, type ProductVariant, type SearchableProduct } from '@/domain/products/search-ranking';
import { enqueueSale, getSnapshot, initSaleQueue, pruneSyncedToServerIds, subscribe, type QueueSnapshot } from '@/lib/sale-queue';
import { buildCalendarCells, monthAnchorDate } from '@/lib/sales-calendar';
import { mergeDisplayedSales } from '@/lib/sale-display';
import { csrfFetch } from '@/lib/csrf-client';
import { triggerTapHaptic } from '@/lib/haptics';
import { invalidateCatalog, useProductCatalog } from '@/lib/product-catalog-cache';
import { useOnlineStatus } from '@/lib/use-online-status';

type MonthTotal = { sold_date: string; total_points: number; total_items: number };
type SaleLog = { id: number; product_name: string; quantity: number; total_points: number; points_per_item: number; _queueKey?: string };


type Props = {
  userId: number;
  products: SearchableProduct[];
  initialMonth: string;
  initialDate: string;
  monthTotals: MonthTotal[];
  day: { total_points: number; total_items: number; logs: SaleLog[] };
};

const TAP_DEBOUNCE_MS = 250;
const SEARCH_DEBOUNCE_MS = 200;
const ADD_FAMILY_PAGE_SIZE = 12;
const LONG_PRESS_MS = 550;

function monthLabel(month: string) {
  const [year, m] = month.split('-').map(Number);
  return new Intl.DateTimeFormat('ja-JP', { timeZone: 'UTC', year: 'numeric', month: 'long' }).format(new Date(Date.UTC(year, m - 1, 1)));
}
function fullDateLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('ja-JP', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(Date.UTC(year, month - 1, day)));
}
function tokyoToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function shiftDate(date: string, delta: number) {
  const [year, month, day] = date.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day + delta));
  return d.toISOString().slice(0, 10);
}

function variantDisplayLabel(variant: ProductVariant, family: ProductFamily) {
  if (family.variants.length === 1 && variant.label === '標準') return '追加';
  return variant.label;
}

export function SalesCalendarClient({ userId, products, initialMonth, initialDate, monthTotals, day }: Props) {
  const router = useRouter();
  const [month, setMonth] = useState(initialMonth);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [totals, setTotals] = useState(monthTotals);
  const [logs, setLogs] = useState(day.logs);
  const [summary, setSummary] = useState({ total_points: day.total_points, total_items: day.total_items });
  const [addQuery, setAddQuery] = useState('');
  const [searchProducts, setSearchProducts] = useState<SearchableProduct[]>(products);
  const [isSearching, setIsSearching] = useState(false);
  const [visibleFamilyLimit, setVisibleFamilyLimit] = useState(ADD_FAMILY_PAGE_SIZE);
  const [recentlyTapped, setRecentlyTapped] = useState<string | null>(null);
  const [editingVariant, setEditingVariant] = useState<ProductVariant | null>(null);
  const [pointEdit, setPointEdit] = useState('');
  const [pointEditError, setPointEditError] = useState<string | null>(null);
  const [isSavingPoints, setIsSavingPoints] = useState(false);
  const [logAfterPointSave, setLogAfterPointSave] = useState(false);
  const [pointOverrides, setPointOverrides] = useState<Record<string, number>>({});
  const [editingSale, setEditingSale] = useState<SaleLog | null>(null);
  const [salePointEdit, setSalePointEdit] = useState('');
  const [salePointError, setSalePointError] = useState<string | null>(null);
  const [isSavingSalePoints, setIsSavingSalePoints] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  const [busyLogId, setBusyLogId] = useState<number | null>(null);
  const catalog = useProductCatalog(userId);
  const online = useOnlineStatus();
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggered = useRef(false);
  const dateRequest = useRef(0);
  const monthRequest = useRef(0);
  const [queueSnapshot, setQueueSnapshot] = useState<QueueSnapshot>(() => getSnapshot());
  const totalByDate = useMemo(() => new Map(totals.map((t) => [t.sold_date, t])), [totals]);
  const cells = useMemo(() => buildCalendarCells(month), [month]);
  const normalizedQuery = addQuery.trim();
  const allAddFamilies = useMemo(() => {
    if (!normalizedQuery) return [];
    const ranked = rankProductsForSearch(searchProducts, normalizedQuery, searchProducts.length);
    return groupProductsIntoFamilies(ranked, searchProducts.length);
  }, [normalizedQuery, searchProducts]);
  const addFamilies = allAddFamilies.slice(0, visibleFamilyLimit);
  const hiddenFamilyCount = Math.max(0, allAddFamilies.length - addFamilies.length);

  useEffect(() => () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
  }, []);

  useEffect(() => {
    const dispose = initSaleQueue(userId);
    const unsub = subscribe((next) => setQueueSnapshot(next));
    setQueueSnapshot(getSnapshot());
    return () => {
      unsub();
      dispose();
    };
  }, [userId]);

  useEffect(() => {
    // Once the server has the canonical record, drop the queue entry from the
    // optimistic logs list.
    const ids = new Set(logs.map((l) => Number(l.id)).filter((n) => n > 0));
    pruneSyncedToServerIds(ids);
  }, [logs]);

  useEffect(() => {
    if (!normalizedQuery) {
      setSearchProducts(products);
      setIsSearching(false);
      return;
    }

    // Same as Home: device catalog first, then the server's fuzzy matches on top.
    const localProducts = catalog ?? products;
    setSearchProducts(localProducts);
    if (!online) {
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);
    const timer = window.setTimeout(() => {
      fetch(`/api/products?q=${encodeURIComponent(normalizedQuery)}`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('search failed'))))
        .then((data: SearchableProduct[]) => setSearchProducts([...data, ...localProducts]))
        .catch((error) => {
          if (error.name !== 'AbortError') setSearchProducts(localProducts);
        })
        .finally(() => {
          if (!controller.signal.aborted) setIsSearching(false);
        });
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [normalizedQuery, products, catalog, online]);

  useEffect(() => {
    const needsRefresh = queueSnapshot.entries.some((entry) =>
      entry.soldDate === selectedDate && entry.status === 'synced' && entry.sale &&
      !logs.some((log) => Number(log.id) === Number(entry.sale!.id)));
    if (!needsRefresh) return;
    const controller = new AbortController();
    const request = ++dateRequest.current;
    const monthVersion = monthRequest.current;
    void Promise.all([
      fetch(`/api/sales/date?date=${selectedDate}`, { signal: controller.signal }),
      fetch(`/api/sales/month?month=${month}`, { signal: controller.signal }),
    ]).then(async ([dateResponse, monthResponse]) => {
      const data = dateResponse.ok ? await dateResponse.json() : null;
      const monthData = monthResponse.ok ? await monthResponse.json() : null;
      if (controller.signal.aborted || request !== dateRequest.current) return;
      if (data) {
        setLogs(data.logs);
        setSummary({ total_points: data.total_points, total_items: data.total_items });
      }
      if (monthData && monthVersion === monthRequest.current) setTotals(monthData);
    }).catch(() => {});
    return () => controller.abort();
  }, [queueSnapshot, logs, selectedDate, month]);

  // Merge queue entries for the selected date into the displayed log list.
  const displayedLogs = useMemo(() => {
    const serverIds = new Set(logs.map((l) => Number(l.id)));
    const merged: SaleLog[] = logs.map((l) => ({ ...l }));
    for (const entry of queueSnapshot.entries) {
      if (entry.soldDate !== selectedDate) continue;
      if (entry.status === 'synced' && entry.sale && serverIds.has(Number(entry.sale.id))) {
        continue;
      }
      if (entry.status === 'synced' && entry.sale) {
        merged.unshift({
          id: Number(entry.sale.id),
          product_name: entry.sale.product_name,
          quantity: Number(entry.sale.quantity),
          points_per_item: Number(entry.sale.points_per_item),
          total_points: Number(entry.sale.total_points),
          _queueKey: entry.idempotencyKey,
        });
      } else if (entry.status === 'pending' || entry.status === 'sending' || entry.status === 'failed') {
        merged.unshift({
          id: -entry.enqueuedAt,
          product_name: entry.productName,
          quantity: entry.quantity,
          points_per_item: entry.pointValue,
          total_points: entry.pointValue * entry.quantity,
          _queueKey: entry.idempotencyKey,
        });
      }
    }
    return mergeDisplayedSales(merged);
  }, [logs, queueSnapshot, selectedDate]);

  async function loadDate(date: string) {
    const request = ++dateRequest.current;
    setSelectedDate(date);
    if (date.slice(0, 7) !== month) await loadMonth(date.slice(0, 7));
    const res = await fetch(`/api/sales/date?date=${date}`);
    if (!res.ok) return;
    const data = await res.json();
    if (request !== dateRequest.current) return;
    setLogs(data.logs);
    setSummary({ total_points: data.total_points, total_items: data.total_items });
  }
  async function loadMonth(nextMonth: string) {
    const request = ++monthRequest.current;
    setMonth(nextMonth);
    const res = await fetch(`/api/sales/month?month=${nextMonth}`);
    if (res.ok) {
      const data = await res.json();
      if (request === monthRequest.current) setTotals(data);
    }
  }
  async function refreshSelected() {
    await loadDate(selectedDate);
    const res = await fetch(`/api/sales/month?month=${month}`);
    if (res.ok) setTotals(await res.json());
  }
  // Row edits go straight to the server; say so when one does not land.
  async function sendLogEdit(id: number, init: RequestInit) {
    if (busyLogId === id) return;
    setEditError(null);
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setEditError('オフラインのため変更は保存されていません。電波が戻ってからもう一度押してください。');
      return;
    }
    setBusyLogId(id);
    try {
      const res = await csrfFetch(`/api/sales/${id}`, init);
      if (!res.ok && res.status !== 404) {
        setEditError('変更を保存できませんでした。もう一度お試しください。');
        return;
      }
      await refreshSelected().catch(() => undefined);
      router.refresh();
    } catch {
      setEditError('オフラインのため変更は保存されていません。電波が戻ってからもう一度押してください。');
    } finally {
      setBusyLogId((current) => (current === id ? null : current));
    }
  }
  async function deleteLog(id: number) {
    await sendLogEdit(id, { method: 'DELETE' });
  }
  async function changeQty(id: number, delta: number) {
    await sendLogEdit(id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ delta }) });
  }
  function closePointEditor() {
    if (isSavingPoints) return;
    longPressTriggered.current = false;
    setLogAfterPointSave(false);
    setEditingVariant(null);
    setPointEdit('');
    setPointEditError(null);
  }

  async function saveVariantPoints(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingVariant || isSavingPoints) return;
    const points = Number(pointEdit.normalize('NFKC').trim());
    if (!Number.isInteger(points) || points <= 0 || points > 9999) {
      setPointEditError('1〜9999の点数を入力してください。');
      return;
    }

    setIsSavingPoints(true);
    setPointEditError(null);
    const response = await csrfFetch('/api/products', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product_id: editingVariant.productId,
        variant_id: editingVariant.variantId ?? null,
        point_value: points,
      }),
    }).catch(() => null);
    setIsSavingPoints(false);
    if (!response?.ok) {
      setPointEditError('点数を保存できませんでした。もう一度お試しください。');
      return;
    }

    invalidateCatalog(userId);
    const savedVariant = editingVariant;
    const shouldLog = logAfterPointSave;
    setPointOverrides((current) => ({ ...current, [`${savedVariant.productId}:${savedVariant.variantId ?? 'base'}`]: points }));
    setLogAfterPointSave(false);
    longPressTriggered.current = false;
    setEditingVariant(null);
    setPointEdit('');
    if (shouldLog) addProductToSelectedDate(savedVariant, points);
  }

  function pointValueFor(variant: ProductVariant) {
    return pointOverrides[`${variant.productId}:${variant.variantId ?? 'base'}`] ?? variant.pointValue;
  }

  function openPointEditor(variant: ProductVariant, shouldLog = false) {
    setEditingVariant(variant);
    setLogAfterPointSave(shouldLog);
    setPointEdit(shouldLog ? '' : String(pointValueFor(variant)));
    setPointEditError(null);
  }

  function cancelLongPress() {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = null;
  }

  function startLongPress(variant: ProductVariant) {
    cancelLongPress();
    longPressTriggered.current = false;
    longPressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      openPointEditor(variant);
    }, LONG_PRESS_MS);
  }

  function handleAddProduct(variant: ProductVariant) {
    if (longPressTriggered.current) {
      longPressTriggered.current = false;
      return;
    }
    if (pointValueFor(variant) <= 0) {
      openPointEditor(variant, true);
      return;
    }
    addProductToSelectedDate(variant);
  }

  function addProductToSelectedDate(variant: ProductVariant, assignedPoints?: number) {
    const busyKey = `${variant.productId}:${variant.variantId ?? 'base'}`;
    if (recentlyTapped === busyKey) return;
    triggerTapHaptic();
    setRecentlyTapped(busyKey);
    setTimeout(() => {
      setRecentlyTapped((current) => (current === busyKey ? null : current));
    }, TAP_DEBOUNCE_MS);
    enqueueSale({
      ownerUserId: userId,
      productId: variant.productId,
      variantId: variant.variantId ?? null,
      productName: variant.productName,
      pointValue: assignedPoints ?? pointValueFor(variant),
      quantity: 1,
      soldDate: selectedDate,
    });
    setAddQuery('');
    setVisibleFamilyLimit(ADD_FAMILY_PAGE_SIZE);
  }
  async function jumpTo(date: string) {
    if (isSavingSalePoints) return;
    setEditingSale(null);
    setSalePointError(null);
    await loadDate(date);
  }

  async function saveSalePoints(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingSale || isSavingSalePoints) return;
    const points = Number(salePointEdit.normalize('NFKC').trim());
    if (!Number.isInteger(points) || points <= 0 || points > 9999) {
      setSalePointError('1〜9999の点数を入力してください。');
      return;
    }
    // A displayed row can combine multiple older records with the same name and
    // points. Correct all of its server records so its full quantity is updated.
    const ids = logs.filter((log) => log.product_name === editingSale.product_name && log.points_per_item === editingSale.points_per_item).map((log) => log.id);
    setIsSavingSalePoints(true);
    setSalePointError(null);
    const results = await Promise.all(ids.map((id) => csrfFetch(`/api/sales/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ point_value: points }),
    }).catch(() => null)));
    if (results.length === 0 || results.some((res) => !res?.ok)) {
      setSalePointError('点数を保存できませんでした。もう一度お試しください。');
      setIsSavingSalePoints(false);
      return;
    }
    try {
      await refreshSelected();
      setEditingSale(null);
      router.refresh();
    } catch {
      setSalePointError('点数は保存されました。最新の記録を表示するにはページを再読み込みしてください。');
    } finally {
      setIsSavingSalePoints(false);
    }
  }

  const today = tokyoToday();

  return (
    <section className="sales-page-v2">
      <PageCard className="sales-calendar-card" aria-label="月間カレンダー">
        <div className="sales-calendar-header">
          <button className="circle-button" aria-label="前の月" onClick={() => jumpTo(monthAnchorDate(month, -1))}>‹</button>
          <div className="month-title-block">
            <strong>{monthLabel(month)}</strong>
            <span>日付をタップして記録を確認</span>
          </div>
          <button className="circle-button" aria-label="次の月" onClick={() => jumpTo(monthAnchorDate(month, 1))}>›</button>
        </div>
        <div className="sales-weekdays" aria-hidden="true">
          <span>日</span><span>月</span><span>火</span><span>水</span><span>木</span><span>金</span><span>土</span>
        </div>
        <div className="sales-date-grid">
          {cells.map((cell) => {
            const total = totalByDate.get(cell.date);
            const isSelected = cell.date === selectedDate;
            const className = ['sales-day', !cell.inMonth ? 'muted-day' : '', isSelected ? 'selected-day-pill' : '', total ? 'has-sales' : ''].filter(Boolean).join(' ');
            return (
              <button key={cell.date} className={className} aria-pressed={isSelected} onClick={() => jumpTo(cell.date)}>
                <strong>{cell.day}</strong>
                {total && !isSelected && <span className="sales-day-dot" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </PageCard>

      <PageCard className="sales-detail-card" aria-label="選択日の記録">
        <div className="sales-detail-header">
          <div>
            <span className="detail-kicker">選択日</span>
            <h2>{fullDateLabel(selectedDate)}</h2>
            <p className="selected-day-total">{summary.total_items}点 · {summary.total_points}pt</p>
          </div>
          <div className="date-stepper">
            <button aria-label="前の日" onClick={() => jumpTo(shiftDate(selectedDate, -1))}>‹</button>
            <button onClick={() => jumpTo(today)}>今日</button>
            <button aria-label="次の日" onClick={() => jumpTo(shiftDate(selectedDate, 1))}>›</button>
          </div>
        </div>

        <div className="calendar-add-inline" aria-label="選択日に商品を追加">
          <label htmlFor="calendar-add-search">選択日に商品を追加</label>
          <p className="calendar-add-help">タップで×1を記録。長押しまたは「点数変更」で点数を変更できます。</p>
          <input
            id="calendar-add-search"
            className="calendar-add-input"
            value={addQuery}
            onChange={(event) => {
              setAddQuery(event.target.value);
              setVisibleFamilyLimit(ADD_FAMILY_PAGE_SIZE);
            }}
            placeholder="商品検索"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          {normalizedQuery && (
            <div className="calendar-add-results">
              {isSearching ? (
                <span className="muted" aria-live="polite">検索中...</span>
              ) : allAddFamilies.length === 0 ? (
                <span className="muted">商品が見つかりません</span>
              ) : (
                <>
                  <div className="calendar-add-result-count" aria-live="polite">
                    全{allAddFamilies.length}件中 {addFamilies.length}件を表示
                  </div>
                  {addFamilies.map((family) => (
                    <section key={family.name} className="calendar-add-family" aria-label={`${family.name}を追加`}>
                      <strong>{family.name}</strong>
                      <div className="calendar-add-variants">
                        {family.variants.map((variant) => {
                          const busyKey = `${variant.productId}:${variant.variantId ?? 'base'}`;
                          const isDebouncing = recentlyTapped === busyKey;
                          return (
                            <div key={busyKey} className="calendar-variant-actions">
                              <button className="sale-tap-button" onPointerDown={() => startLongPress(variant)} onPointerUp={cancelLongPress} onPointerLeave={cancelLongPress} onPointerCancel={cancelLongPress} onContextMenu={(event) => event.preventDefault()} onClick={() => handleAddProduct(variant)} disabled={isDebouncing} title={variant.productName} aria-busy={isDebouncing}>
                                {variantDisplayLabel(variant, family)}
                                <small>{pointValueFor(variant) > 0 ? `${pointValueFor(variant)}pt` : '点数未設定'}</small>
                              </button>
                              <button type="button" className="calendar-point-edit" aria-label={`${variant.productName}の点数を変更`} onClick={() => openPointEditor(variant)}>点数変更</button>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                  {hiddenFamilyCount > 0 && (
                    <button
                      type="button"
                      className="calendar-add-more"
                      onClick={() => setVisibleFamilyLimit((current) => current + ADD_FAMILY_PAGE_SIZE)}
                    >
                      もっと見る（残り{hiddenFamilyCount}件）
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        <div className="sales-log-scroll">
          {editError && <div className="error" role="alert">{editError}</div>}
          {displayedLogs.length === 0 ? (
            <div className="sales-empty-state">
              <strong>記録はありません</strong>
              <span>別の日付を選ぶか、ここから商品を追加してください。</span>
            </div>
          ) : displayedLogs.map((log) => {
            const className = log._queueKey ? 'sales-log-card sales-log-pending' : 'sales-log-card';
            return (
              <article className={className} key={`${log._queueKey ?? 'srv'}-${log.id}`}>
                <div>
                  <strong>{log.product_name}</strong>
                  <span>{log.points_per_item}pt ×{log.quantity} = {log.total_points}pt</span>
                </div>
                <div className="small-actions sale-controls">
                  {log._queueKey ? (
                    <span className="muted" aria-hidden="true">↻</span>
                  ) : (
                    <>
                      <button aria-label={`${log.product_name}を減らす`} onClick={() => changeQty(log.id, -1)} disabled={isSavingSalePoints || busyLogId === log.id}>−</button>
                      <button aria-label={`${log.product_name}を増やす`} onClick={() => changeQty(log.id, 1)} disabled={isSavingSalePoints || busyLogId === log.id}>+</button>
                      <button className="danger-soft" onClick={() => deleteLog(log.id)} disabled={isSavingSalePoints || busyLogId === log.id}>削除</button>
                    </>
                  )}
                </div>
                {!log._queueKey && (
                  editingSale?.id === log.id ? (
                    <form className="calendar-sale-point-form" onSubmit={saveSalePoints}>
                      <label htmlFor={`sale-points-${log.id}`}>1点あたりの点数</label>
                      <input id={`sale-points-${log.id}`} type="text" inputMode="numeric" value={salePointEdit} onChange={(event) => { setSalePointEdit(event.target.value); setSalePointError(null); }} maxLength={4} autoFocus disabled={isSavingSalePoints} aria-invalid={Boolean(salePointError)} aria-describedby={salePointError ? `sale-point-error-${log.id}` : undefined} />
                      <button type="submit" disabled={isSavingSalePoints}>{isSavingSalePoints ? '保存中...' : '点数保存'}</button>
                      <button type="button" className="secondary" onClick={() => setEditingSale(null)} disabled={isSavingSalePoints}>キャンセル</button>
                      {salePointError && <p id={`sale-point-error-${log.id}`} role="alert">{salePointError}</p>}
                    </form>
                  ) : (
                    <button type="button" className="calendar-point-edit" disabled={isSavingSalePoints} aria-label={`${log.product_name}の記録の点数を変更`} onClick={() => {
                      setEditingSale(log);
                      setSalePointEdit(String(log.points_per_item));
                      setSalePointError(null);
                    }}>点数変更</button>
                  )
                )}
              </article>
            );
          })}
        </div>
      </PageCard>

      {editingVariant && (
        <div
          className="point-editor-overlay"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) closePointEditor();
          }}
        >
          <form className="point-editor-card" role="dialog" aria-modal="true" aria-labelledby="calendar-point-editor-title" onSubmit={saveVariantPoints}>
            <h2 id="calendar-point-editor-title">{logAfterPointSave ? '記録前に点数を設定' : '点数を変更'}</h2>
            <strong>{editingVariant.productName}</strong>
            <label htmlFor="calendar-variant-point-edit">点数</label>
            <input
              id="calendar-variant-point-edit"
              value={pointEdit}
              onChange={(event) => setPointEdit(event.target.value)}
              type="text"
              inputMode="numeric"
              enterKeyHint="done"
              autoFocus
              maxLength={4}
              aria-invalid={Boolean(pointEditError)}
            />
            {pointEditError && <p className="point-editor-error" role="alert">{pointEditError}</p>}
            <div className="point-editor-actions">
              <button type="button" className="secondary" onClick={closePointEditor} disabled={isSavingPoints}>キャンセル</button>
              <button type="submit" disabled={isSavingPoints}>{logAfterPointSave ? '保存して記録' : '点数保存'}</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
