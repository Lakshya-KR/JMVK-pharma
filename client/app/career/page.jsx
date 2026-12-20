import Breadcrumbs from '@/components/Breadcrumbs';
import { CareerForm } from '@/components/Forms';
import { CheckIcon } from '@/components/Icons';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Careers',
  description: 'Join Biovintis Pharma, a division of JMVK Pharma Pvt Ltd: medical representative, area sales and distribution opportunities across India.',
  path: '/career',
});

export default function CareerPage() {
  return (
    <div className="wrap pt-5 md:pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Careers', '/career']]} />
      <div className="mt-5 grid gap-8 md:mt-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <header>
          <p className="kicker">Careers</p>
          <h1 className="display mt-2 text-[2.38rem] md:text-6xl">Grow with <em className="text-brand">Biovintis</em></h1>
          <p className="mt-4 text-ink-2 md:text-lg">We’re building field and partner teams across India. Share your details and we’ll be in touch when a role opens in your territory.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {['Medical Representative', 'Area Sales Manager', 'Distributor / Stockist'].map((r) => <li key={r} className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft/70 px-3 py-1.5 text-[0.8125rem] font-semibold text-brand-deep"><CheckIcon width="15" height="15" />{r}</li>)}
          </ul>
        </header>
        <div className="card p-5 md:p-10"><CareerForm /></div>
      </div>
    </div>
  );
}
