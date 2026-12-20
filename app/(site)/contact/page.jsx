import { Suspense } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { ContactForm } from '@/components/Forms';
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/Icons';
import { COMPANY } from '@/lib/products';
import { breadcrumbLd, graph, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Contact, Samples & Distribution Enquiries',
  description: `Contact Biovintis Pharma (a division of JMVK Pharma Pvt Ltd), New Delhi: ${COMPANY.phones.join(', ')} · ${COMPANY.email}. Request product literature, samples or distribution / franchise information.`,
  path: '/contact',
});

export default function ContactPage() {
  const a = COMPANY.hqAddress;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Mohan Garden, Uttam Nagar, New Delhi ${a.postalCode}`)}`;
  return (
    <div className="wrap pt-5 md:pt-10">
      <JsonLd data={graph(breadcrumbLd([['Home', '/'], ['Contact', '/contact']]))} />
      <Breadcrumbs items={[['Home', '/'], ['Contact', '/contact']]} />
      <header className="mt-5 max-w-2xl md:mt-8">
        <p className="kicker">Get in touch</p>
        <h1 className="display mt-2 text-[2.38rem] md:text-6xl">Samples, literature & distribution</h1>
      </header>

      {/* Quick actions first on phones */}
      <div className="mt-6 grid grid-cols-2 gap-2 md:hidden">
        <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-brand"><WhatsAppIcon /> WhatsApp</a>
        <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="btn btn-ink"><PhoneIcon /> Call now</a>
      </div>

      <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-[1.45fr_1fr] lg:gap-10">
        <div className="card p-5 md:p-10">
          <h2 className="text-lg font-semibold">Send an enquiry</h2>
          <p className="mt-1 text-sm text-ink-2">Doctors can request literature and samples; stockists can ask about territories.</p>
          <div className="mt-6">
            <Suspense fallback={null}><ContactForm /></Suspense>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="clay-dark rounded-[1.75rem] p-6 md:p-8">
            <h2 className="display text-3xl text-white">Corporate office</h2>
            <p className="mt-1 text-sm text-white/60">{COMPANY.parent.legalName}</p>
            <address className="mt-5 space-y-4 text-sm not-italic">
              <p className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-brand-bright" />{a.street}, {a.locality} – {a.postalCode}</p>
              {COMPANY.phones.map((p) => <p key={p} className="flex gap-3"><PhoneIcon className="shrink-0 text-brand-bright" /><a href={`tel:${p.replace(/\s/g, '')}`} className="-my-2 py-2 hover:text-white">{p}</a></p>)}
              <p className="flex gap-3"><MailIcon className="shrink-0 text-brand-bright" /><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white">{COMPANY.email}</a></p>
            </address>
            <a href={map} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-glass mt-6">Open in Google Maps</a>
          </div>
          <div className="card p-6 md:p-8">
            <h2 className="font-semibold">Business hours</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {[['Mon – Fri', '9:00 AM – 6:00 PM'], ['Saturday', '9:00 AM – 1:00 PM'], ['Sunday', 'Closed']].map(([d, t]) => (
                <div key={d} className="flex justify-between gap-4"><dt className="text-ink-2">{d}</dt><dd className="font-mono text-[0.8rem]">{t}</dd></div>
              ))}
            </dl>
            <h2 className="mt-6 font-semibold">{COMPANY.legalName}</h2>
            <p className="mt-2 text-sm text-ink-2">{COMPANY.division}<br />{COMPANY.plantAddress}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
