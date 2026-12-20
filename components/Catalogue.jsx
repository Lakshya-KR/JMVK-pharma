'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import ProductCard from './ProductCard';
import { CloseIcon, FilterIcon, SearchIcon } from './Icons';
import { CATEGORIES, DOSAGE_FORMS, PRODUCTS, searchProducts } from '@/lib/products';
import CategoryIcon from './CategoryIcon';

export function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {products.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 3} />)}
    </div>
  );
}

export function TherapyTabs({ current }) {
  const params = useSearchParams();
  const qs = params?.toString() ? `?${params.toString()}` : '';
  return (
    <nav aria-label="Therapy areas" className="no-scrollbar -mx-[1.125rem] -my-3 flex gap-2.5 overflow-x-auto px-[1.125rem] py-3 sm:mx-0 sm:flex-wrap sm:px-0">
      <Link href={`/products${qs}`} aria-current={!current ? 'page' : undefined} className="chip shrink-0">All</Link>
      {CATEGORIES.map((c) => (
        <Link key={c.id} href={`/therapy/${c.id}${qs}`} aria-current={current === c.id ? 'page' : undefined} className="chip shrink-0">
          <CategoryIcon id={c.id} size="sm" className="-ml-2 !h-6 !w-6" />{c.short}
        </Link>
      ))}
    </nav>
  );
}

export default function Catalogue({ category = null }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [sheet, setSheet] = useState(false);

  const q = params.get('q') || '';
  const form = params.get('form') || '';
  const paed = params.get('paediatric') === '1';

  const base = useMemo(() => (category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS), [category]);
  const forms = useMemo(() => DOSAGE_FORMS.filter((f) => base.some((p) => p.form === f)), [base]);
  const results = useMemo(() => {
    let list = base;
    if (form) list = list.filter((p) => p.form === form);
    if (paed) list = list.filter((p) => p.paediatric);
    return searchProducts(q, list);
  }, [base, q, form, paed]);

  const update = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const s = next.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  };
  const activeFilters = (form ? 1 : 0) + (paed ? 1 : 0);

  const FilterBody = (
    <>
      <fieldset>
        <legend className="label">Dosage form</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!form} onClick={() => update('form', '')} className="chip">All forms</button>
          {forms.map((f) => (
            <button type="button" key={f} aria-pressed={form === f} onClick={() => update('form', form === f ? '' : f)} className="chip">{f}</button>
          ))}
        </div>
      </fieldset>
      <label className="clay-inset mt-6 flex min-h-14 cursor-pointer items-center justify-between gap-3 px-4 md:max-w-sm">
        <span className="font-medium">Paediatric products only</span>
        <input type="checkbox" checked={paed} onChange={(e) => update('paediatric', e.target.checked ? '1' : '')} className="h-6 w-6 shrink-0 accent-[var(--color-brand)]" />
      </label>
    </>
  );

  return (
    <div>
      {/* Search + filter bar: sticky under the header on phones */}
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 -mx-[1.125rem] bg-paper/90 px-[1.125rem] py-3 backdrop-blur-xl md:static md:mx-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>
            <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
            <input
              type="search"
              value={q}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Brand, salt or indication"
              enterKeyHint="search"
              className="field !rounded-full pl-12"
            />
          </label>
          <button onClick={() => setSheet(true)} className="btn-ink relative grid h-[3.25rem] w-[3.25rem] shrink-0 place-items-center rounded-full text-white active:scale-95 md:hidden" aria-label="Filters">
            <FilterIcon />
            {activeFilters > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-coral font-mono text-[0.65rem]">{activeFilters}</span>}
          </button>
        </div>
      </div>

      <div className="mt-6 hidden md:block">{FilterBody}</div>

      <div className="mt-3 flex items-center justify-between gap-3 md:mt-8">
        <p className="text-sm text-ink-2" aria-live="polite">
          <span className="font-mono text-ink">{results.length}</span> of {base.length} products
          {q && <> for “<strong className="text-ink">{q}</strong>”</>}
        </p>
        {(q || activeFilters > 0) && (
          <button onClick={() => router.replace(pathname, { scroll: false })} className="-my-2 -mr-2 min-h-11 rounded-full px-3 text-sm font-semibold text-brand">Clear all</button>
        )}
      </div>

      <div className="mt-4">
        {results.length ? <ProductGrid products={results} /> : (
          <div className="card p-10 text-center">
            <p className="display text-3xl">No matches</p>
            <p className="mt-2 text-ink-2">Try another salt name, or browse the <Link href="/compositions" className="font-semibold text-brand underline">salt index</Link>.</p>
          </div>
        )}
      </div>

      {/* Bottom sheet (phones) */}
      {sheet && (
        <div className="fixed inset-0 z-[70] animate-fade-in bg-ink/40 md:hidden" onClick={() => setSheet(false)}>
          <div role="dialog" aria-modal="true" aria-label="Filters" onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 animate-sheet-up rounded-t-[1.75rem] bg-paper px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3">
            <div className="mx-auto h-1.5 w-10 rounded-full bg-line-2" />
            <div className="mt-3 flex items-center justify-between">
              <h2 className="display text-3xl">Filters</h2>
              <button onClick={() => setSheet(false)} className="grid h-11 w-11 place-items-center rounded-full bg-surface text-ink-2 shadow-[var(--shadow-clay-sm)] active:shadow-[var(--shadow-clay-pressed)]" aria-label="Close filters"><CloseIcon /></button>
            </div>
            <div className="mt-4">{FilterBody}</div>
            <button onClick={() => setSheet(false)} className="btn btn-brand mt-6 w-full">Show {results.length} products</button>
          </div>
        </div>
      )}
    </div>
  );
}
