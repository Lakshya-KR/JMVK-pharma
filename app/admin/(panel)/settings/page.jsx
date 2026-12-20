import { PasswordForm } from '@/components/admin/AdminClient';
import { changePassword } from '../../actions';

export const metadata = { title: 'Settings' };

export default function Settings() {
  return (
    <>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Settings</h1>
      <section className="card mt-6 max-w-md p-6 md:p-8">
        <h2 className="font-display text-xl font-bold">Change admin password</h2>
        <p className="mt-1 text-sm text-ink-2">After your first sign-in, set a new password here. The ADMIN_PASSWORD hosting setting is only used to create the very first admin.</p>
        <div className="mt-5"><PasswordForm action={changePassword} /></div>
      </section>
    </>
  );
}
