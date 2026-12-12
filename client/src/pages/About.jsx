import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { ArrowRight } from '../components/Icons';
import { CATEGORIES, COMPANY, PRODUCTS } from '../data/products';

const VALUES = [
  ['Quality first', 'Formulations sourced from licensed manufacturing partners and supplied with complete product literature.'],
  ['Patient focus', 'Child-friendly flavours, accurate dosing devices and sugar-free options where it matters.'],
  ['Integrity', 'Transparent compositions and honest product information for healthcare professionals.'],
  ['Partnership', 'Long-term relationships with doctors, chemists, stockists and field teams.'],
];

export default function About() {
  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['About', '/about']]} />

      <header className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="eyebrow">About us</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Caring. Committed. <span className="italic text-brand-600">For life.</span>
          </h1>
        </div>
        <p className="text-lg leading-relaxed text-ink-soft">
          <span className="font-brand font-bold italic text-ink">JMVK Pharma</span> is a New Delhi–based pharmaceutical marketing company
          bringing {PRODUCTS.length} carefully chosen formulations to doctors and patients across India — in association with{' '}
          {COMPANY.partner}, {COMPANY.partnerAddress}.
        </p>
      </header>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-ink p-10 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-200">Our mission</p>
          <p className="mt-4 font-display text-2xl leading-snug">
            To make quality, affordable medicines accessible — and to give every prescriber complete, accurate information about what they prescribe.
          </p>
        </div>
        <div className="rounded-3xl bg-brand-50 p-10">
          <p className="eyebrow">Our vision</p>
          <p className="mt-4 font-display text-2xl leading-snug text-ink">
            To be a trusted name in respiratory, paediatric, anti-infective and nutrition care across India.
          </p>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl font-semibold">What we stand for</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([t, d], i) => (
            <div key={t} className="card p-7">
              <span className="font-display text-4xl font-semibold text-brand-200">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl font-semibold">Our portfolio</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/therapy/${c.id}`} className="group card flex items-center justify-between p-5 hover:border-brand-200">
              <span className="flex items-center gap-3 font-semibold"><span aria-hidden="true" className="text-xl">{c.icon}</span>{c.name}</span>
              <span className="flex items-center gap-2 text-sm text-ink-soft">{PRODUCTS.filter((p) => p.category === c.id).length} <ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-20 rounded-3xl bg-mist p-10 md:p-14">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold">Corporate social responsibility</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              We believe in giving back to the communities we serve — supporting health awareness, access to essential medicines and
              education initiatives in the regions where we work.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/career" className="btn btn-dark">Join our team</Link>
            <Link to="/contact" className="btn btn-ghost">Partner with us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
