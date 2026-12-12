import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';
import { CloseIcon, MenuIcon, PhoneIcon, SearchIcon } from './Icons';
import { COMPANY } from '../data/products';

const NAV = [
  { to: '/products', label: 'Products' },
  { to: '/compositions', label: 'Composition Index' },
  { to: '/brochure', label: 'Brochure' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    try {
      if (localStorage.getItem('token')) setUser(JSON.parse(localStorage.getItem('user') || '{}'));
    } catch { /* ignore */ }
  }, [pathname]);

  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : '/products');
    setQ('');
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const linkCls = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-[0.9rem] font-semibold transition-colors ${isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:text-ink'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="hidden bg-ink text-white/80 md:block">
        <div className="container-site flex h-9 items-center justify-between text-xs">
          <p>Product information intended for registered medical practitioners & healthcare professionals.</p>
          <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-200">
            <PhoneIcon width="14" height="14" /> {COMPANY.phones[0]}
          </a>
        </div>
      </div>
      <div className="container-site flex h-[4.25rem] items-center gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="JMVK Pharma home">
          <img src={logo} alt="" width="40" height="40" className="h-10 w-10 rounded-xl" />
          <span className="leading-none">
            <span className="block font-brand text-[1.35rem] font-bold italic tracking-wide text-ink">JMVK Pharma</span>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-brand-600">Caring · Committed · For Life</span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} className={linkCls}>{n.label}</NavLink>)}
        </nav>

        <form onSubmit={submit} role="search" className="ml-auto hidden md:block">
          <label className="relative block">
            <span className="sr-only">Search products by brand, salt or indication</span>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" width="18" height="18" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search brand, salt, indication…"
              className="input w-60 !rounded-full !py-2 pl-10 text-sm xl:w-72"
            />
          </label>
        </form>

        {user?.role === 'admin' ? (
          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/admin" className="btn btn-ghost !py-2 text-sm">Admin</Link>
            <button onClick={logout} className="text-sm font-semibold text-ink-soft hover:text-ink">Logout</button>
          </div>
        ) : user ? (
          <button onClick={logout} className="hidden text-sm font-semibold text-ink-soft hover:text-ink lg:block">Logout</button>
        ) : (
          <Link to="/contact" className="btn btn-primary hidden !py-2.5 text-sm lg:inline-flex">Request samples</Link>
        )}

        <button
          className="ml-auto rounded-xl p-2 text-ink md:ml-0 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-paper lg:hidden">
          <div className="container-site flex flex-col gap-1 py-4">
            <form onSubmit={submit} role="search" className="mb-2 md:hidden">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brand, salt, indication…" className="input" aria-label="Search products" />
            </form>
            {NAV.map((n) => <NavLink key={n.to} to={n.to} className={linkCls}>{n.label}</NavLink>)}
            <NavLink to="/career" className={linkCls}>Careers</NavLink>
            {user ? (
              <button onClick={logout} className="px-3.5 py-2 text-left text-sm font-semibold text-ink-soft">Logout</button>
            ) : (
              <NavLink to="/login" className={linkCls}>Partner login</NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
