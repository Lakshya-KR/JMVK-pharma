import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { CATEGORIES, COMPANY } from '../data/products';
import { MailIcon, PhoneIcon, PinIcon } from './Icons';

export default function Footer() {
  const a = COMPANY.hqAddress;
  return (
    <footer className="mt-24 bg-ink text-white/75">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="" width="44" height="44" className="h-11 w-11 rounded-xl bg-white p-0.5" />
            <span className="font-brand text-2xl font-bold italic text-white">JMVK Pharma</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Quality formulations for respiratory, anti-infective, gastro, pain, nutrition and liver care —
            marketed in association with {COMPANY.partner}, Haridwar.
          </p>
          <p className="mt-6 text-xs text-white/50">
            Product information on this website is intended for registered medical practitioners and is not a substitute for professional medical advice.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Therapy areas</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}><Link to={`/therapy/${c.id}`} className="hover:text-white">{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/products" className="hover:text-white">All products</Link></li>
            <li><Link to="/compositions" className="hover:text-white">Composition index</Link></li>
            <li><Link to="/brochure" className="hover:text-white">Product brochure</Link></li>
            <li><Link to="/about" className="hover:text-white">About us</Link></li>
            <li><Link to="/career" className="hover:text-white">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact & samples</Link></li>
            <li><Link to="/login" className="hover:text-white">Partner login</Link></li>
          </ul>
        </div>

        <address className="not-italic">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">Reach us</h2>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-3"><PinIcon className="mt-0.5 shrink-0 text-brand-400" /><span>{a.street}, {a.locality} {a.postalCode}</span></li>
            {COMPANY.phones.map((p) => (
              <li key={p} className="flex gap-3"><PhoneIcon className="shrink-0 text-brand-400" /><a href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-white">{p}</a></li>
            ))}
            <li className="flex gap-3"><MailIcon className="shrink-0 text-brand-400" /><a href={`mailto:${COMPANY.email}`} className="break-all hover:text-white">{COMPANY.email}</a></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</p>
          <p>Brands shown are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
