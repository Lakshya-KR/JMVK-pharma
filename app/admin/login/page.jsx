import { redirect } from 'next/navigation';
import Logo from '@/components/Logo';
import { AdminLoginForm } from '@/components/admin/AdminClient';
import { currentUser } from '@/lib/auth';
import { hasDatabase } from '@/lib/db';

export const metadata = { title: 'Sign in' };

export default async function AdminLogin() {
  const user = hasDatabase ? await currentUser() : null;
  if (user?.role === 'admin') redirect('/admin');
  return (
    <main className="paper-grain grid min-h-dvh place-items-center px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="flex justify-center"><Logo /></div>
        <div className="card mt-8 p-6 md:p-8">
          <h1 className="display text-3xl">Admin sign in</h1>
          <p className="mt-1 text-sm text-ink-2">Enquiries, product reviews and partner accounts.</p>
          <div className="mt-6">
            {hasDatabase ? <AdminLoginForm /> : (
              <p className="rounded-xl bg-coral-soft px-4 py-3 text-sm text-coral">
                The database is not connected. Set <code className="font-mono">DATABASE_URL</code> in your hosting settings and redeploy.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
