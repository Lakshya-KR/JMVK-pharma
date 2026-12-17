'use client';

import { useEffect, useState } from 'react';
import { sendEnquiry } from '@/lib/api';
import { StarIcon } from './Icons';

export function ZoomImage({ src, alt }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button onClick={() => setOpen(true)} className="group block w-full overflow-hidden bg-surface sm:rounded-[1.5rem] sm:shadow-[var(--shadow-clay)]" aria-label="Enlarge brochure page">
        <img src={src} alt={alt} width="1182" height="756" fetchPriority="high" className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}
          className="fixed inset-0 z-[80] grid animate-fade-in place-items-center bg-ink/95 p-3">
          {/* Rotate-friendly: on phones the image can be pinch-zoomed natively */}
          <img src={src} alt={alt} className="max-h-[88dvh] w-auto max-w-full rounded-lg" />
          <button onClick={() => setOpen(false)} className="btn btn-sm absolute right-4 top-[calc(1rem+env(safe-area-inset-top))] bg-white text-ink">Close</button>
        </div>
      )}
    </>
  );
}

export function FeedbackForm({ product }) {
  const [rating, setRating] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setStatus('need-rating');
    setStatus('sending');
    try {
      await sendEnquiry({
        ...form,
        subject: `Product feedback: ${product.name} — ${rating}/5`,
        message: `Rating: ${rating}/5\nProduct: ${product.name} (${product.generic})\n\n${form.message || '(no comment)'}`,
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return <p className="rounded-2xl bg-brand-soft p-5 font-medium text-brand-deep">Thank you — your feedback on {product.name} has reached our medical team.</p>;
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset>
        <legend className="label">Your rating</legend>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" onClick={() => { setRating(n); setStatus('idle'); }} aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={rating === n}
              className={`grid h-12 w-12 place-items-center rounded-xl transition-colors ${rating >= n ? 'text-[#f0a92e]' : 'text-[#b9c8bd] hover:text-ink-3'}`}>
              <StarIcon />
            </button>
          ))}
        </div>
        {status === 'need-rating' && <p className="mt-1 text-sm text-red-700">Please tap a star rating.</p>}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-3">
        <input required value={form.name} onChange={set('name')} placeholder="Dr. name" className="field" aria-label="Name" autoComplete="name" />
        <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" className="field" aria-label="Email" autoComplete="email" />
        <input required value={form.phone} onChange={set('phone')} placeholder="Phone" className="field" aria-label="Phone" inputMode="tel" autoComplete="tel" />
      </div>
      <textarea value={form.message} onChange={set('message')} rows={3} placeholder="Clinical experience, patient response (optional)" className="field" aria-label="Comments" />
      <button disabled={status === 'sending'} onClick={(e) => { if (!rating) { e.preventDefault(); setStatus('need-rating'); } }} className="btn btn-ink w-full disabled:opacity-60 sm:w-auto">{status === 'sending' ? 'Sending…' : 'Submit feedback'}</button>
      {status === 'error' && <p className="text-sm text-red-700">Couldn’t send right now — please call or WhatsApp us.</p>}
    </form>
  );
}
