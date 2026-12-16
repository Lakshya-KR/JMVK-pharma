import { ratingSummary } from '@/lib/seo';

// Renders only when genuine reviews exist in lib/products.js (`reviews: []`).
// With no reviews it renders nothing, and no rating markup is emitted.
export default function ProductReviews({ product }) {
  const rating = ratingSummary(product);
  if (!rating) return null;
  return (
    <section className="wrap mt-14 md:mt-20" aria-labelledby="reviews">
      <p className="kicker">Reviews</p>
      <h2 id="reviews" className="display mt-2 text-[2.2rem] md:text-5xl">{product.name} reviews</h2>
      <p className="mt-2 text-ink-2">
        Rated <strong className="text-ink">{rating.value} out of 5</strong> from {rating.count} review{rating.count > 1 ? 's' : ''}.
      </p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5">
        {rating.list.map((r) => (
          <li key={`${r.author}-${r.date || ''}`} className="card p-5">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-ink-3">{r.rating} / 5{r.date ? ` · ${r.date}` : ''}</p>
            {r.body && <p className="mt-2 leading-relaxed text-ink-2">{r.body}</p>}
            <p className="mt-3 text-sm font-semibold">{r.author}{r.role ? <span className="font-normal text-ink-3">, {r.role}</span> : null}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
