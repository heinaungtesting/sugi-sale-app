'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { categoryLabel, thumbSrc, type GalleryProduct } from '@/lib/product-gallery';

const ALL = 'all';

// Compare names the way staff type them: full/half width folded, case ignored,
// and katakana read as hiragana so either kana finds the product.
function searchKey(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/\s+/g, '');
}

/** Photo grid of every gallery product; each tile opens its detail page. */
export function ProductGalleryClient({ products }: { products: readonly GalleryProduct[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState('');
  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], [products]);
  const keys = useMemo(() => new Map(products.map((product) => [product.id, searchKey(`${product.nameJa} ${product.nameEn} ${product.size}`)])), [products]);
  const needle = searchKey(query);
  const shown = products.filter((product) => (category === ALL || product.category === category) && (!needle || keys.get(product.id)?.includes(needle)));

  return (
    <>
      <div className="product-gallery-search">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="商品名で探す（日本語・English）"
          aria-label="商品名で探す"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
        />
      </div>
      <div className="product-gallery-filter" role="group" aria-label="カテゴリで絞り込み">
        <button type="button" aria-pressed={category === ALL} className={category === ALL ? 'active' : ''} onClick={() => setCategory(ALL)}>
          すべて
        </button>
        {categories.map((code) => (
          <button key={code} type="button" aria-pressed={category === code} className={category === code ? 'active' : ''} onClick={() => setCategory(code)}>
            {categoryLabel(code)}
          </button>
        ))}
      </div>
      <ul className="product-gallery-grid">
        {shown.map((product, index) => (
          <li key={product.id}>
            <Link className="product-gallery-tile" href={`/products/${product.id}`} prefetch={false}>
              <span className="product-gallery-photo">
                <img
                  src={thumbSrc(product.id)}
                  alt={product.nameJa}
                  width={product.thumb.width}
                  height={product.thumb.height}
                  loading={index < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </span>
              <strong lang="ja">{product.nameJa}</strong>
              {product.size && <small>{product.size}</small>}
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="product-gallery-empty">該当する商品がありません。</p>}
    </>
  );
}
