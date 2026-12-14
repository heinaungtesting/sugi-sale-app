import { afterEach, describe, expect, it, vi } from 'vitest';
import { readCardLanguage } from '@/lib/customer-info-cache';

function withStored(value: string | null) {
  vi.stubGlobal('window', { localStorage: { getItem: () => value, setItem: () => undefined } });
}

describe('remembered card language', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('returns any of the six card languages', () => {
    for (const language of ['en', 'zh-Hans', 'zh-Hant', 'ko', 'th', 'ja']) {
      withStored(language);
      expect(readCardLanguage()).toBe(language);
    }
  });

  it('falls back to English for unknown or missing values', () => {
    withStored('fr');
    expect(readCardLanguage()).toBe('en');
    withStored(null);
    expect(readCardLanguage()).toBe('en');
  });
});
