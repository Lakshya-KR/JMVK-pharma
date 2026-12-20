import { Trash2 } from 'lucide-react';
import { ConfirmButton } from '@/components/admin/AdminClient';
import { db } from '@/lib/db';
import { fmtDate } from '@/lib/format';
import { deletePartner } from '../../actions';

export const metadata = { title: 'Partners' };

export default async function Partners() {
  const sql = await db();
  const rows = await sql`select id, name, email, phone, company, address, created_at from users where role = 'partner' order by created_at desc limit 500`;
  return (
    <>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Partners</h1>
      <p className="mt-2 text-sm text-ink-2">Chemists, stockists and distributors who registered on the website ({rows.length}).</p>
      <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rows.length === 0 && <li className="card p-6 text-ink-2">No partner accounts yet.</li>}
        {rows.map((u) => (
          <li key={u.id} className="card flex flex-col p-5">
            <p className="font-display text-lg font-bold">{u.name}</p>
            {u.company && <p className="text-sm font-semibold text-brand-deep">{u.company}</p>}
            <p className="mt-2 break-all text-sm"><a href={`mailto:${u.email}`} className="text-ink-2 underline decoration-line-2 underline-offset-2">{u.email}</a></p>
            <p className="text-sm"><a href={`tel:${(u.phone || '').replace(/\s/g, '')}`} className="text-ink-2">{u.phone}</a></p>
            {u.address && <p className="mt-2 text-sm text-ink-3">{u.address}</p>}
            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="text-xs text-ink-3">Joined {fmtDate(u.created_at)}</span>
              <form action={deletePartner.bind(null, u.id)}>
                <ConfirmButton message={`Delete ${u.name}'s account?`} className="btn btn-sm !px-3 text-red-700"><Trash2 size={16} aria-hidden="true" /><span className="sr-only">Delete account</span></ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
