import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { ingredientIndex, ingredientKey, productBySlug } from '../data/products';
import NotFound from './NotFound';

export function CompositionDetail() {
  const { slug } = useParams();
  const ing = ingredientIndex.find((i) => i.slug === slug);
  if (!ing) return <NotFound />;
  const products = ing.products.map((s) => productBySlug[s]);
  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Composition index', '/compositions'], [ing.name, `/compositions/${ing.slug}`]]} />
      <header className="mt-6 max-w-3xl">
        <p className="eyebrow">Molecule</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{ing.name}</h1>
        <p className="mt-4 text-lg text-ink-soft">
          {products.length} JMVK Pharma brand{products.length > 1 ? 's' : ''} containing {ing.name}:{' '}
          {products.map((p) => p.name).join(', ')}.
        </p>
      </header>
      <div className="card mt-8 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-ink-soft">
            <tr><th className="px-5 py-3">Brand</th><th className="px-5 py-3">Form</th><th className="px-5 py-3">{ing.name} strength</th><th className="px-5 py-3">Combined with</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => {
              const own = p.composition.find((c) => ingredientKey(c.ingredient) === ing.name);
              const others = p.composition.filter((c) => c !== own).map((c) => c.ingredient.replace(/\s*\(.*?\)/g, '').replace(/\s+IP$/, ''));
              return (
                <tr key={p.slug}>
                  <td className="px-5 py-3 font-semibold"><Link to={`/products/${p.slug}`} className="text-brand-700 hover:underline">{p.name}</Link></td>
                  <td className="px-5 py-3">{p.form}</td>
                  <td className="px-5 py-3 font-semibold">{own && own.strength !== 'As per label' ? own.strength : '—'}</td>
                  <td className="px-5 py-3 text-ink-soft">{others.length ? others.join(' + ') : 'Single ingredient'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}

export default function Compositions() {
  const [q, setQ] = useState('');
  const list = useMemo(() => ingredientIndex.filter((i) => i.name.toLowerCase().includes(q.trim().toLowerCase())), [q]);
  const groups = useMemo(() => {
    const g = {};
    for (const i of list) {
      const k = /[a-z]/i.test(i.name[0]) ? i.name[0].toUpperCase() : '#';
      (g[k] ||= []).push(i);
    }
    return Object.entries(g).sort(([a], [b]) => a.localeCompare(b));
  }, [list]);

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Composition index', '/compositions']]} />
      <header className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Search by salt</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Composition index A–Z</h1>
          <p className="mt-4 text-lg text-ink-soft">Every molecule in our portfolio, with the brands that contain it. {ingredientIndex.length} ingredients indexed.</p>
        </div>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter molecules…" className="input md:max-w-xs" aria-label="Filter molecules" />
      </header>

      <nav aria-label="Alphabet" className="mt-8 flex flex-wrap gap-1.5">
        {groups.map(([k]) => <a key={k} href={`#letter-${k}`} className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white text-sm font-bold hover:border-brand-400 hover:text-brand-700">{k}</a>)}
      </nav>

      <div className="mt-10 space-y-10">
        {groups.map(([k, items]) => (
          <section key={k} id={`letter-${k}`} className="scroll-mt-28">
            <h2 className="border-b border-line pb-2 font-display text-3xl font-semibold text-brand-600">{k}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((i) => (
                <li key={i.slug} className="card p-4">
                  <Link to={`/compositions/${i.slug}`} className="font-semibold text-ink hover:text-brand-700">{i.name}</Link>
                  <p className="mt-1.5 text-sm text-ink-soft">
                    {i.products.map((s, n) => (
                      <span key={s}>{n > 0 && ' · '}<Link to={`/products/${s}`} className="hover:text-brand-700 hover:underline">{productBySlug[s].name}</Link></span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
