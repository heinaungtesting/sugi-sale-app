'use client';

import { useEffect, useState } from 'react';
import {
  CARD_COPY,
  CARD_SECTION_ORDER,
  CUSTOMER_LANGUAGES,
  GUIDE_SECTION_ORDER,
  MEDICINE_RESTRICTED_COPY,
  badgeText,
  type CustomerInfoCard,
  type CustomerLanguage,
} from '@/domain/customer-info/customer-info';
import { CustomerInfoSection } from '@/components/CustomerInfoCard';
import { readCardLanguage, saveCardLanguage } from '@/lib/customer-info-cache';

type Props = {
  cards: Partial<Record<CustomerLanguage, CustomerInfoCard>>;
  /** A medicine viewed by staff without medicine access: the server sent no text. */
  restricted?: boolean;
  /** A medicine viewed by an admin: label the text as admin-only. */
  adminOnly?: boolean;
};

/** The product's customer-info sections with the same language toggle as the ⓘ card. */
export function ProductDetailClient({ cards, restricted = false, adminOnly = false }: Props) {
  const languages = CUSTOMER_LANGUAGES.filter((code) => cards[code]);
  const [language, setLanguage] = useState<CustomerLanguage>('ja');

  useEffect(() => {
    setLanguage(readCardLanguage());
  }, []);

  if (restricted) {
    return (
      <div className="product-detail-empty medicine-restricted" role="note">
        <strong lang="ja">{MEDICINE_RESTRICTED_COPY.ja}</strong>
        <span lang="en">{MEDICINE_RESTRICTED_COPY.en}</span>
      </div>
    );
  }

  if (languages.length === 0) {
    return (
      <div className="product-detail-empty">
        <strong lang="ja">商品説明は準備中です</strong>
        <span>Product details are not available yet.</span>
      </div>
    );
  }

  const active = cards[language] ? language : languages[0];
  const card = cards[active]!;
  const copy = CARD_COPY[active];

  function choose(next: CustomerLanguage) {
    setLanguage(next);
    saveCardLanguage(next);
  }

  return (
    <section className="product-detail-info" lang={active} aria-label="商品説明">
      <div className="customer-info-toggle product-detail-toggle" role="group" aria-label="Language">
        {languages.map((code) => (
          <button
            key={code}
            type="button"
            className={code === active ? 'active' : ''}
            aria-pressed={code === active}
            onClick={() => choose(code)}
            lang={code}
          >
            {CARD_COPY[code].toggle}
          </button>
        ))}
      </div>
      <div className="customer-info-body">
        {adminOnly && <p className="medicine-admin-only" lang="ja">管理者のみ表示 (医薬品)</p>}
        <header>
          <h3 className="product-detail-display-name">{card.fields.display_name}</h3>
          <p className="customer-info-badge">{badgeText(card)}</p>
        </header>
        {(card.layout === 'guide' ? GUIDE_SECTION_ORDER : CARD_SECTION_ORDER).map((field) => (
          <CustomerInfoSection key={field} field={field} card={card} />
        ))}
        {card.product_type === 'supplement' && <p className="customer-info-note">{copy.supplementNote}</p>}
        <footer className="customer-info-disclaimer">{copy.disclaimer}</footer>
      </div>
    </section>
  );
}
