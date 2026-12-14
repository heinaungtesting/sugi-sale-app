import { getGalleryProduct } from '@/lib/product-gallery';
import { listPhotoItemKeysByProduct } from '@/repositories/customer-info-repository';

/**
 * Product id → gallery photo id for the logging screens. A photo is optional
 * decoration, so any database error just means no photos.
 */
export async function loadProductPhotoIds(): Promise<Record<number, string>> {
  try {
    const rows = await listPhotoItemKeysByProduct();
    const map: Record<number, string> = {};
    for (const row of rows) {
      if (getGalleryProduct(row.item_key)) map[row.product_id] = row.item_key;
    }
    return map;
  } catch {
    return {};
  }
}
