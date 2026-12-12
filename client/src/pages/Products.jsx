import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Breadcrumbs from '../components/Breadcrumbs';
import { SearchIcon } from '../components/Icons';
import { CATEGORIES, DOSAGE_FORMS, PRODUCTS, categoryById, searchProducts } from '../data/products';
import NotFound from './NotFound';

export default function Products() {
  const { therapy } = useParams();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const form = params.get('form') || '';
  const paed = params.get('paediatric') === '1';
  const category = therapy ? categoryById[therapy] : null;

  const results = useMemo(() => {
    let list = PRODUCTS;
    if (category) list = list.filter((p) => p.category === category.id);
    if (form) list = list.filter((p) => p.form === form);
    if (paed) list = list.filter((p) => p.paediatric);
    return searchProducts(q, list);
  }, [q, form, paed, category]);

  if (therapy && !category) return <NotFound />;

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const forms = DOSAGE_FORMS.filter((f) => PRODUCTS.some((p) => p.form === f && (!category || p.category === category.id)));

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Products', '/products'], ...(category ? [[category.name, `/therapy/${category.id}`]] : [])]} />

      <header className="mt-6 max-w-3xl">
        <p className="eyebrow">{category ? 'Therapy area' : 'Product catalogue'}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {category ? category.name : 'All products'}
        </h1>
        <p className="mt-4 text-lg text-ink-soft">
          {category
            ? category.blurb
            : `Search ${PRODUCTS.length} brands by brand name, salt / molecule or indication. Every product lists its complete composition and strength.`}
        </p>
      </header>

      {/* Therapy tabs */}
      <nav aria-label="Therapy areas" className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        <Link to={{ pathname: '/products', search: params.toString() }} className={`chip shrink-0 ${!category ? '!border-ink !bg-ink !text-white' : 'hover:border-brand-400'}`}>All</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={{ pathname: `/therapy/${c.id}`, search: params.toString() }}
            className={`chip shrink-0 ${category?.id === c.id ? '!border-ink !bg-ink !text-white' : 'hover:border-brand-400'}`}>
            <span aria-hidden="true">{c.icon}</span>{c.short}
          </Link>
        ))}
      </nav>

      {/* Filters */}
      <div className="card mt-6 flex flex-col gap-3 p-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search products</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            type="search"
            value={q}
            onChange={(e) => update('q', e.target.value)}
            placeholder="Brand, salt (e.g. Montelukast) or indication (e.g. typhoid)"
            className="input !border-transparent !bg-mist pl-12"
          />
        </label>
        <label className="flex items-center gap-2">
          <span className="sr-only">Dosage form</span>
          <select value={form} onChange={(e) => update('form', e.target.value)} className="input !w-auto !bg-mist !border-transparent pr-8">
            <option value="">All dosage forms</option>
            {forms.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-mist">
          <input type="checkbox" checked={paed} onChange={(e) => update('paediatric', e.target.checked ? '1' : '')} className="h-4 w-4 accent-[var(--color-brand-600)]" />
          Paediatric only
        </label>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        Showing <strong className="text-ink">{results.length}</strong> of {category ? PRODUCTS.filter((p) => p.category === category.id).length : PRODUCTS.length} products
        {q && <> for “<strong className="text-ink">{q}</strong>”</>}
      </p>

      {results.length ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => <ProductCard key={p.slug} product={p} eager={i < 3} />)}
        </div>
      ) : (
        <div className="card mt-6 p-12 text-center">
          <p className="font-display text-2xl font-semibold">No matching products</p>
          <p className="mt-2 text-ink-soft">Try a different salt name, or browse the <Link to="/compositions" className="font-semibold text-brand-700 underline">composition index</Link>.</p>
          <button onClick={() => setParams({}, { replace: true })} className="btn btn-ghost mt-6">Clear filters</button>
        </div>
      )}

      {/* Crawlable compact list for SEO + quick scanning */}
      <section className="mt-20">
        <h2 className="font-display text-2xl font-semibold">Quick reference — brand & composition</h2>
        <div className="card mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-mist text-xs uppercase tracking-wider text-ink-soft">
              <tr><th className="px-5 py-3">Brand</th><th className="px-5 py-3">Form</th><th className="px-5 py-3">Composition</th><th className="px-5 py-3">Indications</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {(category ? PRODUCTS.filter((p) => p.category === category.id) : PRODUCTS).map((p) => (
                <tr key={p.slug} className="align-top hover:bg-mist/50">
                  <td className="px-5 py-3 font-semibold"><Link to={`/products/${p.slug}`} className="text-brand-700 hover:underline">{p.name}</Link></td>
                  <td className="px-5 py-3 text-ink-soft">{p.form}</td>
                  <td className="px-5 py-3">{p.composition.map((c) => `${c.ingredient}${c.strength && c.strength !== 'As per label' && c.strength !== '—' ? ` ${c.strength}` : ''}`).join(' + ')}</td>
                  <td className="px-5 py-3 text-ink-soft">{p.indications.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
