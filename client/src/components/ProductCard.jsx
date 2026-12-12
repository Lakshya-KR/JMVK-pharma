import { Link } from 'react-router-dom';
import { categoryById, thumbFor } from '../data/products';
import { ArrowRight } from './Icons';

export const FormBadge = ({ form }) => (
  <span className="inline-flex items-center rounded-full bg-sea-500/10 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-sea-600">{form}</span>
);

export default function ProductCard({ product: p, eager = false }) {
  return (
    <article className="group card relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_48px_-24px_rgb(11_34_54/.35)]">
      <div className="relative aspect-[25/16] overflow-hidden bg-mist">
        <img
          src={thumbFor(p)}
          alt={`${p.name} ${p.form} — ${p.generic}`}
          width="560"
          height="358"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <FormBadge form={p.form} />
          {p.paediatric && <span className="inline-flex items-center rounded-full bg-amber-accent/15 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[#b45f0e]">Paediatric</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-brand-600">{categoryById[p.category].name}</p>
        <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">
          <Link to={`/products/${p.slug}`} className="after:absolute after:inset-0">{p.name}</Link>
        </h3>
        <ul className="mt-3 space-y-1 text-sm text-ink-soft">
          {p.composition.slice(0, 3).map((c) => (
            <li key={c.ingredient} className="flex justify-between gap-3 border-b border-dashed border-line pb-1 last:border-0">
              <span className="truncate">{c.ingredient.replace(/\s*\(.*?\)/g, '')}</span>
              {c.strength !== 'As per label' && c.strength !== '—' && <span className="shrink-0 font-semibold text-ink">{c.strength.split(' (')[0]}</span>}
            </li>
          ))}
          {p.composition.length > 3 && <li className="text-xs text-ink-soft/80">+ {p.composition.length - 3} more ingredients</li>}
        </ul>
        <p className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="line-clamp-1 text-ink-soft">{p.indications.slice(0, 2).join(' · ')}</span>
          <ArrowRight className="shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
