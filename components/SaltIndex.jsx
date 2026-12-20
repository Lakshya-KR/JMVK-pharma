'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ingredientIndex, productBySlug } from '@/lib/products';
import { SearchIcon } from './Icons';

export default function SaltIndex() {
  const [q, setQ] = useState('');
  const groups = useMemo(() => {
    const t = q.trim().toLowerCase();
    const g = {};
    for (const i of ingredientIndex) {
      if (t && !i.name.toLowerCase().includes(t)) continue;
      const k = /[a-z]/i.test(i.name[0]) ? i.name[0].toUpperCase() : '#';
      (g[k] ||= []).push(i);
    }
    return Object.entries(g).sort(([a], [b]) => a.localeCompare(b));
  }, [q]);

  return (
    <>
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-30 -mx-[1.125rem] mt-6 bg-paper/90 px-[1.125rem] py-3 backdrop-blur-xl md:top-[4.5rem] md:mx-0 md:px-0">
        <label className="relative block md:max-w-md">
          <span className="sr-only">Filter molecules</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter molecules…" className="field !rounded-full pl-12" />
        </label>
        <nav aria-label="Alphabet" className="no-scrollbar -mx-[1.125rem] mt-1 flex gap-2 overflow-x-auto px-[1.125rem] pb-3.5 pt-3 md:mx-0 md:px-1">
          {groups.map(([k]) => (
            <a key={k} href={`#letter-${k}`} className="grid h-11 min-w-11 shrink-0 place-items-center rounded-[0.9rem] bg-surface font-display text-[0.95rem] font-bold text-ink-2 shadow-[var(--shadow-clay-sm)] hover:text-brand active:shadow-[var(--shadow-clay-pressed)]">{k}</a>
          ))}
        </nav>
      </div>

      <div className="mt-4 space-y-8 md:mt-6 md:space-y-10">
        {groups.map(([k, items]) => (
          <section key={k} id={`letter-${k}`} className="scroll-mt-56">
            <h2 className="display px-1 text-[2rem] text-brand">{k}</h2>
            <ul className="clay-list mt-3 md:mt-4 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:rounded-none md:bg-transparent md:shadow-none lg:grid-cols-3">
              {items.map((i) => (
                <li key={i.slug} className="px-4 py-3 md:rounded-[1.4rem] md:!border-t-0 md:bg-surface md:p-5 md:shadow-[var(--shadow-clay-sm)]">
                  <Link href={`/compositions/${i.slug}`} className="flex min-h-11 items-center justify-between gap-3 font-semibold hover:text-brand md:min-h-0">
                    {i.name}<span className="grid h-6 min-w-6 place-items-center rounded-full bg-brand-soft px-1.5 font-mono text-[0.7rem] text-brand-deep">{i.products.length}</span>
                  </Link>
                  <p className="text-sm leading-relaxed text-ink-2">
                    {i.products.map((s, n) => (
                      <span key={s}>{n > 0 && ' · '}<Link href={`/products/${s}`} className="inline-block py-1.5 hover:text-brand hover:underline">{productBySlug[s].name}</Link></span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && <p className="py-10 text-center text-ink-2">No molecules match “{q}”.</p>}
      </div>
    </>
  );
}
