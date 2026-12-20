import Link from 'next/link';
import { Mail, Phone, Trash2 } from 'lucide-react';
import { WhatsAppIcon } from '@/components/Icons';
import StatusTabs from '@/components/admin/StatusTabs';
import { ConfirmButton } from '@/components/admin/AdminClient';
import { db } from '@/lib/db';
import { productBySlug } from '@/lib/products';
import { fmtDate } from '@/lib/format';
import { deleteEnquiry, setEnquiryStatus } from '../../actions';

export const metadata = { title: 'Enquiries' };

const STATUSES = [['new', 'New'], ['read', 'Read'], ['replied', 'Replied'], ['archived', 'Archived']];
const KIND = { contact: 'Contact', sample: 'Samples', career: 'Career' };

export default async function Enquiries({ searchParams }) {
  const { status: q } = await searchParams;
  const status = STATUSES.some(([v]) => v === q) ? q : 'new';
  const sql = await db();
  const counts = Object.fromEntries((await sql`select status, count(*)::int as n from enquiries group by status`).map((r) => [r.status, r.n]));
  const rows = await sql`select * from enquiries where status = ${status} order by created_at desc limit 200`;

  return (
    <>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Enquiries</h1>
      <StatusTabs base="/admin/enquiries" current={status} tabs={STATUSES.map(([v, l]) => [v, l, counts[v] || 0])} />
      <ul className="mt-5 grid gap-4">
        {rows.length === 0 && <li className="card p-6 text-ink-2">No {status} enquiries.</li>}
        {rows.map((e) => {
          const wa = `https://wa.me/${e.phone.replace(/\D/g, '').replace(/^(?!91)(\d{10})$/, '91$1')}`;
          const product = e.product_slug && productBySlug[e.product_slug];
          return (
            <li key={e.id} className="card p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag bg-sea-soft text-sea">{KIND[e.kind] || e.kind}</span>
                <span className="text-xs text-ink-3">{fmtDate(e.created_at)}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold leading-snug">{e.subject}</h2>
              <p className="mt-1 text-sm font-semibold">{e.name}</p>
              {product && <Link href={`/products/${product.slug}`} className="text-sm font-semibold text-brand">{product.name}</Link>}
              <p className="clay-inset mt-3 whitespace-pre-wrap break-words p-4 text-sm leading-relaxed text-ink-2">{e.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={`mailto:${e.email}?subject=${encodeURIComponent(`Re: ${e.subject}`)}`} className="btn btn-line btn-sm"><Mail size={16} aria-hidden="true" />{e.email}</a>
                <a href={`tel:${e.phone.replace(/\s/g, '')}`} className="btn btn-line btn-sm"><Phone size={16} aria-hidden="true" />{e.phone}</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-sm"><WhatsAppIcon />WhatsApp</a>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                <span className="mr-1 text-xs font-semibold text-ink-3">Mark as</span>
                {STATUSES.filter(([v]) => v !== e.status).map(([v, l]) => (
                  <form key={v} action={setEnquiryStatus.bind(null, e.id, v)}><button className="chip">{l}</button></form>
                ))}
                <form action={deleteEnquiry.bind(null, e.id)} className="ml-auto">
                  <ConfirmButton message="Delete this enquiry permanently?" className="btn btn-sm !px-3 text-red-700"><Trash2 size={16} aria-hidden="true" />Delete</ConfirmButton>
                </form>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
