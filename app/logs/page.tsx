import { redirect } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { CopyMonthSummaryButton } from '@/components/CopyMonthSummaryButton';
import { HistoryTabs } from '@/components/HistoryTabs';
import { PageCard } from '@/components/PageCard';
import { currentUser } from '@/lib/auth';
import { listSalesHistory, todaySaleDate } from '@/lib/sugi-db';
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/sugi-domain';

export const dynamic = 'force-dynamic';

function dateLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('ja-JP', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(Date.UTC(year, month - 1, day)));
}

function monthLabel(month: string) {
  const [year, m] = month.split('-').map(Number);
  return new Intl.DateTimeFormat('ja-JP', { timeZone: 'UTC', year: 'numeric', month: 'long' }).format(new Date(Date.UTC(year, m - 1, 1)));
}

function categoryTotals(logs: Array<{ category: string; quantity: number; total_points: number }>) {
  const totals = new Map<ProductCategory, { items: number; points: number }>(PRODUCT_CATEGORIES.map((category) => [category, { items: 0, points: 0 }]));
  for (const log of logs) {
    const category = PRODUCT_CATEGORIES.includes(log.category as ProductCategory) ? log.category as ProductCategory : 'ヘルスケア';
    const current = totals.get(category) ?? { items: 0, points: 0 };
    totals.set(category, { items: current.items + log.quantity, points: current.points + log.total_points });
  }
  return PRODUCT_CATEGORIES.map((category) => ({ category, ...(totals.get(category) ?? { items: 0, points: 0 }) }));
}

function shiftMonth(month: string, delta: number) {
  const [year, m] = month.split('-').map(Number);
  const date = new Date(Date.UTC(year, m - 1 + delta, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

// Only a real past or current month is accepted; anything else shows this month.
function selectedMonth(requested: string | string[] | undefined, currentMonth: string) {
  const value = Array.isArray(requested) ? requested[0] : requested;
  if (!value || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value) || value > currentMonth || value < '2024-01') return currentMonth;
  return value;
}

function productTotals(logs: Array<{ product_name: string; quantity: number; total_points: number }>) {
  const totals = new Map<string, { items: number; points: number }>();
  for (const log of logs) {
    const current = totals.get(log.product_name) ?? { items: 0, points: 0 };
    totals.set(log.product_name, { items: current.items + log.quantity, points: current.points + log.total_points });
  }
  return [...totals.entries()]
    .map(([name, total]) => ({ name, ...total }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'ja'));
}

export default async function LogsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await currentUser();
  if (!user) redirect('/login');

  const currentMonth = todaySaleDate().slice(0, 7);
  const month = selectedMonth((await searchParams).month, currentMonth);
  const isCurrentMonth = month === currentMonth;
  const label = monthLabel(month);
  const logs = await listSalesHistory(user.id, 1000, month);
  const logbookTotalPoints = logs.reduce((sum, log) => sum + log.total_points, 0);
  const logbookTotalItems = logs.reduce((sum, log) => sum + log.quantity, 0);
  const logbookCategoryTotals = categoryTotals(logs);
  const logbookProductTotals = productTotals(logs);
  const summaryText = [
    `${label}の記録`,
    `合計: ${logbookTotalItems}点 / ${logbookTotalPoints}pt`,
    ...logbookCategoryTotals.map((total) => `${total.category}: ${total.items}点 / ${total.points}pt`),
    '',
    ...logbookProductTotals.map((total) => `${total.name} ×${total.items} = ${total.points}pt`),
  ].join('\n');

  const grouped = new Map<string, typeof logs>();
  for (const log of logs) {
    grouped.set(log.sold_date, [...(grouped.get(log.sold_date) ?? []), log]);
  }

  return (
    <AppShell>
      <AppHeader
        user={user}
        totalPoints={logbookTotalPoints}
        totalItems={logbookTotalItems}
        activePage="logs"
        summaryLabel={isCurrentMonth ? '今月の記録' : `${label}の記録`}
        pointsScopeLabel="合計"
      />
      <HistoryTabs active="month" month={isCurrentMonth ? undefined : month} />
      <PageCard
        title={isCurrentMonth ? '今月の商品記録' : `${label}の商品記録`}
        description={`${label}の記録を日付ごとに表示しています。追加・修正はホームまたはカレンダーから行ってください。`}
        className="full-log-card"
        aria-label={`${label}の商品記録（日付別）`}
      >
        <nav className="month-switcher" aria-label="表示する月">
          <Link href={`/logs?month=${shiftMonth(month, -1)}`} prefetch={false}>‹ 前の月</Link>
          <strong>{label}</strong>
          {isCurrentMonth ? (
            <span className="month-switcher-disabled" aria-hidden="true">次の月 ›</span>
          ) : (
            <Link href={`/logs?month=${shiftMonth(month, 1)}`} prefetch={false}>次の月 ›</Link>
          )}
        </nav>
        {logs.length === 0 ? (
          <div className="sales-empty-state">
            <strong>{isCurrentMonth ? '今月の記録はまだありません' : `${label}の記録はありません`}</strong>
            <span>商品を記録すると、ここに日付ごとに表示されます。</span>
          </div>
        ) : (
          <div className="full-log-list">
            <CopyMonthSummaryButton text={summaryText} />
            <section className="category-total-panel" aria-label="月合計（カテゴリ別）">
              <div className="category-total-title">月合計（カテゴリ別）</div>
              <div className="category-total-grid">
                {logbookCategoryTotals.map((total) => (
                  <div className="category-total-chip" key={total.category}>
                    <strong>{total.category}</strong>
                    <span>{total.items}点 · {total.points}pt</span>
                  </div>
                ))}
              </div>
            </section>
            <details className="product-total-panel">
              <summary>商品別合計（{logbookProductTotals.length}商品）</summary>
              <ul>
                {logbookProductTotals.map((total) => (
                  <li key={total.name}>
                    <span>{total.name}</span>
                    <strong>×{total.items} · {total.points}pt</strong>
                  </li>
                ))}
              </ul>
            </details>
            {[...grouped.entries()].map(([date, dayLogs]) => {
              const dayItems = dayLogs.reduce((sum, log) => sum + log.quantity, 0);
              const dayPoints = dayLogs.reduce((sum, log) => sum + log.total_points, 0);
              const dayCategoryTotals = categoryTotals(dayLogs);
              return (
                <section className="full-log-day" key={date}>
                  <div className="full-log-day-header">
                    <h2>{dateLabel(date)}</h2>
                    <span>{dayItems}点 · {dayPoints}pt</span>
                  </div>
                  <div className="day-category-total" aria-label={`${dateLabel(date)} カテゴリ別`}>
                    <span>カテゴリ別</span>
                    {dayCategoryTotals.map((total) => (
                      <strong key={total.category}>{total.category}: {total.points}pt</strong>
                    ))}
                  </div>
                  <div className="full-log-rows">
                    {dayLogs.map((log) => (
                      <article className="full-log-row" key={log.id}>
                        <div>
                          <strong>{log.product_name}</strong>
                          <span>1点あたり{log.points_per_item}pt</span>
                        </div>
                        <span>×{log.quantity} = {log.total_points}pt</span>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </PageCard>
    </AppShell>
  );
}
