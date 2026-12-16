'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { categoryById, compositionText, imageFor, thumbFor } from '@/lib/products';
import { Play } from 'lucide-react';
import { ChevronLeft, ChevronRight, CloseIcon, DownloadIcon } from './Icons';

function Presenter({ pages, start, onClose }) {
  const [i, setI] = useState(start);
  const x0 = useRef(null);
  const strip = useRef(null);
  const prev = useCallback(() => setI((v) => (v - 1 + pages.length) % pages.length), [pages.length]);
  const next = useCallback(() => setI((v) => (v + 1) % pages.length), [pages.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [prev, next, onClose]);

  useEffect(() => {
    strip.current?.children[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [i]);

  const p = pages[i];
  return (
    <div role="dialog" aria-modal="true" aria-label="Brochure presentation"
      className="fixed inset-0 z-[80] flex animate-fade-in flex-col bg-[#08130f] pt-[env(safe-area-inset-top)] text-white"
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (x0.current === null) return;
        const dx = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(dx) > 40) (dx > 0 ? prev() : next());
        x0.current = null;
      }}>
      <div className="flex items-center gap-3 px-4 py-3">
        <p className="min-w-0 flex-1 truncate text-sm font-semibold">{p.name}<span className="ml-2 font-mono text-xs text-white/50">{i + 1}/{pages.length}</span></p>
        <Link href={`/products/${p.slug}`} onClick={onClose} className="btn btn-sm bg-white/10 text-white hover:bg-white/20">Details</Link>
        <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close"><CloseIcon /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <img key={p.slug} src={imageFor(p)} alt={`${p.name} — ${p.generic}`} className="max-h-full max-w-full animate-fade-in rounded-lg object-contain" />
        <button onClick={prev} aria-label="Previous page" className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:block"><ChevronLeft /></button>
        <button onClick={next} aria-label="Next page" className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:block"><ChevronRight /></button>
      </div>
      <p className="py-2 text-center font-bold text-[0.65rem] uppercase tracking-[0.06em] text-white/40 sm:hidden">Swipe to turn pages · rotate for full screen</p>
      <div ref={strip} className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {pages.map((x, n) => (
          <button key={x.slug} onClick={() => setI(n)} aria-label={`Go to ${x.name}`}
            className={`shrink-0 overflow-hidden rounded-md ring-2 transition ${n === i ? 'ring-brand-bright' : 'opacity-50 ring-transparent hover:opacity-100'}`}>
            <img src={thumbFor(x)} alt="" loading="lazy" className="h-11 w-auto" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function BrochureViewer({ pages }) {
  const [present, setPresent] = useState(null);

  return (
    <>
      <div className="mt-6 flex flex-col gap-2 min-[420px]:flex-row md:mt-8">
        <button onClick={() => setPresent(0)} className="btn btn-brand"><Play size={16} strokeWidth={2.4} fill="currentColor" aria-hidden="true" /> Present full-screen</button>
        <a href="/jmvk-pharma-product-brochure-2026.pdf" download className="btn btn-line"><DownloadIcon /> Download PDF · 4.7 MB</a>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[15rem_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Brochure contents" className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pr-2">
            <p className="kicker">Contents</p>
            <ol className="mt-3 space-y-0.5 text-sm">
              {pages.map((p) => (
                <li key={p.slug}>
                  <a href={`#page-${p.page}`} className="flex gap-2.5 rounded-lg px-2 py-1.5 text-ink-2 hover:bg-surface hover:text-ink">
                    <span className="w-5 shrink-0 text-right font-mono text-xs leading-5 text-ink-3">{p.page}</span>{p.name}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <ol className="space-y-8 md:space-y-12">
          {pages.map((p, n) => (
            <li key={p.slug} id={`page-${p.page}`} className="scroll-mt-20">
              <figure>
                <button onClick={() => setPresent(n)} className="-mx-[1.125rem] block w-[calc(100%+2.25rem)] overflow-hidden bg-surface sm:mx-0 sm:w-full sm:rounded-[1.25rem] sm:ring-1 sm:ring-line" aria-label={`Present ${p.name}`}>
                  <img src={imageFor(p)} alt={`${p.name} ${p.form}: ${compositionText(p)} — ${p.indications.join(', ')}`} width="1182" height="756" loading={n < 2 ? 'eager' : 'lazy'} decoding="async" className="w-full" />
                </button>
                <figcaption className="mt-3 flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="font-mono text-xs text-ink-3">{String(p.page).padStart(2, '0')}</span>{' '}
                    <Link href={`/products/${p.slug}`} className="font-semibold hover:text-brand">{p.name}</Link>
                    <span className="block text-sm text-ink-2">{categoryById[p.category].name}</span>
                  </span>
                  <Link href={`/products/${p.slug}`} className="btn btn-line btn-sm shrink-0">Details</Link>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>

      {present !== null && <Presenter pages={pages} start={present} onClose={() => setPresent(null)} />}
    </>
  );
}
