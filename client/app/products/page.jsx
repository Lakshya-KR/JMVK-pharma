import { Suspense } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import Catalogue, { ProductGrid, TherapyTabs } from '@/components/Catalogue';
import QuickReference from '@/components/QuickReference';
import JsonLd from '@/components/JsonLd';
import { PRODUCTS } from '@/lib/products';
import { breadcrumbLd, graph, itemListLd, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: `All Products — ${PRODUCTS.length} Brands with Composition`,
  description: 'Complete Biovintis Pharma product list with composition, strength, dosage form and indications. Filter by therapy area or dosage form, or search by salt name.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd([['Home', '/'], ['Products', '/products']]), itemListLd('Biovintis Pharma product catalogue', PRODUCTS))} />
      <Breadcrumbs items={[['Home', '/'], ['Products', '/products']]} />
      <header className="mt-5 max-w-3xl md:mt-8">
        <p className="kicker">Catalogue</p>
        <h1 className="display mt-2 text-[2.38rem] md:text-6xl">All products</h1>
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">
          {PRODUCTS.length} brands — search by brand, salt or indication. Every product lists its full composition and strength.
        </p>
      </header>
      <div className="mt-6 md:mt-8">
        <Suspense fallback={<nav className="h-10" />}><TherapyTabs /></Suspense>
      </div>
      <div className="mt-2 md:mt-6">
        <Suspense fallback={<div className="mt-16"><ProductGrid products={PRODUCTS} /></div>}>
          <Catalogue />
        </Suspense>
      </div>
      <QuickReference products={PRODUCTS} />
    </div>
  );
}
