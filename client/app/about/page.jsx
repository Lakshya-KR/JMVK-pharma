import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { ArrowRight } from '@/components/Icons';
import { CATEGORIES, COMPANY, PRODUCTS } from '@/lib/products';
import { breadcrumbLd, graph, pageMeta } from '@/lib/site';
import CategoryIcon from '@/components/CategoryIcon';

export const metadata = pageMeta({
  title: 'About Us',
  description: 'JMVK Pharma markets quality-assured formulations across respiratory, anti-infective, gastro, pain, nutrition and liver care — in association with Biovintis Pharma Pvt Ltd, Haridwar.',
  path: '/about',
});

const VALUES = [
  ['Quality first', 'Formulations from licensed manufacturing partners, supplied with complete product literature.'],
  ['Patient focus', 'Child-friendly flavours, accurate dosing devices and sugar-free options where it matters.'],
  ['Integrity', 'Transparent compositions and honest product information for healthcare professionals.'],
  ['Partnership', 'Long-term relationships with doctors, chemists, stockists and field teams.'],
];

export default function AboutPage() {
  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd([['Home', '/'], ['About', '/about']]))} />
      <Breadcrumbs items={[['Home', '/'], ['About', '/about']]} />

      <header className="mt-5 grid gap-6 md:mt-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="kicker">About us</p>
          <h1 className="display mt-2 text-[2.54rem] md:text-8xl">Caring. Committed. <em className="text-brand">For life.</em></h1>
        </div>
        <p className="text-[1.0625rem] leading-relaxed text-ink-2 md:text-lg">
          <span className="font-brand text-xl italic text-ink">JMVK Pharma</span> is a New Delhi–based pharmaceutical marketing company
          bringing {PRODUCTS.length} carefully chosen formulations to doctors and patients across India — in association with{' '}
          {COMPANY.partner}, {COMPANY.partnerAddress}.
        </p>
      </header>

      <section className="mt-12 grid gap-3 md:mt-20 md:grid-cols-2 md:gap-5">
        <div className="rounded-[1.75rem] bg-ink p-7 text-white md:p-10">
          <p className="font-bold text-[0.68rem] uppercase tracking-[0.06em] text-brand-bright">Mission</p>
          <p className="display mt-4 text-[1.56rem] leading-tight md:text-[2.1rem]">To make quality, affordable medicines accessible — and give every prescriber complete, accurate information.</p>
        </div>
        <div className="rounded-[1.75rem] bg-brand-soft p-7 md:p-10">
          <p className="kicker">Vision</p>
          <p className="display mt-4 text-[1.56rem] leading-tight text-brand-deep md:text-[2.1rem]">A trusted name in respiratory, paediatric, anti-infective and nutrition care across India.</p>
        </div>
      </section>

      <section className="mt-14 md:mt-24">
        <h2 className="display text-[1.89rem] md:text-5xl">What we stand for</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 md:mt-10 lg:grid-cols-4 lg:gap-5">
          {VALUES.map(([t, d], i) => (
            <li key={t} className="card p-6">
              <span className="font-mono text-xs text-brand">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 md:mt-24">
        <h2 className="display text-[1.89rem] md:text-5xl">Our portfolio</h2>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line md:mt-10">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link href={`/therapy/${c.id}`} className="group flex min-h-16 items-center justify-between gap-4 px-5 py-3 hover:bg-paper">
                <span className="flex items-center gap-3 font-medium"><CategoryIcon id={c.id} size="sm" />{c.name}</span>
                <span className="flex items-center gap-3 font-mono text-sm text-ink-3">{PRODUCTS.filter((p) => p.category === c.id).length}<ArrowRight className="transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 rounded-[1.75rem] bg-mist p-7 md:mt-24 md:p-12">
        <h2 className="display text-[1.64rem] md:text-4xl">Corporate social responsibility</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">We support health awareness, access to essential medicines and education initiatives in the regions where we work.</p>
        <div className="mt-7 grid grid-cols-2 gap-2 sm:flex">
          <Link href="/career" className="btn btn-ink">Join our team</Link>
          <Link href="/contact" className="btn btn-line">Partner with us</Link>
        </div>
      </section>
    </div>
  );
}
