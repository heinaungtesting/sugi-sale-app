'use client';

import { useState } from 'react';

/** Copies the month summary as plain text, ready to paste into a report or chat. */
export function CopyMonthSummaryButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    window.setTimeout(() => setState('idle'), 2500);
  }

  return (
    <div className="copy-month-summary">
      <button type="button" onClick={() => void copy()}>
        {state === 'copied' ? 'コピーしました' : 'まとめをコピー'}
      </button>
      {state === 'failed' && <span role="alert">コピーできませんでした。長押しで選択してコピーしてください。</span>}
    </div>
  );
}
