import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { ChevronLeft, ChevronRight, DownloadIcon } from '../components/Icons';
import { PRODUCTS, categoryById, compositionText, imageFor } from '../data/products';

const PAGES = [...PRODUCTS].sort((a, b) => a.page - b.page);

function Presenter({ start, onClose }) {
  const [i, setI] = useState(start);
  const prev = useCallback(() => setI((v) => (v - 1 + PAGES.length) % PAGES.length), []);
  const next = useCallback(() => setI((v) => (v + 1) % PAGES.length), []);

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

  // touch swipe
  const [x0, setX0] = useState(null);
  const p = PAGES[i];
  return (
    <div role="dialog" aria-modal="true" aria-label="Brochure presentation" className="fixed inset-0 z-50 flex flex-col bg-[#071521] text-white"
      onTouchStart={(e) => setX0(e.touches[0].clientX)}
      onTouchEnd={(e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) (dx > 0 ? prev() : next()); setX0(null); }}>
      <div className="flex items-center justify-between px-5 py-3 text-sm">
        <span className="font-semibold">{p.name} <span className="text-white/50">· {i + 1} / {PAGES.length}</span></span>
        <button onClick={onClose} className="rounded-full bg-white/10 px-4 py-1.5 font-semibold hover:bg-white/20">Close (Esc)</button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-2 pb-4 sm:px-16">
        <img key={p.slug} src={imageFor(p)} alt={`${p.name} — ${p.generic}`} className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
        <button onClick={prev} aria-label="Previous page" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:left-4"><ChevronLeft /></button>
        <button onClick={next} aria-label="Next page" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 hover:bg-white/25 sm:right-4"><ChevronRight /></button>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 pb-4">
        {PAGES.map((x, n) => (
          <button key={x.slug} onClick={() => setI(n)} aria-label={`Go to ${x.name}`}
            className={`shrink-0 overflow-hidden rounded-md border-2 ${n === i ? 'border-brand-400' : 'border-transparent opacity-60 hover:opacity-100'}`}>
            <img src={`/brochure/thumb/page-${String(x.page).padStart(2, '0')}.webp`} alt="" loading="lazy" className="h-12 w-auto" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Brochure() {
  const [present, setPresent] = useState(null);

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Brochure', '/brochure']]} />
      <header className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Visual aid · 2026 edition</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Product brochure</h1>
          <p className="mt-4 text-lg text-ink-soft">All {PAGES.length} product detail pages. Open presentation mode for detailing — swipe or use the arrow keys.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setPresent(0)} className="btn btn-primary">▶ Presentation mode</button>
          <a href="/jmvk-pharma-product-brochure-2026.pdf" download className="btn btn-ghost"><DownloadIcon /> Download PDF</a>
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Brochure contents" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
            <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Contents</p>
            <ol className="mt-3 space-y-0.5 text-sm">
              {PAGES.map((p) => (
                <li key={p.slug}><a href={`#page-${p.page}`} className="flex gap-2 rounded-lg px-2 py-1 text-ink-soft hover:bg-white hover:text-ink">
                  <span className="w-5 shrink-0 text-right tabular-nums text-ink-soft/60">{p.page}</span>{p.name}
                </a></li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="space-y-10">
          {PAGES.map((p, n) => (
            <figure key={p.slug} id={`page-${p.page}`} className="print-page scroll-mt-28">
              <button onClick={() => setPresent(n)} className="block w-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl" aria-label={`Present ${p.name}`}>
                <img src={imageFor(p)} alt={`${p.name} ${p.form}: ${compositionText(p)} — ${p.indications.join(', ')}`} width="1182" height="756" loading={n < 2 ? 'eager' : 'lazy'} decoding="async" className="w-full" />
              </button>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span><span className="tabular-nums text-ink-soft">{String(p.page).padStart(2, '0')}</span> · <Link to={`/products/${p.slug}`} className="font-semibold text-ink hover:text-brand-700">{p.name}</Link> <span className="text-ink-soft">— {categoryById[p.category].name}</span></span>
                <Link to={`/products/${p.slug}`} className="font-semibold text-brand-700 hover:underline">Composition & details →</Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {present !== null && <Presenter start={present} onClose={() => setPresent(null)} />}
    </div>
  );
}
