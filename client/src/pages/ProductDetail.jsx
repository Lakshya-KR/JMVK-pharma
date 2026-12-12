import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard, { FormBadge } from '../components/ProductCard';
import { CheckIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons';
import { COMPANY, PRODUCTS, categoryById, imageFor, ingredientIndex, productBySlug } from '../data/products';
import api from '../utils/api';
import NotFound from './NotFound';

function FeedbackForm({ product }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setStatus('need-rating');
    setStatus('sending');
    try {
      await api.post('/contact', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: `Product feedback: ${product.name} — ${rating}/5`,
        message: `Rating: ${rating}/5\nProduct: ${product.name} (${product.generic})\n\n${form.message || '(no comment)'}`,
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-2xl bg-brand-50 p-6 text-brand-900">
        <p className="font-semibold">Thank you for your feedback on {product.name}.</p>
        <p className="mt-1 text-sm">Our medical team reviews every response.</p>
      </div>
    );
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset>
        <legend className="text-sm font-semibold text-ink">Your rating of {product.name}</legend>
        <div className="mt-2 flex gap-1" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => { setRating(n); setStatus('idle'); }}
              onMouseEnter={() => setHover(n)}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              aria-pressed={rating === n}
              className={`text-3xl leading-none transition-transform hover:scale-110 ${(hover || rating) >= n ? 'text-amber-accent' : 'text-line'}`}
            >★</button>
          ))}
        </div>
        {status === 'need-rating' && <p className="mt-1 text-sm text-red-600">Please choose a rating.</p>}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-3">
        <input required value={form.name} onChange={set('name')} placeholder="Dr. name" className="input" aria-label="Name" />
        <input required type="email" value={form.email} onChange={set('email')} placeholder="Email" className="input" aria-label="Email" />
        <input required value={form.phone} onChange={set('phone')} placeholder="Phone" className="input" aria-label="Phone" inputMode="tel" />
      </div>
      <textarea value={form.message} onChange={set('message')} rows={3} placeholder="Clinical experience, patient response, suggestions (optional)" className="input" aria-label="Comments" />
      <div className="flex items-center gap-4">
        <button disabled={status === 'sending'} className="btn btn-dark disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Submit feedback'}</button>
        {status === 'error' && <p className="text-sm text-red-600">Could not send right now. Please call or WhatsApp us.</p>}
      </div>
    </form>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const p = productBySlug[slug];
  const [zoom, setZoom] = useState(false);
  if (!p) return <NotFound />;

  const cat = categoryById[p.category];
  const ingredients = ingredientIndex.filter((i) => i.products.includes(p.slug));
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && (x.category === p.category || ingredients.some((i) => i.products.includes(x.slug))))
    .sort((a, b) => Number(ingredients.some((i) => i.products.includes(b.slug))) - Number(ingredients.some((i) => i.products.includes(a.slug))))
    .slice(0, 3);
  const enquiry = encodeURIComponent(`Hello JMVK Pharma, I would like details / samples of ${p.name} (${p.generic}).`);
  const showStrength = (s) => s && s !== '—';

  return (
    <div className="container-site pt-10">
      <Breadcrumbs items={[['Home', '/'], ['Products', '/products'], [cat.name, `/therapy/${cat.id}`], [p.name, `/products/${p.slug}`]]} />

      <article className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <button onClick={() => setZoom(true)} className="group block w-full overflow-hidden rounded-3xl border border-line bg-white shadow-sm" aria-label={`Enlarge ${p.name} brochure page`}>
            <img src={imageFor(p)} alt={`${p.name} ${p.form} product detail — ${p.generic}`} width="1182" height="756" fetchpriority="high" className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">Brochure page {p.page} · tap to enlarge · <Link to={`/brochure#page-${p.page}`} className="font-semibold text-brand-700 hover:underline">view in brochure</Link></p>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <FormBadge form={p.form} />
            <Link to={`/therapy/${cat.id}`} className="chip hover:border-brand-400">{cat.icon} {cat.name}</Link>
            {p.paediatric && <span className="chip !border-amber-accent/40 !text-[#b45f0e]">Paediatric</span>}
            {p.flavour && <span className="chip">{p.flavour} flavour</span>}
          </div>
          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink">{p.name}</h1>
          <p className="mt-3 text-lg font-medium text-ink-soft">{p.generic}</p>
          {p.headline && <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-brand-600">{p.headline}</p>}

          <section className="card mt-8 overflow-hidden" aria-labelledby="comp">
            <div className="flex items-center justify-between bg-ink px-5 py-3 text-white">
              <h2 id="comp" className="font-semibold">Composition</h2>
              <span className="text-xs text-white/70">{p.per}</span>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-line">
                {p.composition.map((c) => (
                  <tr key={c.ingredient}>
                    <th scope="row" className="px-5 py-3 text-left font-medium text-ink">{c.ingredient}</th>
                    <td className="px-5 py-3 text-right font-semibold text-ink">{showStrength(c.strength) ? c.strength : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mt-8" aria-labelledby="ind">
            <h2 id="ind" className="font-display text-2xl font-semibold">Indications</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.indications.map((i) => (
                <li key={i}><Link to={`/products?q=${encodeURIComponent(i.split(' (')[0])}`} className="chip !py-1.5 !text-sm hover:border-brand-400 hover:text-brand-700">{i}</Link></li>
              ))}
            </ul>
          </section>

          {p.highlights.length > 0 && (
            <section className="mt-8" aria-labelledby="hl">
              <h2 id="hl" className="font-display text-2xl font-semibold">Key highlights</h2>
              <ul className="mt-4 space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-ink-soft"><CheckIcon className="mt-0.5 shrink-0 text-brand-600" />{h}</li>
                ))}
              </ul>
            </section>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm">
            {[
              ['Dosage form', p.form],
              ['Pack', p.pack],
              ['Dosage', p.dosage],
              ['Usage', p.usage],
              ['Flavour', p.flavour],
              ['Marketed by', p.marketedBy],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="bg-white p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{k}</dt>
                <dd className="mt-1 font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${COMPANY.whatsapp}?text=${enquiry}`} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><WhatsAppIcon /> Enquire on WhatsApp</a>
            <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="btn btn-ghost"><PhoneIcon /> Call {COMPANY.phones[0]}</a>
            <Link to={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-ghost">Request samples</Link>
          </div>

          {ingredients.length > 0 && (
            <p className="mt-8 text-sm text-ink-soft">
              Other brands by molecule:{' '}
              {ingredients.map((i, n) => (
                <span key={i.slug}>{n > 0 && ', '}<Link to={`/compositions/${i.slug}`} className="font-semibold text-brand-700 hover:underline">{i.name}</Link></span>
              ))}
            </p>
          )}

          <p className="mt-8 rounded-2xl bg-mist p-4 text-xs leading-relaxed text-ink-soft">
            For the use of a registered medical practitioner, hospital or laboratory only. Information shown is as printed on the product
            brochure; refer to the package insert for complete prescribing information, contraindications and warnings.
          </p>
        </div>
      </article>

      <section className="card mt-16 p-6 md:p-10" aria-labelledby="fb">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Doctors’ feedback</p>
            <h2 id="fb" className="mt-2 font-display text-3xl font-semibold">Rate {p.name}</h2>
            <p className="mt-3 text-ink-soft">Prescribed {p.name}? Share your rating and clinical experience directly with our medical team.</p>
          </div>
          <FeedbackForm product={p} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-3xl font-semibold">Related products</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </div>
        </section>
      )}

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={`${p.name} brochure page`} className="fixed inset-0 z-50 grid place-items-center bg-ink/90 p-4" onClick={() => setZoom(false)}>
          <img src={imageFor(p)} alt={`${p.name} brochure page`} className="max-h-[92vh] w-auto max-w-full rounded-xl" />
          <button className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-semibold" onClick={() => setZoom(false)}>Close</button>
        </div>
      )}
    </div>
  );
}
