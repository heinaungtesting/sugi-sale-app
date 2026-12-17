import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DETAIL_GUIDE_SECTION_ORDER, GUIDE_SECTION_ORDER, customerSummary } from '@/domain/customer-info/customer-info';

const source = (path: string) => readFileSync(path, 'utf8');

describe('product detail page is a customer display', () => {
  it('has no sale logging and no staff-only label', () => {
    const page = source('app/products/[id]/page.tsx');
    const client = source('components/ProductDetailClient.tsx');
    expect(page).not.toContain('ProductLogButtons');
    expect(page).not.toContain('adminOnly');
    expect(client).not.toContain('管理者のみ');
    expect(client).not.toContain('adminOnly');
  });

  it('keeps the medicine access check and the language toggle', () => {
    const page = source('app/products/[id]/page.tsx');
    const client = source('components/ProductDetailClient.tsx');
    expect(page).toContain('cardAccessFor(user)');
    expect(page).toContain('restricted ? {} : info?.cards');
    expect(client).toContain('MEDICINE_RESTRICTED_COPY.ja');
    expect(client).toContain('product-detail-toggle');
    expect(client).toContain('customer-info-disclaimer');
  });

  it('puts the product name above the photo', () => {
    const page = source('app/products/[id]/page.tsx');
    expect(page.indexOf('product-detail-heading')).toBeGreaterThan(0);
    expect(page.indexOf('product-detail-heading')).toBeLessThan(page.indexOf('product-detail-photo'));
    expect(source('app/globals.css')).not.toContain('max-height: 70vh');
  });

  it('shows the say text as a summary at the top, not as a staff script at the bottom', () => {
    expect(DETAIL_GUIDE_SECTION_ORDER).not.toContain('say');
    expect(DETAIL_GUIDE_SECTION_ORDER).toEqual(GUIDE_SECTION_ORDER.filter((field) => field !== 'say'));
    const client = source('components/ProductDetailClient.tsx');
    expect(client).toContain('customerSummary(card.fields.say)');
    const sections = client.indexOf('DETAIL_GUIDE_SECTION_ORDER : CARD_SECTION_ORDER');
    expect(sections).toBeGreaterThan(0);
    expect(client.indexOf('product-detail-summary')).toBeLessThan(sections);
  });
});

describe('customerSummary', () => {
  it('drops one pair of quote marks around the whole text', () => {
    expect(customerSummary('“This is a medicine for the stomach.”')).toBe('This is a medicine for the stomach.');
    expect(customerSummary('「こちらはおなかの調子を整えるお薬です。」')).toBe('こちらはおなかの調子を整えるお薬です。');
    expect(customerSummary('"Plain quotes."')).toBe('Plain quotes.');
  });

  it('leaves text without wrapping quotes alone', () => {
    expect(customerSummary('Take 3 tablets.')).toBe('Take 3 tablets.');
    expect(customerSummary('“Starts quoted but does not end so')).toBe('“Starts quoted but does not end so');
    expect(customerSummary(undefined)).toBe('');
    expect(customerSummary('  ')).toBe('');
  });
});
