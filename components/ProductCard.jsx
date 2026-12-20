import Link from 'next/link';
import { categoryById, thumbFor } from '@/lib/products';
import { ArrowRight } from './Icons';

const strengthOf = (s) => (s && s !== 'As per label' && s !== '—' ? s.split(' (')[0] : '');
const cleanName = (s) => s.replace(/\s*\(.*?\)/g, '').replace(/\s+IP$/, '');

export function FormTag({ form }) {
  return <span className="tag bg-sea-soft text-sea">{form}</span>;
}

// Phone: compact row (thumb + text). sm and up: tall card.
export default function ProductCard({ product: p, priority = false }) {
  const cat = categoryById[p.category];
  return (
    <article className="group card relative flex min-w-0 gap-3 p-2.5 min-[380px]:gap-3.5 transition-[box-shadow,transform] duration-300 hover:shadow-[var(--shadow-lift)] sm:flex-col sm:p-2.5 sm:gap-0 sm:hover:-translate-y-0.5">
      <div className="relative w-[7rem] shrink-0 min-[380px]:w-[8.5rem] self-start overflow-hidden rounded-[1rem] bg-white shadow-[var(--shadow-clay-pressed)] sm:w-full sm:rounded-[1.15rem]">
        <img
          src={thumbFor(p)}
          alt={`${p.name} ${p.form} — ${p.generic}`}
          width="560"
          height="358"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="aspect-[25/16] w-full object-cover sm:transition-transform sm:duration-500 sm:group-hover:scale-[1.035]"
        />
        {p.paediatric && <span className="tag absolute left-2 top-2 hidden bg-coral text-white sm:inline-flex">Paediatric</span>}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-1 pr-1 sm:px-2.5 sm:pb-2.5 sm:pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <FormTag form={p.form} />
          {p.paediatric && <span className="tag bg-coral-soft text-coral sm:hidden">Paed</span>}
          <span className="hidden truncate text-xs text-ink-3 sm:inline">{cat.short}</span>
        </div>
        <h3 className="mt-1.5 text-[1.05rem] font-bold leading-tight tracking-[-0.015em] sm:mt-3 sm:font-display sm:text-[1.4rem] sm:tracking-[-0.025em]">
          <Link href={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
        </h3>

        <ul className="mt-2 space-y-1 text-[0.8125rem] text-ink-2 sm:mt-3 sm:space-y-1 sm:text-sm">
          {p.composition.slice(0, 3).map((c) => (
            <li key={c.ingredient} className="flex items-baseline justify-between gap-2 sm:border-b sm:border-dashed sm:border-line sm:pb-1 sm:last:border-0">
              <span className="line-clamp-2 min-w-0 leading-snug [overflow-wrap:anywhere]">{cleanName(c.ingredient)}</span>
              {strengthOf(c.strength) && <span className="shrink-0 font-mono text-[0.75rem] text-ink sm:text-[0.8rem]">{strengthOf(c.strength)}</span>}
            </li>
          ))}
          {p.composition.length > 3 && <li className="text-xs text-ink-3">+{p.composition.length - 3} more</li>}
        </ul>

        <p className="mt-auto hidden items-center justify-between gap-3 pt-4 text-sm text-ink-2 sm:flex">
          <span className="line-clamp-1">{p.indications.slice(0, 2).join(' · ')}</span>
          <ArrowRight className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
