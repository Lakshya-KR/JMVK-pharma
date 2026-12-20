import Link from 'next/link';
import { Check, Star, Trash2, X } from 'lucide-react';
import StatusTabs from '@/components/admin/StatusTabs';
import { ConfirmButton } from '@/components/admin/AdminClient';
import { db } from '@/lib/db';
import { productBySlug } from '@/lib/products';
import { fmtDate } from '@/lib/format';
import { deleteReview, moderateReview } from '../../actions';

export const metadata = { title: 'Reviews' };

const STATUSES = [['pending', 'To moderate'], ['approved', 'Approved'], ['rejected', 'Rejected']];

function Stars({ n }) {
  return (
    <span className="flex text-[#e9a228]" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={18} fill={i <= n ? 'currentColor' : 'none'} className={i <= n ? '' : 'text-line-2'} aria-hidden="true" />)}
    </span>
  );
}

export default async function Reviews({ searchParams }) {
  const { status: q } = await searchParams;
  const status = STATUSES.some(([v]) => v === q) ? q : 'pending';
  const sql = await db();
  const counts = Object.fromEntries((await sql`select status, count(*)::int as n from reviews group by status`).map((r) => [r.status, r.n]));
  const rows = await sql`select * from reviews where status = ${status} order by created_at desc limit 200`;

  return (
    <>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Product reviews</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink-2">
        Only approved reviews appear on the product page and in its Google rating data. Approve genuine feedback from real
        prescribers; reject anything you cannot verify.
      </p>
      <StatusTabs base="/admin/reviews" current={status} tabs={STATUSES.map(([v, l]) => [v, l, counts[v] || 0])} />
      <ul className="mt-5 grid gap-4 md:grid-cols-2">
        {rows.length === 0 && <li className="card p-6 text-ink-2 md:col-span-2">No {status === 'pending' ? 'reviews waiting for moderation' : `${status} reviews`}.</li>}
        {rows.map((r) => {
          const p = productBySlug[r.product_slug];
          return (
            <li key={r.id} className="card flex flex-col p-5 md:p-6">
              <div className="flex items-center justify-between gap-2">
                <Stars n={r.rating} />
                <span className="text-xs text-ink-3">{fmtDate(r.created_at)}</span>
              </div>
              <Link href={`/products/${r.product_slug}`} target="_blank" className="mt-2 font-display text-xl font-bold text-brand-deep">{p?.name || r.product_slug}</Link>
              {r.comment ? <p className="clay-inset mt-3 whitespace-pre-wrap break-words p-4 text-sm leading-relaxed text-ink-2">{r.comment}</p> : <p className="mt-3 text-sm italic text-ink-3">No comment, rating only.</p>}
              <p className="mt-3 text-sm"><strong>{r.name}</strong>{r.role ? `, ${r.role}` : ''}</p>
              <p className="break-all text-xs text-ink-3">{r.email}{r.phone ? ` · ${r.phone}` : ''}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                {r.status !== 'approved' && <form action={moderateReview.bind(null, r.id, 'approved')}><button className="btn btn-brand btn-sm"><Check size={16} aria-hidden="true" />Approve</button></form>}
                {r.status !== 'rejected' && <form action={moderateReview.bind(null, r.id, 'rejected')}><button className="btn btn-line btn-sm"><X size={16} aria-hidden="true" />{r.status === 'approved' ? 'Unpublish' : 'Reject'}</button></form>}
                <form action={deleteReview.bind(null, r.id)} className="ml-auto">
                  <ConfirmButton message="Delete this review permanently?" className="btn btn-sm !px-3 text-red-700"><Trash2 size={16} aria-hidden="true" /><span className="sr-only">Delete</span></ConfirmButton>
                </form>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
