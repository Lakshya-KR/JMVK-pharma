'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiPost, sendEnquiry } from '@/lib/api';
import { PRODUCTS } from '@/lib/products';

function Status({ status, ok, fail }) {
  return (
    <p aria-live="polite" className="text-sm">
      {status === 'sent' && <span className="font-semibold text-brand">{ok}</span>}
      {status === 'error' && <span className="text-red-700">{fail}</span>}
    </p>
  );
}

const SUBJECTS = ['Product samples / literature', 'Distribution / franchise enquiry', 'Product feedback', 'Bulk order', 'Other'];

export function ContactForm() {
  const params = useSearchParams();
  const empty = { name: '', email: '', phone: '', subject: SUBJECTS[0], product: '', message: '' };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const product = params.get('product');
    if (product) setForm((f) => ({ ...f, product }));
  }, [params]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendEnquiry({ ...form, kind: /sample/i.test(form.subject) ? 'sample' : 'contact', subject: form.product ? `${form.subject} — ${form.product}` : form.subject });
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website || ''} onChange={set('website')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Full name</span><input required value={form.name} onChange={set('name')} className="field" autoComplete="name" /></label>
        <label><span className="label">Phone</span><input required value={form.phone} onChange={set('phone')} className="field" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label className="block"><span className="label">Email</span><input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Enquiry type</span>
          <select value={form.subject} onChange={set('subject')} className="field">{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <label><span className="label">Product (optional)</span>
          <select value={form.product} onChange={set('product')} className="field">
            <option value="">—</option>
            {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
        </label>
      </div>
      <label className="block"><span className="label">Message</span><textarea required rows={5} value={form.message} onChange={set('message')} className="field" /></label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button disabled={status === 'sending'} className="btn btn-brand w-full disabled:opacity-60 sm:w-auto">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
        <Status status={status} ok="Thank you — we’ll get back to you shortly." fail="Couldn’t send right now. Please call or WhatsApp us." />
      </div>
    </form>
  );
}

const ROLES = ['Medical Representative', 'Area Sales Manager', 'Distributor / Stockist', 'Office & Operations', 'Other'];

export function CareerForm() {
  const empty = { name: '', email: '', phone: '', role: ROLES[0], city: '', message: '' };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await sendEnquiry({ ...form, kind: 'career', subject: `Job application — ${form.role}${form.city ? ` (${form.city})` : ''}` });
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website || ''} onChange={set('website')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Full name</span><input required value={form.name} onChange={set('name')} className="field" autoComplete="name" /></label>
        <label><span className="label">Phone</span><input required value={form.phone} onChange={set('phone')} className="field" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label className="block"><span className="label">Email</span><input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Role</span><select value={form.role} onChange={set('role')} className="field">{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
        <label><span className="label">City / territory</span><input value={form.city} onChange={set('city')} className="field" /></label>
      </div>
      <label className="block"><span className="label">Experience & message</span><textarea required rows={5} value={form.message} onChange={set('message')} className="field" /></label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button disabled={status === 'sending'} className="btn btn-brand w-full disabled:opacity-60 sm:w-auto">{status === 'sending' ? 'Sending…' : 'Submit application'}</button>
        <Status status={status} ok="Application received — thank you!" fail="Couldn’t submit right now. Please email us instead." />
      </div>
    </form>
  );
}

export function LoginForm() {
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
      router.push(data.redirect || '/account');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website || ''} onChange={set('website')} />
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <label className="block"><span className="label">Email</span><input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" /></label>
      <label className="block"><span className="label">Password</span><input required type="password" value={form.password} onChange={set('password')} className="field" autoComplete="current-password" /></label>
      <button disabled={busy} className="btn btn-ink w-full disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
      <p className="text-center text-sm text-ink-2">New partner? <Link href="/register" className="font-semibold text-brand">Create an account</Link></p>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', address: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    setBusy(true);
    try {
      const { confirmPassword, ...payload } = form;
      const data = await apiPost('/auth/register', payload);
      router.push(data.redirect || '/account');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website || ''} onChange={set('website')} />
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Full name</span><input required value={form.name} onChange={set('name')} className="field" autoComplete="name" /></label>
        <label><span className="label">Phone</span><input required value={form.phone} onChange={set('phone')} className="field" inputMode="tel" autoComplete="tel" /></label>
      </div>
      <label className="block"><span className="label">Email</span><input required type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" /></label>
      <label className="block"><span className="label">Company / pharmacy</span><input value={form.company} onChange={set('company')} className="field" autoComplete="organization" /></label>
      <label className="block"><span className="label">Address</span><textarea rows={2} value={form.address} onChange={set('address')} className="field" autoComplete="street-address" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Password</span><input required type="password" minLength={8} value={form.password} onChange={set('password')} className="field" autoComplete="new-password" /></label>
        <label><span className="label">Confirm password</span><input required type="password" value={form.confirmPassword} onChange={set('confirmPassword')} className="field" autoComplete="new-password" /></label>
      </div>
      <button disabled={busy} className="btn btn-ink w-full disabled:opacity-60">{busy ? 'Creating account…' : 'Create account'}</button>
      <p className="text-center text-sm text-ink-2">Already registered? <Link href="/login" className="font-semibold text-brand">Sign in</Link></p>
    </form>
  );
}
