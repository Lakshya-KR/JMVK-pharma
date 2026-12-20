import Link from 'next/link';
import { Inbox, MessageSquareText, Star, Users } from 'lucide-react';
import { db } from '@/lib/db';
import { productBySlug } from '@/lib/products';
import { fmtDate } from '@/lib/format';

export const metadata = { title: 'Overview' };

export default async function AdminHome() {
  const sql = await db();
  const [s] = await sql`select
    (select count(*)::int from enquiries where status = 'new') as new_enquiries,
    (select count(*)::int from enquiries) as enquiries,
    (select count(*)::int from reviews where status = 'pending') as pending,
    (select count(*)::int from reviews where status = 'approved') as approved,
    (select round(avg(rating)::numeric, 1) from reviews where status = 'approved') as avg_rating,
    (select count(*)::int from users where role = 'partner') as partners`;
  const latest = await sql`select id, name, subject, kind, status, created_at from enquiries order by created_at desc limit 5`;
  const pending = await sql`select id, product_slug, name, rating, created_at from reviews where status = 'pending' order by created_at desc limit 5`;

  const tiles = [
    [Inbox, 'New enquiries', s.new_enquiries, `${s.enquiries} total`, '/admin/enquiries', 'var(--color-sea-soft)', 'var(--color-sea)'],
    [MessageSquareText, 'Reviews to moderate', s.pending, `${s.approved} approved`, '/admin/reviews', 'var(--color-coral-soft)', 'var(--color-coral)'],
    [Star, 'Average rating', s.avg_rating ?? '–', 'approved reviews', '/admin/reviews?status=approved', 'var(--color-sun-soft)', 'var(--color-sun)'],
    [Users, 'Partners', s.partners, 'registered accounts', '/admin/partners', 'var(--color-brand-soft)', 'var(--color-brand)'],
  ];

  return (
    <>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {tiles.map(([Icon, label, value, sub, href, bg, fg]) => (
          <Link key={label} href={href} className="card block p-4 transition-shadow hover:shadow-[var(--shadow-lift)] md:p-6">
            <span className="clay-icon" style={{ '--tile-bg': bg, '--tile-fg': fg }}><Icon size={22} aria-hidden="true" /></span>
            <p className="display mt-4 text-4xl">{value}</p>
            <p className="mt-1 text-sm font-semibold">{label}</p>
            <p className="text-xs text-ink-3">{sub}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section className="card p-5 md:p-6">
          <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Latest enquiries</h2><Link href="/admin/enquiries" className="text-sm font-semibold text-brand">View all</Link></div>
          <ul className="mt-3 divide-y divide-line">
            {latest.length === 0 && <li className="py-4 text-sm text-ink-3">No enquiries yet.</li>}
            {latest.map((e) => (
              <li key={e.id} className="py-3">
                <p className="flex items-center gap-2 text-sm font-semibold">{e.status === 'new' && <span className="h-2 w-2 shrink-0 rounded-full bg-coral" aria-label="New" />}<span className="truncate">{e.name}</span><span className="tag ml-auto shrink-0 bg-mist text-ink-2">{e.kind}</span></p>
                <p className="truncate text-sm text-ink-2">{e.subject}</p>
                <p className="text-xs text-ink-3">{fmtDate(e.created_at)}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5 md:p-6">
          <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Waiting for approval</h2><Link href="/admin/reviews" className="text-sm font-semibold text-brand">Moderate</Link></div>
          <ul className="mt-3 divide-y divide-line">
            {pending.length === 0 && <li className="py-4 text-sm text-ink-3">Nothing to moderate.</li>}
            {pending.map((r) => (
              <li key={r.id} className="flex items-center gap-3 py-3 text-sm">
                <span className="font-mono font-semibold text-sun">{r.rating}/5</span>
                <span className="min-w-0 flex-1 truncate"><strong>{productBySlug[r.product_slug]?.name || r.product_slug}</strong> by {r.name}</span>
                <span className="shrink-0 text-xs text-ink-3">{fmtDate(r.created_at)}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
