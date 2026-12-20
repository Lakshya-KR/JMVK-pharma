import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Catalogue, { ProductGrid, TherapyTabs } from '@/components/Catalogue';
import QuickReference from '@/components/QuickReference';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import { CATEGORIES, PRODUCTS, categoryById, ingredientIndex } from '@/lib/products';
import { breadcrumbLd, clip, graph, itemListLd, pageMeta } from '@/lib/site';
import CategoryIcon from '@/components/CategoryIcon';

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ id: c.id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const c = categoryById[id];
  if (!c) return {};
  const list = PRODUCTS.filter((p) => p.category === c.id);
  return pageMeta({
    title: `${c.name} Products — Brands & Compositions`,
    description: clip(`${c.name} range from Biovintis Pharma: ${list.map((p) => p.name).join(', ')}. ${c.blurb}`),
    path: `/therapy/${c.id}`,
  });
}

export default async function TherapyPage({ params }) {
  const { id } = await params;
  const c = categoryById[id];
  if (!c) notFound();
  const list = PRODUCTS.filter((p) => p.category === c.id);
  const crumbs = [['Home', '/'], ['Products', '/products'], [c.name, `/therapy/${c.id}`]];

  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd(crumbs), itemListLd(c.name, list))} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-5 max-w-3xl md:mt-8">
        <div className="flex items-center gap-3"><CategoryIcon id={c.id} size="lg" /><p className="kicker">Therapy area · {list.length} products</p></div>
        <h1 className="display mt-4 text-[2.13rem] md:text-6xl">{c.name}</h1>
        <p className="mt-3 text-ink-2 md:mt-5 md:text-lg">{c.blurb}</p>
      </header>
      <div className="mt-6 md:mt-8">
        <Suspense fallback={<nav className="h-10" />}><TherapyTabs current={c.id} /></Suspense>
      </div>
      <div className="mt-2 md:mt-6">
        <Suspense fallback={<div className="mt-16"><ProductGrid products={list} /></div>}>
          <Catalogue category={c.id} />
        </Suspense>
      </div>
      <QuickReference products={list} title={`${c.short} — brand & composition`} />

      {/* Internal links: molecules used in this therapy area */}
      <section className="mt-10" aria-labelledby="molecules">
        <h2 id="molecules" className="kicker">Molecules in {c.name}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ingredientIndex.filter((i) => i.products.some((s) => list.some((p) => p.slug === s))).map((i) => (
            <li key={i.slug}><Link href={`/compositions/${i.slug}`} className="chip">{i.name}</Link></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
