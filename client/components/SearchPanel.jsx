'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CATEGORIES, ingredientIndex, searchProducts, thumbFor } from '@/lib/products';
import { ArrowRight, CloseIcon, SearchIcon } from './Icons';

const SUGGEST = ['Levosalbutamol', 'Cefpodoxime', 'Montelukast', 'Vitamin D3', 'Typhoid', 'Iron'];

// Full-screen on phones, floating palette on desktop. Results update as you type.
export default function SearchPanel({ open, onClose, inputRef }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const input = inputRef;
  const router = useRouter();

  const results = useMemo(() => (q.trim() ? searchProducts(q).slice(0, 8) : []), [q]);
  const molecules = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t.length > 1 ? ingredientIndex.filter((i) => i.name.toLowerCase().includes(t)).slice(0, 4) : [];
  }, [q]);

  useEffect(() => {
    if (!open) return undefined;
    setActive(0);
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [open, input]);

  const go = (href) => { onClose(); setQ(''); router.push(href); };
  const onKey = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (results[active]) go(`/products/${results[active].slug}`);
      else if (q.trim()) go(`/products?q=${encodeURIComponent(q.trim())}`);
    }
  };

  return (
    // Always mounted (invisible when closed) so the input can be focused inside
    // the tap handler — iOS only opens the keyboard for focus during a gesture.
    <div
      className={`fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm transition-opacity duration-150 md:grid md:place-items-start md:pt-[12vh] ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      onClick={onClose}
      aria-hidden={!open}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
        onClick={(e) => e.stopPropagation()}
        className="flex h-dvh w-full flex-col bg-paper md:mx-auto md:h-auto md:max-h-[72vh] md:max-w-2xl md:overflow-hidden md:rounded-3xl md:shadow-[var(--shadow-lift)]"
      >
        <div className="flex items-center gap-2 border-b border-line bg-surface px-3 pt-[env(safe-area-inset-top)]">
          <SearchIcon className="ml-2 shrink-0 text-ink-3" />
          <input
            ref={input}
            tabIndex={open ? 0 : -1}
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={onKey}
            placeholder="Brand, salt or indication"
            className="h-16 min-w-0 flex-1 bg-transparent px-1 outline-none placeholder:text-ink-3"
            aria-label="Search brand, salt or indication"
            enterKeyHint="search"
            autoComplete="off"
          />
          <button onClick={onClose} tabIndex={open ? 0 : -1} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-mist" aria-label="Close search">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-3 pb-8" inert={!open}>
          {!q.trim() && (
            <div className="p-2">
              <p className="kicker">Popular searches</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGEST.map((s) => <button key={s} onClick={() => setQ(s)} className="chip">{s}</button>)}
              </div>
              <p className="kicker mt-8">Therapy areas</p>
              <ul className="mt-2 divide-y divide-line">
                {CATEGORIES.map((c) => (
                  <li key={c.id}>
                    <Link href={`/therapy/${c.id}`} onClick={onClose} className="flex min-h-12 items-center justify-between gap-3 py-2 text-[0.95rem] font-medium">
                      {c.name}<ArrowRight className="text-ink-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {q.trim() && results.length === 0 && molecules.length === 0 && (
            <p className="p-6 text-center text-ink-2">No products match “{q}”. Try a salt name like “Ofloxacin”.</p>
          )}

          {results.length > 0 && (
            <ul role="listbox" aria-label="Products">
              {results.map((p, i) => (
                <li key={p.slug} role="option" aria-selected={i === active}>
                  <Link
                    href={`/products/${p.slug}`}
                    onClick={() => { onClose(); setQ(''); }}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-3 rounded-2xl p-2 ${i === active ? 'bg-surface shadow-[inset_0_0_0_1px_var(--color-line)]' : ''}`}
                  >
                    <img src={thumbFor(p)} alt="" width="96" height="61" className="h-[3.4rem] w-[5.3rem] shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline gap-2">
                        <span className="truncate font-semibold">{p.name}</span>
                        <span className="tag shrink-0 bg-sea-soft text-sea">{p.form}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-ink-2">{p.generic}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {molecules.length > 0 && (
            <div className="mt-4 px-2">
              <p className="kicker">Molecules</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {molecules.map((m) => (
                  <Link key={m.slug} href={`/compositions/${m.slug}`} onClick={onClose} className="chip">{m.name} · {m.products.length}</Link>
                ))}
              </div>
            </div>
          )}

          {q.trim() && (
            <button onClick={() => go(`/products?q=${encodeURIComponent(q.trim())}`)} className="btn btn-line mt-6 w-full">
              See all results for “{q.trim()}” <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
