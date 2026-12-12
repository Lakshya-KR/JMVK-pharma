import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import api from '../utils/api';

const ROLES = ['Medical Representative', 'Area Sales Manager', 'Distributor / Stockist', 'Office & Operations', 'Other'];
const empty = { name: '', email: '', phone: '', role: ROLES[0], city: '', message: '' };

export default function Career() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await api.post('/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: `Job application — ${form.role}${form.city ? ` (${form.city})` : ''}`,
        message: form.message,
      });
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Careers', '/career']]} />
      <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <header>
          <p className="eyebrow">Careers</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Grow with <span className="font-brand italic">JMVK Pharma</span></h1>
          <p className="mt-4 text-lg text-ink-soft">
            We’re building field and partner teams across India. Share your details and we’ll be in touch when a suitable role opens in your territory.
          </p>
          <ul className="mt-8 space-y-3 text-ink-soft">
            {ROLES.slice(0, 4).map((r) => <li key={r} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-brand-500" />{r}</li>)}
          </ul>
        </header>
        <form onSubmit={submit} className="card space-y-4 p-6 md:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Full name<input required value={form.name} onChange={set('name')} className="input mt-1.5" autoComplete="name" /></label>
            <label className="block text-sm font-semibold">Phone<input required value={form.phone} onChange={set('phone')} className="input mt-1.5" inputMode="tel" /></label>
          </div>
          <label className="block text-sm font-semibold">Email<input required type="email" value={form.email} onChange={set('email')} className="input mt-1.5" /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Role<select value={form.role} onChange={set('role')} className="input mt-1.5">{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
            <label className="block text-sm font-semibold">City / territory<input value={form.city} onChange={set('city')} className="input mt-1.5" /></label>
          </div>
          <label className="block text-sm font-semibold">Experience & message<textarea required rows={5} value={form.message} onChange={set('message')} className="input mt-1.5" /></label>
          <div className="flex flex-wrap items-center gap-4">
            <button disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Submit application'}</button>
            <p aria-live="polite" className="text-sm">
              {status === 'sent' && <span className="font-semibold text-brand-700">Application received — thank you!</span>}
              {status === 'error' && <span className="text-red-600">Could not submit right now. Please email us instead.</span>}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
