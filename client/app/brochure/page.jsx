import Breadcrumbs from '@/components/Breadcrumbs';
import BrochureViewer from '@/components/BrochureViewer';
import JsonLd from '@/components/JsonLd';
import { PRODUCTS, imageFor } from '@/lib/products';
import { breadcrumbLd, graph, pageMeta } from '@/lib/site';

const PAGES = [...PRODUCTS].sort((a, b) => a.page - b.page);

export const metadata = pageMeta({
  title: 'Product Brochure 2026 — Visual Aid for Doctors',
  description: `Digital product brochure with all ${PRODUCTS.length} JMVK Pharma & Biovintis Pharma brands — composition, indications and pack details, page by page. Download the PDF.`,
  path: '/brochure',
  image: imageFor(PRODUCTS[0]),
});

export default function BrochurePage() {
  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd([['Home', '/'], ['Brochure', '/brochure']]))} />
      <Breadcrumbs items={[['Home', '/'], ['Brochure', '/brochure']]} />
      <header className="mt-5 max-w-2xl md:mt-8">
        <p className="kicker">Visual aid · 2026 edition</p>
        <h1 className="display mt-2 text-[2.38rem] md:text-6xl">Product brochure</h1>
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">All {PAGES.length} product detail pages. Tap any page to present it full-screen — swipe to turn.</p>
      </header>
      <BrochureViewer pages={PAGES} />
    </div>
  );
}
