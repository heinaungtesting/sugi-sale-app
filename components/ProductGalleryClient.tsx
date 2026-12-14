'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { categoryLabel, thumbSrc, type GalleryProduct } from '@/lib/product-gallery';

const ALL = 'all';

/** Photo grid of every gallery product; each tile opens its detail page. */
export function ProductGalleryClient({ products }: { products: readonly GalleryProduct[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const categories = useMemo(() => [...new Set(products.map((product) => product.category))], [products]);
  const shown = category === ALL ? products : products.filter((product) => product.category === category);

  return (
    <>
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
    </>
  );
}
