// Product photo gallery. The photos and this manifest are built by
// scripts/product-space/build-images.py from the photo folder; the ids are the
// Product Space export ids, the same item_key the customer-info rows use.
import gallery from '@/data/product-space/gallery.json';

export type GalleryImage = { width: number; height: number };

export type GalleryProduct = {
  id: string;
  order: number;
  nameJa: string;
  nameEn: string;
  category: string;
  /** Package size from the photo index; '' when it was not given. */
  size: string;
  thumb: GalleryImage;
  full: GalleryImage;
};

const PRODUCTS: readonly GalleryProduct[] = [...(gallery as GalleryProduct[])].sort((a, b) => a.order - b.order);

export const GALLERY_ID_PATTERN = /^[a-z0-9-]{1,64}$/;

export const GALLERY_CATEGORY_LABELS: Record<string, string> = {
  medicine: '医薬品',
  supplement: 'サプリ',
  skincare: 'スキンケア',
  sunscreen: '日焼け止め',
  hair: 'ヘアケア',
  lipcare: 'リップ',
  oralcare: 'オーラルケア',
};

export function categoryLabel(category: string): string {
  return GALLERY_CATEGORY_LABELS[category] ?? 'その他';
}

export function listGalleryProducts(): readonly GalleryProduct[] {
  return PRODUCTS;
}

export function getGalleryProduct(id: string): GalleryProduct | undefined {
  if (!GALLERY_ID_PATTERN.test(id)) return undefined;
  return PRODUCTS.find((product) => product.id === id);
}

export function thumbSrc(id: string): string {
  return `/product-images/thumb/${id}.webp`;
}

export function fullSrc(id: string): string {
  return `/product-images/full/${id}.webp`;
}

const MEDICINE_ITEM_IDS: ReadonlySet<string> = new Set(PRODUCTS.filter((product) => product.category === 'medicine').map((product) => product.id));

/** True when the catalogue item is an OTC medicine (its card text is for admins only). */
export function isMedicineGalleryItem(id: string): boolean {
  return MEDICINE_ITEM_IDS.has(id);
}
