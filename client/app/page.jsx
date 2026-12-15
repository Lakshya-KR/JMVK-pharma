import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import SearchTrigger from '@/components/SearchTrigger';
import { ArrowRight, BookIcon, FlaskIcon, PhoneIcon, ShieldIcon, WhatsAppIcon } from '@/components/Icons';
import { CATEGORIES, COMPANY, DOSAGE_FORMS, PRODUCTS, ingredientIndex, productBySlug, thumbFor } from '@/lib/products';
import { pageMeta } from '@/lib/site';

export const metadata = {
  ...pageMeta({
    title: 'JMVK Pharma — Pharmaceutical Products, Compositions & Brochure',
    description: `Browse ${PRODUCTS.length} pharmaceutical brands from JMVK Pharma & Biovintis Pharma: respules, antibiotics, PPIs, vitamins, paediatric drops and syrups. Search by brand, salt or indication.`,
    path: '/',
  }),
  title: { absolute: 'JMVK Pharma — Pharmaceutical Products, Compositions & Brochure' },
};

const FEATURED = [
  'iprite-l-levosalbutamol-ipratropium-respules',
  'vintipod-cv-cefpodoxime-clavulanic-acid-tablets',
  'aqhep-silymarin-l-carnitine-nac-glutathione-lola-tablets',
  'urilone-potassium-magnesium-citrate-cranberry-d-mannose-syrup',
  'vinticlav-625-amoxycillin-clavulanate-lactic-acid-bacillus-tablets',
  'ferovint-xt-drops-ferrous-ascorbate-folic-acid',
].map((s) => productBySlug[s]);

const CHIPS = ['Levosalbutamol', 'Cefpodoxime', 'Montelukast', 'Vitamin D3', 'Pantoprazole', 'Typhoid'];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="paper-grain overflow-hidden">
        <div className="wrap grid grid-cols-1 items-center gap-10 pb-12 pt-8 md:pb-20 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-28">
          <div className="min-w-0">
            <p className="kicker">Product catalogue · 2026</p>
            <h1 className="display mt-4 text-[3.1rem] min-[400px]:text-[3.5rem] sm:text-7xl lg:text-[5.4rem]">
              Every brand.<br />Every salt.<br />
              <em className="text-brand">One search.</em>
            </h1>
            <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-ink-2 md:mt-7 md:text-lg">
              The complete JMVK Pharma portfolio of {PRODUCTS.length} formulations — exact composition, strengths,
              indications and pack sizes, built for doctors on the go.
            </p>
            <div className="mt-7 md:mt-9">
              <SearchTrigger chips={CHIPS} />
            </div>
          </div>

          {/* Visual: fanned brochure pages */}
          <div className="relative mx-auto aspect-[5/4] w-full max-w-[34rem]" aria-hidden="true">
            <img src={thumbFor(productBySlug['budrite-0-5-budesonide-respules'])} alt="" width="560" height="358" fetchPriority="high"
              className="absolute right-0 top-[4%] w-[76%] rotate-[5deg] rounded-xl shadow-[var(--shadow-lift)] ring-4 ring-white sm:rounded-2xl" />
            <img src={thumbFor(productBySlug['vintipod-o-cefpodoxime-ofloxacin-tablets'])} alt="" width="560" height="358"
              className="absolute bottom-[8%] left-0 w-[72%] -rotate-[4deg] rounded-xl shadow-[var(--shadow-lift)] ring-4 ring-white sm:rounded-2xl" />
            <div className="absolute bottom-0 right-[4%] rounded-2xl bg-ink px-4 py-3 text-white shadow-[var(--shadow-lift)] sm:px-5 sm:py-4">
              <p className="display text-4xl sm:text-5xl">{PRODUCTS.length}</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/60">brands · full composition</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Numbers ── */}
      <section className="border-y border-line bg-surface">
        <dl className="wrap grid grid-cols-2 md:grid-cols-4">
          {[
            [PRODUCTS.length, 'Brands'],
            [CATEGORIES.length, 'Therapy areas'],
            [DOSAGE_FORMS.length, 'Dosage forms'],
            [ingredientIndex.length, 'Molecules'],
          ].map(([n, l], i) => (
            <div key={l} className={`flex flex-col py-5 md:py-8 ${i % 2 ? 'pl-5 md:pl-8' : 'md:pl-8'} ${i > 0 ? 'md:border-l md:border-line' : ''} ${i % 2 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''}`}>
              <dt className="order-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-3">{l}</dt>
              <dd className="display order-1 text-[2.6rem] md:text-6xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Therapy areas ── */}
      <section className="pt-14 md:pt-24">
        <div className="wrap flex items-end justify-between gap-4">
          <div>
            <p className="kicker">Browse by therapy</p>
            <h2 className="display mt-2 text-[2.4rem] md:text-6xl">Therapy areas</h2>
          </div>
          <Link href="/products" className="hidden items-center gap-1.5 font-semibold text-brand sm:inline-flex">All products <ArrowRight /></Link>
        </div>
        <ul className="no-scrollbar wrap mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:mt-10 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible">
          {CATEGORIES.map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <li key={c.id} className="w-[72%] shrink-0 snap-start min-[480px]:w-[45%] md:w-auto">
                <Link href={`/therapy/${c.id}`} className="card flex h-full flex-col p-5 transition-shadow hover:shadow-[var(--shadow-lift)] md:p-6">
                  <span className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-xl" aria-hidden="true">{c.icon}</span>
                    <span className="font-mono text-xs text-ink-3">{String(count).padStart(2, '0')}</span>
                  </span>
                  <span className="mt-6 block text-lg font-semibold leading-snug tracking-tight">{c.name}</span>
                  <span className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-2">{c.blurb}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Featured ── */}
      <section className="wrap pt-14 md:pt-24">
        <p className="kicker">Spotlight</p>
        <h2 className="display mt-2 text-[2.4rem] md:text-6xl">Featured formulations</h2>
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 md:mt-10 lg:grid-cols-3 lg:gap-6">
          {FEATURED.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        <Link href="/products" className="btn btn-line mt-6 w-full sm:hidden">View all {PRODUCTS.length} products <ArrowRight /></Link>
      </section>

      {/* ── Why ── */}
      <section className="wrap pt-14 md:pt-24">
        <div className="grid gap-3 sm:grid-cols-3 md:gap-5">
          {[
            [FlaskIcon, 'Exact compositions', 'Every salt and strength transcribed from the approved product brochure.'],
            [BookIcon, 'Digital visual aid', 'The full brochure, page by page — swipe through it on any phone.'],
            [ShieldIcon, 'For professionals', 'Clear indications and pack details for prescribers, chemists and partners.'],
          ].map(([Icon, t, d]) => (
            <div key={t} className="flex gap-4 rounded-[var(--radius-card)] bg-mist p-5 sm:block md:p-7">
              <Icon className="shrink-0 text-brand" width="26" height="26" />
              <div>
                <h3 className="font-semibold tracking-tight sm:mt-5 sm:text-lg">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Brochure CTA ── */}
      <section className="wrap pt-14 md:pt-24">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink px-6 py-10 text-white md:rounded-[2.25rem] md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-bright/25 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-brand-bright">Visual aid · 2026</p>
              <h2 className="display mt-3 text-[2.5rem] md:text-6xl">Flip through the <em>complete</em> brochure</h2>
              <p className="mt-4 max-w-md text-white/65">All {PRODUCTS.length} product pages — swipe on your phone, or present full-screen during detailing.</p>
              <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
                <Link href="/brochure" className="btn bg-white text-ink hover:bg-brand-soft">Open brochure <ArrowRight /></Link>
                <a href="/jmvk-pharma-product-brochure-2026.pdf" download className="btn bg-white/10 text-white hover:bg-white/20">Download PDF</a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-3" aria-hidden="true">
              {[1, 20, 36, 26, 41, 5].map((n) => (
                <img key={n} src={`/brochure/thumb/page-${String(n).padStart(2, '0')}.webp`} alt="" loading="lazy" width="560" height="358" className="rounded-lg ring-1 ring-white/10" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact strip ── */}
      <section className="wrap pt-14 md:pt-24">
        <div className="card flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <h2 className="display text-[2rem] md:text-5xl">Need samples or literature?</h2>
            <p className="mt-2 text-ink-2">Talk to our team — we usually reply the same working day.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 md:flex">
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-brand"><WhatsAppIcon /> WhatsApp</a>
            <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="btn btn-line"><PhoneIcon /> Call</a>
          </div>
        </div>
      </section>
    </>
  );
}
