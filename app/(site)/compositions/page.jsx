import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import SaltIndex from '@/components/SaltIndex';
import { ingredientIndex } from '@/lib/products';
import { breadcrumbLd, graph, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Composition (Salt) Index A–Z',
  description: `Find Biovintis Pharma brands by molecule: ${ingredientIndex.slice(0, 12).map((i) => i.name).join(', ')} and ${ingredientIndex.length - 12} more ingredients.`,
  path: '/compositions',
});

export default function CompositionsPage() {
  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd([['Home', '/'], ['Salt index', '/compositions']]))} />
      <Breadcrumbs items={[['Home', '/'], ['Salt index', '/compositions']]} />
      <header className="mt-5 max-w-2xl md:mt-8">
        <p className="kicker">Search by salt</p>
        <h1 className="display mt-2 text-[2.38rem] md:text-6xl">Salt index A–Z</h1>
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">Every molecule in our portfolio and the brands that contain it — {ingredientIndex.length} ingredients indexed.</p>
      </header>
      <SaltIndex />
    </div>
  );
}
