import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ArrowRight, BookIcon, FlaskIcon, SearchIcon, ShieldIcon, TruckIcon } from '../components/Icons';
import { CATEGORIES, DOSAGE_FORMS, PRODUCTS, ingredientIndex, productBySlug, thumbFor } from '../data/products';

const FEATURED = [
  'iprite-l-levosalbutamol-ipratropium-respules',
  'vintipod-cv-cefpodoxime-clavulanic-acid-tablets',
  'aqhep-silymarin-l-carnitine-nac-glutathione-lola-tablets',
  'urilone-potassium-magnesium-citrate-cranberry-d-mannose-syrup',
  'vinticlav-625-amoxycillin-clavulanate-lactic-acid-bacillus-tablets',
  'ferovint-xt-drops-ferrous-ascorbate-folic-acid',
].map((s) => productBySlug[s]);

const QUICK = ['Levosalbutamol', 'Cefpodoxime', 'Montelukast', 'Vitamin D3', 'Pantoprazole', 'Paediatric'];

export default function Home() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const go = (term) => navigate(`/products?q=${encodeURIComponent(term)}`);

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden">
        <div className="container-site grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
          <div>
            <p className="eyebrow">For doctors, chemists & distribution partners</p>
            <h1 className="mt-4 font-display text-[2.2rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Every brand. Every composition.
              <span className="block italic text-brand-600">One search away.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Explore the complete JMVK Pharma portfolio of {PRODUCTS.length} formulations — with exact salt
              composition, strengths, indications and pack sizes from our 2026 product brochure.
            </p>

            <form
              role="search"
              onSubmit={(e) => { e.preventDefault(); go(q.trim()); }}
              className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-line bg-white p-1.5 shadow-[0_20px_40px_-24px_rgb(11_34_54/.45)]"
            >
              <SearchIcon className="ml-3 shrink-0 text-ink-soft" />
              <label htmlFor="hero-search" className="sr-only">Search by brand, salt or indication</label>
              <input
                id="hero-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Try “cefpodoxime”, “asthma” or “Vintipod”"
                className="min-w-0 flex-1 bg-transparent px-1 py-2.5 text-base outline-none placeholder:text-ink-soft/60"
              />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>
            <div className="mt-4 flex flex-wrap gap-2">
              {QUICK.map((t) => (
                <button key={t} onClick={() => go(t)} className="chip hover:border-brand-400 hover:text-brand-700">{t}</button>
              ))}
            </div>
          </div>

          <div className="relative mx-auto hidden h-[440px] w-full max-w-[560px] sm:block" aria-hidden="true">
            <img src={thumbFor(productBySlug['budrite-0-5-budesonide-respules'])} alt="" width="560" height="358" fetchpriority="high"
              className="absolute right-0 top-0 w-[78%] rotate-[4deg] rounded-2xl border-4 border-white shadow-2xl" />
            <img src={thumbFor(productBySlug['vintipod-o-cefpodoxime-ofloxacin-tablets'])} alt="" width="560" height="358"
              className="absolute bottom-6 left-0 w-[72%] -rotate-[5deg] rounded-2xl border-4 border-white shadow-2xl" />
            <div className="absolute bottom-0 right-4 rounded-2xl border border-line bg-white/95 px-5 py-4 shadow-xl backdrop-blur">
              <p className="font-display text-3xl font-semibold text-ink">{PRODUCTS.length}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">brands with full composition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-white">
        <dl className="container-site grid grid-cols-2 divide-line py-8 md:grid-cols-4 md:divide-x">
          {[
            [PRODUCTS.length, 'Brands'],
            [CATEGORIES.length, 'Therapy areas'],
            [DOSAGE_FORMS.length, 'Dosage forms'],
            [ingredientIndex.length, 'Molecules indexed'],
          ].map(([n, l]) => (
            <div key={l} className="px-4 py-3 text-center">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{l}</dt>
              <dd className="mt-1 font-display text-4xl font-semibold text-ink">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Therapy areas */}
      <section className="container-site pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Browse by therapy</p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Therapy areas</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:gap-3 transition-all">All products <ArrowRight /></Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <Link key={c.id} to={`/therapy/${c.id}`} className="group card flex items-start gap-4 p-6 transition-all hover:border-brand-200 hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-2xl" aria-hidden="true">{c.icon}</span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-ink">{c.name}</span>
                    <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-bold text-ink-soft">{count}</span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{c.blurb}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-site pt-24">
        <p className="eyebrow">Spotlight</p>
        <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight">Featured formulations</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* Value props */}
      <section className="container-site pt-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            [FlaskIcon, 'Exact compositions', 'Every salt and strength transcribed from the approved product brochure.'],
            [BookIcon, 'Digital visual aid', 'The full brochure, page by page — ready for detailing on any phone or tablet.'],
            [ShieldIcon, 'Rational combinations', 'Focused fixed-dose combinations across nine high-need therapy areas.'],
            [TruckIcon, 'Partner support', 'Literature, samples and distribution enquiries answered by our team.'],
          ].map(([Icon, t, d]) => (
            <div key={t} className="rounded-3xl bg-mist p-7">
              <Icon className="text-brand-600" width="28" height="28" />
              <h3 className="mt-5 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brochure CTA */}
      <section className="container-site pt-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-14 text-white md:px-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-200">Product brochure 2026</p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight">Flip through the complete visual aid</h2>
              <p className="mt-4 max-w-md text-white/70">All {PRODUCTS.length} product pages in one swipeable brochure, with a jump-list to any brand.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/brochure" className="btn bg-white text-ink hover:bg-brand-50">Open brochure <ArrowRight /></Link>
                <Link to="/compositions" className="btn border border-white/25 text-white hover:bg-white/10">Composition index</Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3" aria-hidden="true">
              {[1, 20, 36, 26, 41, 5].map((n) => (
                <img key={n} src={`/brochure/thumb/page-${String(n).padStart(2, '0')}.webp`} alt="" loading="lazy" width="560" height="358" className="rounded-xl border border-white/10" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
