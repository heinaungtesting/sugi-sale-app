'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { groupProductsIntoFamilies, rankProductsForSearch, type ProductVariant } from '@/domain/products/search-ranking';
import { triggerTapHaptic } from '@/lib/haptics';
import { useProductCatalog } from '@/lib/product-catalog-cache';
import { enqueueSale, initSaleQueue } from '@/lib/sale-queue';
import { undoQueuedTap } from '@/lib/tap-undo';

type LastTap = { queueKey: string; label: string; points: number; state: 'shown' | 'undoing' | 'undone' | 'undo-failed' };

/**
 * Log a sale straight from the product page, through the same offline queue
 * as Home. Variants come from the catalog saved on the phone.
 */
export function ProductLogButtons({ userId, productId }: { userId: number; productId: number }) {
  const catalog = useProductCatalog(userId);
  const [lastTap, setLastTap] = useState<LastTap | null>(null);

  useEffect(() => initSaleQueue(userId), [userId]);

  useEffect(() => {
    if (!lastTap || lastTap.state === 'undoing') return;
    const timer = window.setTimeout(() => setLastTap(null), lastTap.state === 'undo-failed' ? 7000 : 5000);
    return () => window.clearTimeout(timer);
  }, [lastTap]);

  const family = useMemo(() => {
    if (!catalog) return null;
    const rows = catalog.filter((product) => Number(product.id) === productId);
    if (rows.length === 0) return null;
    return groupProductsIntoFamilies(rankProductsForSearch(rows, ''), 1)[0] ?? null;
  }, [catalog, productId]);

  if (!catalog) return <p className="product-log-note">記録ボタンを準備しています…</p>;
  if (!family) return null;

  function log(variant: ProductVariant) {
    triggerTapHaptic();
    const entry = enqueueSale({
      ownerUserId: userId,
      productId: variant.productId,
      variantId: variant.variantId ?? null,
      productName: variant.productName,
      pointValue: variant.pointValue,
      quantity: 1,
    });
    setLastTap({ queueKey: entry.idempotencyKey, label: variant.productName, points: variant.pointValue, state: 'shown' });
  }

  async function undo() {
    if (!lastTap || lastTap.state !== 'shown') return;
    const key = lastTap.queueKey;
    setLastTap({ ...lastTap, state: 'undoing' });
    const result = await undoQueuedTap(key).catch(() => ({ ok: false as const }));
    setLastTap((current) => (current && current.queueKey === key ? { ...current, state: result.ok ? 'undone' : 'undo-failed' } : current));
  }

  return (
    <section className="product-log-panel" aria-label="この商品を記録">
      <h3>この商品を記録</h3>
      <div className="variant-grid">
        {family.variants.map((variant) => (
          variant.pointValue > 0 ? (
            <button key={`${variant.productId}:${variant.variantId ?? 'base'}`} type="button" className="variant-button sale-tap-button" onClick={() => log(variant)}>
              <span className="variant-label">{family.variants.length === 1 && variant.label === '標準' ? '記録' : variant.label}</span>
              <small className="variant-points">{variant.pointValue}pt</small>
            </button>
          ) : (
            <Link key={`${variant.productId}:${variant.variantId ?? 'base'}`} className="variant-button product-log-unset" href="/">
              <span className="variant-label">{variant.label}</span>
              <small className="variant-points">点数未設定・ホームで記録</small>
            </Link>
          )
        ))}
      </div>
      {lastTap && (
        <div className={`product-log-confirm tap-confirm-${lastTap.state}`} role="status" aria-live="polite">
          <span>
            {lastTap.state === 'undone'
              ? '取り消しました'
              : lastTap.state === 'undo-failed'
                ? '取り消せませんでした。ホームの「今日の記録」から修正してください。'
                : `記録しました：${lastTap.label} ×1 · ${lastTap.points}pt`}
          </span>
          {(lastTap.state === 'shown' || lastTap.state === 'undoing') && (
            <button type="button" onClick={() => void undo()} disabled={lastTap.state === 'undoing'}>
              {lastTap.state === 'undoing' ? '取消中…' : '取消'}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
