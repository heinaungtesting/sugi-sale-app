import Link from 'next/link';

/** The two views behind the 履歴 tab: the day calendar and the month summary. */
export function HistoryTabs({ active, month }: { active: 'calendar' | 'month'; month?: string }) {
  const monthHref = month ? `/logs?month=${month}` : '/logs';
  return (
    <nav className="history-tabs" aria-label="履歴の表示">
      <Link href="/sales" aria-current={active === 'calendar' ? 'page' : undefined}>カレンダー</Link>
      <Link href={monthHref} aria-current={active === 'month' ? 'page' : undefined}>月のまとめ</Link>
    </nav>
  );
}
