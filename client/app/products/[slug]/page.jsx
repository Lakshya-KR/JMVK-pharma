import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductCard, { FormTag } from '@/components/ProductCard';
import JsonLd from '@/components/JsonLd';
import { FeedbackForm, ZoomImage } from '@/components/ProductClient';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from '@/components/Icons';
import { COMPANY, PRODUCTS, categoryById, imageFor, ingredientIndex, ingredientKey, productBySlug } from '@/lib/products';
import { breadcrumbLd, clip, drugLd, graph, pageMeta } from '@/lib/site';
import CategoryIcon from '@/components/CategoryIcon';

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = productBySlug[slug];
  if (!p) return {};
  const comp = p.composition.map((c) => `${c.ingredient.replace(/\s*\(.*?\)/g, '')} ${c.strength === 'As per label' ? '' : c.strength}`.trim()).join(' + ');
  // e.g. "Vinticlav-625 Tablet: Amoxycillin + Potassium Clavulanate & more"
  const salts = [...new Set(p.composition.map((c) => ingredientKey(c.ingredient).replace(/\s*\(.*?\)/g, '')))];
  let short = salts.join(' + ');
  if (short.length > 42) short = salts.length > 1 ? `${salts[0]} + ${salts.length - 1} more` : salts[0];
  const form = p.name.toLowerCase().includes(p.form.split(' ').pop().toLowerCase().replace(/s$/, '')) ? '' : ` ${p.form}`;
  const title = `${p.name}${form}: ${short}`;
  return { ...pageMeta({
    title,
    description: clip(`${p.name} (${p.generic}) by ${p.marketedBy}. Composition: ${comp}. Used in ${p.indications.join(', ')}.${p.pack ? ` Pack: ${p.pack}.` : ''}`),
    path: `/products/${p.slug}`,
    image: imageFor(p),
    type: 'article',
  }), title: { absolute: title } };
}

const showStrength = (s) => s && s !== '—';

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = productBySlug[slug];
  if (!p) notFound();

  const cat = categoryById[p.category];
  const crumbs = [['Home', '/'], ['Products', '/products'], [cat.name, `/therapy/${cat.id}`], [p.name, `/products/${p.slug}`]];
  const molecules = ingredientIndex.filter((i) => i.products.includes(p.slug));
  const sharesMolecule = (x) => molecules.some((i) => i.products.includes(x.slug));
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || sharesMolecule(x)))
    .sort((a, b) => Number(sharesMolecule(b)) - Number(sharesMolecule(a)))
    .slice(0, 3);
  const enquiry = encodeURIComponent(`Hello JMVK Pharma, I would like details / samples of ${p.name} (${p.generic}).`);
  const wa = `https://wa.me/${COMPANY.whatsapp}?text=${enquiry}`;
  const tel = `tel:${COMPANY.phones[0].replace(/\s/g, '')}`;
  const facts = [['Form', p.form], ['Pack', p.pack], ['Dosage', p.dosage], ['Usage', p.usage], ['Flavour', p.flavour], ['Marketed by', p.marketedBy]].filter(([, v]) => v);

  return (
    <div className="pb-24 md:pb-0">
      <JsonLd data={graph(breadcrumbLd(crumbs), drugLd(p))} />
      <div className="wrap pt-4 md:pt-10"><Breadcrumbs items={crumbs} /></div>

      <article className="wrap mt-4 grid gap-8 md:mt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Image: full-bleed on phones */}
        <div className="-mx-[1.125rem] sm:mx-0 lg:sticky lg:top-28 lg:self-start">
          <ZoomImage src={imageFor(p)} alt={`${p.name} ${p.form} — ${p.generic}`} />
          <p className="mt-2.5 px-[1.125rem] text-center font-bold text-[0.68rem] uppercase tracking-[0.06em] text-ink-3 sm:px-0">
            Brochure page {String(p.page).padStart(2, '0')} · tap to zoom · <Link href={`/brochure#page-${p.page}`} className="text-brand">open brochure</Link>
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <FormTag form={p.form} />
            {p.paediatric && <span className="tag bg-coral-soft text-coral">Paediatric</span>}
            {p.flavour && <span className="tag bg-mist text-ink-2">{p.flavour}</span>}
          </div>
          <h1 className="display mt-3 text-[2.62rem] md:text-6xl">{p.name}</h1>
          <p className="mt-2 text-[1.0625rem] leading-snug text-ink-2 md:text-lg">{p.generic}</p>
          <Link href={`/therapy/${cat.id}`} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"><CategoryIcon id={cat.id} size="sm" /> {cat.name}</Link>

          {/* Composition */}
          <section className="mt-7 overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line" aria-labelledby="composition">
            <div className="flex items-baseline justify-between gap-3 bg-ink px-4 py-3 text-white md:px-5">
              <h2 id="composition" className="font-semibold">Composition</h2>
              <span className="text-right font-bold text-[0.65rem] uppercase tracking-[0.06em] text-white/60">{p.per}</span>
            </div>
            <dl className="divide-y divide-line">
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
            <h2 id="indications" className="kicker">Indications</h2>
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

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-surface p-4">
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

          <p className="mt-8 rounded-2xl bg-mist p-4 text-xs leading-relaxed text-ink-2">
            For the use of a registered medical practitioner, hospital or laboratory only. Information is as printed on the product
            brochure; refer to the package insert for full prescribing information, contraindications and warnings.
          </p>
        </div>
      </article>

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
      <div className="no-print pointer-events-none fixed inset-x-0 bottom-[calc(4.7rem+env(safe-area-inset-bottom))] z-30 bg-gradient-to-t from-paper via-paper/90 to-transparent px-3 pb-2 pt-6 md:hidden">
        <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-[1fr_auto_auto] gap-2">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-brand"><WhatsAppIcon /> Enquire</a>
          <a href={tel} className="btn btn-line w-12 !px-0" aria-label={`Call ${COMPANY.phones[0]}`}><PhoneIcon /></a>
          <Link href={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-ink">Samples</Link>
        </div>
      </div>
    </div>
  );
}
