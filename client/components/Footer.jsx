import Link from 'next/link';
import { CATEGORIES, COMPANY, PRODUCTS } from '@/lib/products';
import { MailIcon, PhoneIcon, PinIcon } from './Icons';
import Logo from './Logo';

export default function Footer() {
  const a = COMPANY.hqAddress;
  return (
    <footer className="site-footer clay-dark no-print mt-20 rounded-t-[2rem] text-white/70 md:mt-28 md:rounded-t-[2.5rem]">
      <div className="wrap py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark asLink={false} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {COMPANY.legalName}, {COMPANY.divisionOf}: {PRODUCTS.length} formulations across respiratory,
              anti-infective, gastro, pain, nutrition and liver care.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="btn btn-sm bg-white text-ink shadow-[var(--shadow-clay-sm)]">Call us</a>
              <a href={`https://wa.me/${COMPANY.whatsapp}`} className="btn btn-sm btn-glass" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:contents">
            <div>
              <h2 className="font-bold text-[0.68rem] uppercase tracking-[0.06em] text-white/60">Therapy areas</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.map((c) => <li key={c.id}><Link href={`/therapy/${c.id}`} className="hover:text-white">{c.short}</Link></li>)}
              </ul>
            </div>
            <div>
              <h2 className="font-bold text-[0.68rem] uppercase tracking-[0.06em] text-white/60">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><Link href="/products" className="hover:text-white">All products</Link></li>
                <li><Link href="/compositions" className="hover:text-white">Salt index A–Z</Link></li>
                <li><Link href="/brochure" className="hover:text-white">Brochure</Link></li>
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/career" className="hover:text-white">Careers</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/login" className="hover:text-white">Partner login</Link></li>
              </ul>
            </div>
          </div>

          <address className="not-italic">
            <h2 className="font-bold text-[0.68rem] uppercase tracking-[0.06em] text-white/60">Corporate office · {COMPANY.parent.name}</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-brand-bright" /><span>{a.street}, {a.locality} {a.postalCode}</span></li>
              {COMPANY.phones.map((p) => (
                <li key={p} className="flex gap-3"><PhoneIcon className="shrink-0 text-brand-bright" /><a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white">{p}</a></li>
              ))}
              <li className="flex gap-3"><MailIcon className="shrink-0 text-brand-bright" /><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white">{COMPANY.email}</a></li>
            </ul>
          </address>
        </div>

        <p className="mt-14 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/55">
          Product information on this website is intended for registered medical practitioners and is not a substitute for professional
          medical advice. © {new Date().getFullYear()} {COMPANY.legalName} ({COMPANY.divisionOf}). Brands shown are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
