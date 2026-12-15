import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { AppShell } from '@/components/AppShell';
import { PageCard } from '@/components/PageCard';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { ProductLogButtons } from '@/components/ProductLogButtons';
import { currentUser } from '@/lib/auth';
import { cardAccessFor } from '@/domain/customer-info/customer-info';
import { categoryLabel, fullSrc, getGalleryProduct, isMedicineGalleryItem } from '@/lib/product-gallery';
import { getItemCards } from '@/repositories/customer-info-repository';

export const dynamic = 'force-dynamic';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await currentUser();
  if (!user) redirect('/login');
  const { id } = await params;
  const product = getGalleryProduct(id);
  if (!product) notFound();
  // Only published, reviewed text is shown; without it the page shows the photo alone.
  // A medicine's text (dose, limits) is served to admins only; other staff see a note.
  const access = cardAccessFor(user);
  const info = await getItemCards(product.id, access);
  const medicine = isMedicineGalleryItem(product.id) || Boolean(info?.restricted);
  const restricted = medicine && !access.medicineDetail;

  return (
    <AppShell>
      <AppHeader user={user} totalPoints={0} totalItems={0} activePage="products" showMetrics={false} />
      <PageCard className="product-detail-card" aria-label={product.nameJa}>
        <Link className="product-detail-back" href="/products">‹ 商品一覧へ戻る</Link>
        <figure className="product-detail-photo">
          <img
            src={fullSrc(product.id)}
            alt={product.nameJa}
            width={product.full.width}
            height={product.full.height}
            decoding="async"
          />
        </figure>
        <header className="product-detail-heading">
          <span className="product-detail-category">{categoryLabel(product.category)}</span>
          <h2 lang="ja">{product.nameJa}</h2>
          {product.nameEn && <p lang="en">{product.nameEn}</p>}
          {product.size && <p className="product-detail-size">内容量: {product.size}</p>}
        </header>
        {info?.product_id ? <ProductLogButtons userId={user.id} productId={info.product_id} /> : null}
        <ProductDetailClient cards={restricted ? {} : info?.cards ?? {}} restricted={restricted} adminOnly={medicine && access.medicineDetail} />
      </PageCard>
    </AppShell>
  );
}
