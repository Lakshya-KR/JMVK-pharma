import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ProductCard from '@/components/ProductCard';
import { categoryById, ingredientIndex, ingredientKey, productBySlug } from '@/lib/products';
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
    description: clip(`Biovintis Pharma brands containing ${ing.name}: ${names.join(', ')}. Full composition, strength, dosage form and indications.`),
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
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">Biovintis Pharma brands containing {ing.name}: {products.map((p) => p.name).join(', ')}.</p>
      </header>

      <ul className="clay-list mt-7">
        {products.map((p) => {
          const own = p.composition.find((c) => ingredientKey(c.ingredient) === ing.name);
          const others = p.composition.filter((c) => c !== own).map((c) => clean(c.ingredient));
          return (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1.5 px-4 py-4 hover:bg-paper md:grid-cols-[1fr_8rem_10rem_2fr] md:gap-6 md:px-6">
                <span className="font-semibold text-brand-deep">{p.name}</span>
                <span className="col-start-2 row-start-1 text-right font-mono text-sm md:col-start-3 md:text-left">{own && own.strength !== 'As per label' ? own.strength : '—'}</span>
                <span className="md:col-start-2 md:row-start-1"><span className="tag bg-sea-soft text-sea">{p.form}</span></span>
                <span className="col-span-2 text-sm leading-snug text-ink-2 md:col-span-1 md:col-start-4 md:row-start-1">{others.length ? `with ${others.join(' + ')}` : 'Single ingredient'}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>

      {/* Internal links: therapy areas these brands belong to */}
      <p className="mt-10 text-sm leading-relaxed text-ink-2">
        Therapy areas:{' '}
        {[...new Set(products.map((p) => p.category))].map((id, n) => (
          <span key={id}>{n > 0 && ', '}<Link href={`/therapy/${id}`} className="font-semibold text-brand underline decoration-brand/30 underline-offset-2">{categoryById[id].name}</Link></span>
        ))}
        {' · '}<Link href="/compositions" className="font-semibold text-brand underline decoration-brand/30 underline-offset-2">Full salt index</Link>
      </p>
    </div>
  );
}
