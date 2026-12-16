import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ProductCard from '@/components/ProductCard';
import { ingredientIndex, ingredientKey, productBySlug } from '@/lib/products';
import { breadcrumbLd, clip, graph, itemListLd, pageMeta } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => ingredientIndex.map((i) => ({ slug: i.slug }));
const find = (slug) => ingredientIndex.find((i) => i.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ing = find(slug);
  if (!ing) return {};
  const names = ing.products.map((s) => productBySlug[s].name);
  return pageMeta({
    title: clip(`${ing.name} Brands — ${names.join(', ')}`, 60),
    description: clip(`JMVK Pharma brands containing ${ing.name}: ${names.join(', ')}. Full composition, strength, dosage form and indications.`),
    path: `/compositions/${ing.slug}`,
  });
}

const clean = (s) => s.replace(/\s*\(.*?\)/g, '').replace(/\s+IP$/, '');

export default async function MoleculePage({ params }) {
  const { slug } = await params;
  const ing = find(slug);
  if (!ing) notFound();
  const products = ing.products.map((s) => productBySlug[s]);
  const crumbs = [['Home', '/'], ['Salt index', '/compositions'], [ing.name, `/compositions/${ing.slug}`]];

  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd(crumbs), itemListLd(`Brands containing ${ing.name}`, products))} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-5 max-w-3xl md:mt-8">
        <p className="kicker">Molecule · {products.length} brand{products.length > 1 ? 's' : ''}</p>
        <h1 className="display mt-2 text-[2.21rem] md:text-6xl">{ing.name}</h1>
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">JMVK Pharma brands containing {ing.name}: {products.map((p) => p.name).join(', ')}.</p>
      </header>

      <ul className="mt-7 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line">
        {products.map((p) => {
          const own = p.composition.find((c) => ingredientKey(c.ingredient) === ing.name);
          const others = p.composition.filter((c) => c !== own).map((c) => clean(c.ingredient));
          return (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="grid gap-1 px-4 py-4 hover:bg-paper md:grid-cols-[1fr_8rem_10rem_2fr] md:items-baseline md:gap-6 md:px-6">
                <span className="font-semibold text-brand">{p.name}</span>
                <span className="font-bold text-xs uppercase text-ink-3">{p.form}</span>
                <span className="font-mono text-sm">{own && own.strength !== 'As per label' ? own.strength : '—'}</span>
                <span className="text-sm text-ink-2">{others.length ? `with ${others.join(' + ')}` : 'Single ingredient'}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
