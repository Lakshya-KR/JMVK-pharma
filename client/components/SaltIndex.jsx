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
        <nav aria-label="Alphabet" className="no-scrollbar -mx-2 mt-1 flex gap-2 overflow-x-auto px-2 py-3">
          {groups.map(([k]) => (
            <a key={k} href={`#letter-${k}`} className="grid h-9 min-w-9 shrink-0 place-items-center rounded-lg bg-surface font-mono text-sm ring-1 ring-line hover:ring-ink-3">{k}</a>
          ))}
        </nav>
      </div>

      <div className="mt-6 space-y-10">
        {groups.map(([k, items]) => (
          <section key={k} id={`letter-${k}`} className="scroll-mt-44">
            <h2 className="display border-b border-line pb-2 text-4xl text-brand">{k}</h2>
            <ul className="mt-2 divide-y divide-line md:mt-4 md:grid md:grid-cols-2 md:gap-3 md:divide-y-0 lg:grid-cols-3">
              {items.map((i) => (
                <li key={i.slug} className="py-3 md:card md:p-4">
                  <Link href={`/compositions/${i.slug}`} className="flex min-h-11 items-center justify-between gap-3 font-semibold hover:text-brand md:min-h-0">
                    {i.name}<span className="font-mono text-xs text-ink-3">{i.products.length}</span>
                  </Link>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">
                    {i.products.map((s, n) => (
                      <span key={s}>{n > 0 && ' · '}<Link href={`/products/${s}`} className="inline-block py-1 hover:text-brand hover:underline">{productBySlug[s].name}</Link></span>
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
