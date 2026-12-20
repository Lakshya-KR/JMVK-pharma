import { Star } from 'lucide-react';
import { ratingSummary } from '@/lib/seo';

// Renders only when approved reviews exist (stored in the database, moderated in /admin/reviews).
// With no reviews it renders nothing, and no rating markup is emitted.

function Stars({ value, size = 18 }) {
  return (
    <span className="flex text-[#e9a228]" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} strokeWidth={1.8} fill={i <= Math.round(value) ? 'currentColor' : 'none'} className={i <= Math.round(value) ? '' : 'text-line-2'} />
      ))}
    </span>
  );
}

const fmt = (d) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(d));

export default function ProductReviews({ product }) {
  const rating = ratingSummary(product);
  if (!rating) return null;
  return (
    <section className="wrap mt-14 md:mt-20" aria-labelledby="reviews">
      <p className="kicker">Doctor reviews</p>
      <h2 id="reviews" className="display mt-2 text-[2.2rem] md:text-5xl">{product.name} reviews</h2>
      <div className="card mt-5 inline-flex items-center gap-4 px-5 py-4">
        <span className="display text-5xl">{rating.value}</span>
        <span>
          <Stars value={rating.value} size={20} />
          <span className="mt-1 block text-sm text-ink-2">
            Rated <strong className="text-ink">{rating.value} out of 5</strong> from {rating.count} review{rating.count > 1 ? 's' : ''}
          </span>
        </span>
      </div>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5">
        {rating.list.map((r) => (
          <li key={`${r.author}-${r.date || ''}`} className="card p-5 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2"><Stars value={r.rating} /><span className="sr-only">{r.rating} out of 5</span></span>
              {r.date && <time dateTime={r.date} className="text-xs text-ink-3">{fmt(r.date)}</time>}
            </div>
            {r.body && <p className="mt-3 leading-relaxed text-ink-2">{r.body}</p>}
            <p className="mt-4 text-sm font-semibold">{r.author}{r.role ? <span className="font-normal text-ink-3">, {r.role}</span> : null}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
