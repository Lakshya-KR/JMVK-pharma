'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchPanel from './SearchPanel';
import { PhoneIcon, SearchIcon } from './Icons';
import { COMPANY } from '@/lib/products';

const NAV = [
  ['/products', 'Products'],
  ['/compositions', 'Salt index'],
  ['/brochure', 'Brochure'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef(null);
  // Focus synchronously so mobile keyboards open on the same tap.
  const show = () => { setOpen(true); inputRef.current?.focus(); };
  const pathname = usePathname();

  useEffect(() => {
    const onOpen = () => show();
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); show(); }
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); show(); }
    };
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('jmvk:search', onOpen);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('jmvk:search', onOpen);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className={`no-print sticky top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow] duration-200 ${scrolled ? 'bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-paper'}`}>
        <div className="wrap flex h-14 items-center gap-3 md:h-[4.5rem]">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="JMVK Pharma — home">
            <img src="/logo.svg" alt="" width="36" height="36" className="h-9 w-9 rounded-[0.7rem] shadow-[inset_0_0_0_1px_var(--color-line)]" />
            <span className="leading-none">
              <span className="block font-brand text-[1.3rem] italic tracking-wide md:text-[1.45rem]">JMVK Pharma</span>
              <span className="mt-0.5 hidden font-mono text-[0.58rem] uppercase tracking-[0.18em] text-brand sm:block">Caring · Committed · For life</span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-6 hidden items-center gap-1 md:flex">
            {NAV.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${isActive(href) ? 'bg-ink text-white' : 'text-ink-2 hover:text-ink'}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <button
            onClick={show}
            className="ml-auto hidden h-11 w-64 items-center gap-2.5 rounded-full bg-surface px-4 text-left text-sm text-ink-3 shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[inset_0_0_0_1px_var(--color-ink-3)] lg:flex"
          >
            <SearchIcon width="18" height="18" />
            <span className="flex-1">Search brand or salt…</span>
            <kbd className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-[0.65rem] text-ink-2">⌘K</kbd>
          </button>

          <button onClick={show} className="ml-auto grid h-11 w-11 place-items-center rounded-full bg-surface shadow-[inset_0_0_0_1px_var(--color-line)] lg:hidden" aria-label="Search products">
            <SearchIcon />
          </button>
          <a href={`tel:${COMPANY.phones[0].replace(/\s/g, '')}`} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white md:hidden" aria-label={`Call ${COMPANY.phones[0]}`}>
            <PhoneIcon />
          </a>
          <Link href="/contact" className="btn btn-brand btn-sm hidden md:inline-flex">Request samples</Link>
        </div>
      </header>
      <SearchPanel open={open} onClose={() => { setOpen(false); inputRef.current?.blur(); }} inputRef={inputRef} />
    </>
  );
}
