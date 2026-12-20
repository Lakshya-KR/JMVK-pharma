import Link from 'next/link';
import { LogOut, ExternalLink } from 'lucide-react';
import Logo from '@/components/Logo';
import AdminNav from '@/components/admin/AdminNav';
import { requireAdmin } from '@/lib/auth';
import { db, hasDatabase } from '@/lib/db';
import { logout } from '../actions';

// Admin pages read cookies and the database on every request; never prerender
// them at build time (the build may run without DATABASE_URL).
export const dynamic = 'force-dynamic';

export default async function PanelLayout({ children }) {
  if (!hasDatabase) {
    return (
      <main className="wrap py-16">
        <div className="card mx-auto max-w-lg p-8">
          <h1 className="display text-3xl">Database not connected</h1>
          <p className="mt-3 text-ink-2">Add your Neon connection string as <code className="font-mono">DATABASE_URL</code> in the hosting environment settings, then redeploy.</p>
        </div>
      </main>
    );
  }
  const me = await requireAdmin();
  const sql = await db();
  const [counts] = await sql`select
    (select count(*)::int from enquiries where status = 'new') as enquiries,
    (select count(*)::int from reviews where status = 'pending') as reviews`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/90 pt-[env(safe-area-inset-top)] shadow-[0_10px_24px_-18px_rgb(30_72_50/.45)] backdrop-blur-xl">
        <div className="wrap flex h-16 items-center gap-3">
          <Logo compact />
          <span className="tag ml-1 hidden bg-ink text-white sm:inline-flex">Admin</span>
          <Link href="/" target="_blank" className="btn btn-line btn-sm ml-auto !px-3" aria-label="Open website"><ExternalLink size={16} aria-hidden="true" /><span className="hidden sm:inline">Website</span></Link>
          <form action={logout}>
            <button className="btn btn-line btn-sm !px-3" aria-label="Sign out"><LogOut size={16} aria-hidden="true" /><span className="hidden sm:inline">Sign out</span></button>
          </form>
        </div>
        <div className="wrap pb-3">
          <AdminNav
            items={[
              { href: '/admin', label: 'Overview' },
              { href: '/admin/enquiries', label: 'Enquiries', count: counts.enquiries },
              { href: '/admin/reviews', label: 'Reviews', count: counts.reviews },
              { href: '/admin/partners', label: 'Partners' },
              { href: '/admin/settings', label: 'Settings' },
            ]}
          />
        </div>
      </header>
      <main className="wrap pb-20 pt-6 md:pt-10">
        <p className="text-sm text-ink-3">Signed in as <span className="font-semibold text-ink-2">{me.email}</span></p>
        {children}
      </main>
    </>
  );
}
