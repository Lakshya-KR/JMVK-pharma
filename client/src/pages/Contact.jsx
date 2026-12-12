import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '../components/Icons';
import { COMPANY, PRODUCTS } from '../data/products';
import api from '../utils/api';

const SUBJECTS = ['Product samples / literature', 'Distribution / franchise enquiry', 'Product feedback', 'Bulk order', 'Other'];
const empty = { name: '', email: '', phone: '', subject: SUBJECTS[0], product: '', message: '' };

export default function Contact() {
  const [params] = useSearchParams();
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
      await api.post('/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.product ? `${form.subject} — ${form.product}` : form.subject,
        message: form.message,
      });
      setStatus('sent');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  };

  const a = COMPANY.hqAddress;
  const mapQuery = encodeURIComponent(`Mohan Garden, Uttam Nagar, New Delhi ${a.postalCode}`);

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Contact', '/contact']]} />
      <header className="mt-6 max-w-2xl">
        <p className="eyebrow">Get in touch</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Contact, samples & distribution</h1>
        <p className="mt-4 text-lg text-ink-soft">Doctors can request product literature and samples. Stockists and distributors can enquire about territories.</p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="card space-y-4 p-6 md:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Full name<input required value={form.name} onChange={set('name')} className="input mt-1.5" autoComplete="name" /></label>
            <label className="block text-sm font-semibold">Phone<input required value={form.phone} onChange={set('phone')} className="input mt-1.5" inputMode="tel" autoComplete="tel" /></label>
          </div>
          <label className="block text-sm font-semibold">Email<input required type="email" value={form.email} onChange={set('email')} className="input mt-1.5" autoComplete="email" /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Enquiry type
              <select value={form.subject} onChange={set('subject')} className="input mt-1.5">{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label className="block text-sm font-semibold">Product (optional)
              <select value={form.product} onChange={set('product')} className="input mt-1.5">
                <option value="">—</option>
                {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
              </select>
            </label>
          </div>
          <label className="block text-sm font-semibold">Message<textarea required rows={5} value={form.message} onChange={set('message')} className="input mt-1.5" /></label>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
            <p aria-live="polite" className="text-sm">
              {status === 'sent' && <span className="font-semibold text-brand-700">Thank you — we’ll get back to you shortly.</span>}
              {status === 'error' && <span className="text-red-600">Could not send right now. Please call or WhatsApp us.</span>}
            </p>
          </div>
        </form>

        <aside className="space-y-6">
          <div className="rounded-3xl bg-ink p-8 text-white/80">
            <h2 className="font-display text-2xl font-semibold text-white">Head office</h2>
            <address className="mt-5 space-y-4 not-italic text-sm">
              <p className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-brand-400" />{a.street}, {a.locality} – {a.postalCode}</p>
              {COMPANY.phones.map((p) => <p key={p} className="flex gap-3"><PhoneIcon className="shrink-0 text-brand-400" /><a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white">{p}</a></p>)}
              <p className="flex gap-3"><MailIcon className="shrink-0 text-brand-400" /><a href={`mailto:${COMPANY.email}`} className="hover:text-white">{COMPANY.email}</a></p>
            </address>
            <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-full"><WhatsAppIcon /> Chat on WhatsApp</a>
          </div>
          <div className="card p-8">
            <h2 className="font-semibold">Business hours</h2>
            <dl className="mt-3 space-y-1.5 text-sm text-ink-soft">
              <div className="flex justify-between"><dt>Monday – Friday</dt><dd>9:00 AM – 6:00 PM</dd></div>
              <div className="flex justify-between"><dt>Saturday</dt><dd>9:00 AM – 1:00 PM</dd></div>
              <div className="flex justify-between"><dt>Sunday</dt><dd>Closed</dd></div>
            </dl>
            <h2 className="mt-6 font-semibold">Manufacturing partner</h2>
            <p className="mt-2 text-sm text-ink-soft">{COMPANY.partner}<br />{COMPANY.partnerAddress}</p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:underline">Open head office in Google Maps →</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
