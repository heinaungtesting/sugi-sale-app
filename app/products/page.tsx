import { redirect } from 'next/navigation';
import { AppHeader } from '@/components/AppHeader';
import { AppShell } from '@/components/AppShell';
import { PageCard } from '@/components/PageCard';
import { ProductGalleryClient } from '@/components/ProductGalleryClient';
import { currentUser } from '@/lib/auth';
import { listGalleryProducts } from '@/lib/product-gallery';

export const dynamic = 'force-dynamic';

export default async function ProductGalleryPage() {
  const user = await currentUser();
  if (!user) redirect('/login');
  const products = listGalleryProducts();

  return (
    <AppShell>
      <AppHeader user={user} totalPoints={0} totalItems={0} activePage="products" showMetrics={false} />
      <PageCard
        title="商品ギャラリー"
        description={`${products.length}商品。写真をタップすると商品の詳細を表示します。`}
        className="product-gallery-card"
        aria-label="商品ギャラリー"
      >
        <ProductGalleryClient products={products} />
      </PageCard>
    </AppShell>
  );
}
