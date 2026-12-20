'use client';
import { useActionState, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiPost } from '@/lib/api';

/** Submit button that asks before a destructive server action. */
export function ConfirmButton({ children, message = 'Are you sure?', className = '' }) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}

export function AdminLoginForm() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await apiPost('/auth/login', form);
      if (data.redirect !== '/admin') {
        await apiPost('/auth/logout', {});
        throw new Error('This account does not have admin access.');
      }
      router.replace('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <label className="block"><span className="label">Email</span><input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="username" /></label>
      <label className="block"><span className="label">Password</span><input required type="password" value={form.password} onChange={set('password')} className="field" autoComplete="current-password" /></label>
      <button disabled={busy} className="btn btn-brand w-full disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in to admin'}</button>
    </form>
  );
}

export function PasswordForm({ action }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{state.error}</p>}
      {state?.ok && <p role="status" className="rounded-xl bg-brand-soft px-4 py-3 text-sm font-medium text-brand-deep">{state.ok}</p>}
      <label className="block"><span className="label">Current password</span><input required name="current" type="password" className="field" autoComplete="current-password" /></label>
      <label className="block"><span className="label">New password (at least 10 characters)</span><input required name="next" type="password" minLength={10} className="field" autoComplete="new-password" /></label>
      <label className="block"><span className="label">Confirm new password</span><input required name="confirm" type="password" minLength={10} className="field" autoComplete="new-password" /></label>
      <button disabled={pending} className="btn btn-brand disabled:opacity-60">{pending ? 'Saving…' : 'Change password'}</button>
    </form>
  );
}
