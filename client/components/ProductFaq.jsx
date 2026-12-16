import Link from 'next/link';
import { productFaq } from '@/lib/seo';
import { PlusIcon } from './Icons';

// Visible FAQ for a product page. Built from the same data as the FAQPage
// JSON-LD (lib/seo.js), so the markup always matches what users can read.
export default function ProductFaq({ product }) {
  const faq = productFaq(product);
  return (
    <section className="wrap mt-14 md:mt-20" aria-labelledby="faq">
      <p className="kicker">Questions &amp; answers</p>
      <h2 id="faq" className="display mt-2 text-[2.2rem] md:text-5xl">{product.name}: FAQ</h2>
      <div className="clay-list mt-6">
        {faq.map(({ q, a }, i) => (
          <details key={q} open={i < 3} className="group px-4 md:px-6">
            <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 py-4 font-semibold md:py-5 leading-snug [&::-webkit-details-marker]:hidden">
              <h3 className="text-[1rem] md:text-[1.0625rem]">{q}</h3>
              <span aria-hidden="true" className="-mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand shadow-[var(--shadow-clay-sm)] transition-transform duration-200 group-open:rotate-45"><PlusIcon /></span>
            </summary>
            <p className="-mt-1.5 pb-4 leading-relaxed text-ink-2 md:pb-5">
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
