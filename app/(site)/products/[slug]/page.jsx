import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductCard, { FormTag } from '@/components/ProductCard';
import JsonLd from '@/components/JsonLd';
import { FeedbackForm, ZoomImage } from '@/components/ProductClient';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from '@/components/Icons';
import { COMPANY, PRODUCTS, categoryById, imageFor, ingredientIndex, productBySlug } from '@/lib/products';
import { graph, pageMeta } from '@/lib/site';
import CategoryIcon from '@/components/CategoryIcon';
import ProductFaq from '@/components/ProductFaq';
import ProductReviews from '@/components/ProductReviews';
import { IMAGE_SIZE, productDescription, productLd, productSummary, productTitle } from '@/lib/seo';
import { approvedReviews } from '@/lib/reviews';

export const dynamicParams = false;
export const revalidate = 86400;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = productBySlug[slug];
  if (!p) return {};
  // e.g. "Vinticlav-625 Tablet: Uses, Composition & Dosage"; description leads with the composition.
  const title = productTitle(p);
  return { ...pageMeta({
    title,
    description: productDescription(p),
    path: `/products/${p.slug}`,
    image: imageFor(p),
    imageAlt: `${p.name} ${p.form}: ${p.generic}`,
    imageSize: IMAGE_SIZE,
    type: 'article',
  }), title: { absolute: title } };
}

const showStrength = (s) => s && s !== '—';

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const base = productBySlug[slug];
  if (!base) notFound();
  // Approved doctor reviews from the database. Pages are rebuilt when an admin
  // approves or removes a review (see app/admin/reviews), and daily as a fallback.
  const p = { ...base, reviews: await approvedReviews(slug) };

  const cat = categoryById[p.category];
  const crumbs = [['Home', '/'], ['Products', '/products'], [cat.name, `/therapy/${cat.id}`], [p.name, `/products/${p.slug}`]];
  const molecules = ingredientIndex.filter((i) => i.products.includes(p.slug));
  const sharesMolecule = (x) => molecules.some((i) => i.products.includes(x.slug));
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || sharesMolecule(x)))
    .sort((a, b) => Number(sharesMolecule(b)) - Number(sharesMolecule(a)))
    .slice(0, 3);
  const enquiry = encodeURIComponent(`Hello Biovintis Pharma, I would like details / samples of ${p.name} (${p.generic}).`);
  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${enquiry}`;
  const tel = `tel:${COMPANY.phones[0].replace(/\s/g, '')}`;
  const facts = [['Form', p.form], ['Pack', p.pack], ['Dosage', p.dosage], ['Usage', p.usage], ['Flavour', p.flavour], ['Marketed by', p.marketedBy]].filter(([, v]) => v);

  return (
    <div>
      <JsonLd data={graph(...productLd(p, crumbs))} />
      <div className="wrap pt-4 md:pt-10"><Breadcrumbs items={crumbs} /></div>

      <article className="wrap mt-4 grid gap-8 md:mt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Image: full-bleed on phones */}
        <div className="-mx-[1.125rem] sm:mx-0 lg:sticky lg:top-28 lg:self-start">
          <ZoomImage src={imageFor(p)} alt={`${p.name} ${p.form} — ${p.generic}`} />
          <p className="mt-2.5 px-[1.125rem] text-center font-bold text-[0.68rem] uppercase tracking-[0.06em] text-ink-3 sm:px-0">
            Brochure page {String(p.page).padStart(2, '0')} · tap to zoom · <Link href={`/brochure#page-${p.page}`} className="-my-3 inline-block py-3 text-brand">open brochure</Link>
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <FormTag form={p.form} />
            {p.paediatric && <span className="tag bg-coral-soft text-coral">Paediatric</span>}
            {p.flavour && <span className="tag bg-sun-soft text-sun">{p.flavour}</span>}
          </div>
          <h1 className="display mt-3 text-[2.62rem] md:text-6xl">{p.name}</h1>
          <p className="mt-2 text-[1.0625rem] leading-snug text-ink-2 md:text-lg">{p.generic}</p>
          {/* Factual one-line answer to "What is {name}?" for search snippets */}
          <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-ink-2">{productSummary(p)}</p>
          <Link href={`/therapy/${cat.id}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"><CategoryIcon id={cat.id} size="sm" /> {cat.name}</Link>

          {/* Composition */}
          <section className="clay-list mt-7" aria-labelledby="composition">
            <div className="flex items-baseline justify-between gap-3 bg-brand-soft/70 px-4 py-3.5 text-brand-deep md:px-5">
              <h2 id="composition" className="font-display text-[1.05rem] font-bold tracking-[-0.01em]">Composition of {p.name}</h2>
              <span className="text-right font-bold text-[0.65rem] uppercase tracking-[0.06em] text-brand">{p.per}</span>
            </div>
            <dl className="hairlines">
              {p.composition.map((c) => (
                <div key={c.ingredient} className="flex items-baseline justify-between gap-4 px-4 py-3.5 md:px-5">
                  <dt className="text-[0.95rem] leading-snug">{c.ingredient}</dt>
                  <dd className="shrink-0 text-right font-mono text-[0.9rem] font-medium">{showStrength(c.strength) ? c.strength : ''}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Indications */}
          <section className="mt-8" aria-labelledby="indications">
            <h2 id="indications" className="kicker">Uses of {p.name}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.indications.map((i) => (
                <li key={i}><Link href={`/products?q=${encodeURIComponent(i.split(' (')[0])}`} className="chip">{i}</Link></li>
              ))}
            </ul>
          </section>

          {p.highlights.length > 0 && (
            <section className="mt-8" aria-labelledby="highlights">
              <h2 id="highlights" className="kicker">Key highlights</h2>
              <ul className="mt-3 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-ink-2">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><CheckIcon width="14" height="14" /></span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-3 [&>*:last-child:nth-child(odd)]:col-span-2">
            {facts.map(([k, v]) => (
              <div key={k} className="card !rounded-[1.25rem] p-4 shadow-[var(--shadow-clay-sm)]">
                <dt className="font-bold text-[0.62rem] uppercase tracking-[0.06em] text-ink-3">{k}</dt>
                <dd className="mt-1 text-[0.95rem] font-semibold leading-snug">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 hidden flex-wrap gap-3 md:flex">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-brand"><WhatsAppIcon /> Enquire on WhatsApp</a>
            <a href={tel} className="btn btn-line"><PhoneIcon /> {COMPANY.phones[0]}</a>
            <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-line">Request samples</Link>
          </div>

          {molecules.length > 0 && (
            <p className="mt-8 text-sm leading-relaxed text-ink-2">
              Other brands by molecule:{' '}
              {molecules.map((m, n) => (
                <span key={m.slug}>{n > 0 && ', '}<Link href={`/compositions/${m.slug}`} className="font-semibold text-brand underline decoration-brand/30 underline-offset-2">{m.name}</Link></span>
              ))}
            </p>
          )}

          <p className="clay-inset mt-8 p-4 text-xs leading-relaxed text-ink-2">
            For the use of a registered medical practitioner, hospital or laboratory only. Information is as printed on the product
            brochure; refer to the package insert for full prescribing information, contraindications and warnings.
          </p>
        </div>
      </article>

      <ProductFaq product={p} />
      <ProductReviews product={p} />

      <section className="wrap mt-14 md:mt-20" aria-labelledby="feedback">
        <div className="card grid gap-6 p-5 md:grid-cols-[1fr_1.6fr] md:gap-10 md:p-10">
          <div>
            <p className="kicker">Doctors’ feedback</p>
            <h2 id="feedback" className="display mt-2 text-[1.8rem] md:text-4xl">Rate {p.name}</h2>
            <p className="mt-2 text-ink-2">Prescribed {p.name}? Share your rating and experience directly with our medical team.</p>
          </div>
          <FeedbackForm product={p} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="wrap mt-14 md:mt-20">
          <h2 className="display text-[1.8rem] md:text-4xl">Related products</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}

      {/* Sticky actions (phones), sits above the tab bar */}
      <div className="action-bar no-print pointer-events-none fixed inset-x-0 bottom-[calc(4.7rem+env(safe-area-inset-bottom))] z-30 px-3 pb-2 md:hidden">
        <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-[1fr_auto_auto] gap-1.5 rounded-[1.6rem] bg-surface/85 p-1.5 shadow-[var(--shadow-clay)] backdrop-blur-xl">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-brand"><WhatsAppIcon /> Enquire</a>
          <a href={tel} className="btn btn-line w-12 !px-0" aria-label={`Call ${COMPANY.phones[0]}`}><PhoneIcon /></a>
          <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-ink">Samples</Link>
        </div>
      </div>
    </div>
  );
}
