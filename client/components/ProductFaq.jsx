import Link from 'next/link';
import { productFaq } from '@/lib/seo';

// Visible FAQ for a product page. Built from the same data as the FAQPage
// JSON-LD (lib/seo.js), so the markup always matches what users can read.
export default function ProductFaq({ product }) {
  const faq = productFaq(product);
  return (
    <section className="wrap mt-14 md:mt-20" aria-labelledby="faq">
      <p className="kicker">Questions &amp; answers</p>
      <h2 id="faq" className="display mt-2 text-[2.2rem] md:text-5xl">{product.name}: FAQ</h2>
      <div className="mt-6 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line">
        {faq.map(({ q, a }, i) => (
          <details key={q} open={i < 3} className="group px-4 py-4 md:px-6 md:py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              <h3 className="text-[1rem] md:text-[1.0625rem]">{q}</h3>
              <span aria-hidden="true" className="mt-0.5 shrink-0 font-mono text-ink-3 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 leading-relaxed text-ink-2">
              {a.map((seg, j) => (typeof seg === 'string'
                ? seg
                : <Link key={j} href={seg.href} className="font-semibold text-brand underline decoration-brand/30 underline-offset-2">{seg.text}</Link>))}
            </p>
          </details>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-ink-3">
        This information is taken from the approved product brochure and is not a substitute for medical advice.
        Consult a registered medical practitioner before starting, stopping or changing any medicine, and read the package insert for
        contraindications, warnings and side effects.
      </p>
    </section>
  );
}
