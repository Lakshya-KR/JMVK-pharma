'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookIcon, ChatIcon, GridIcon, HomeIcon, SearchIcon } from './Icons';

const TABS = [
  ['/', 'Home', HomeIcon],
  ['/products', 'Products', GridIcon],
  [null, 'Search', SearchIcon],
  ['/brochure', 'Brochure', BookIcon],
  ['/contact', 'Contact', ChatIcon],
];

// Thumb-reach navigation for phones. Hidden from md up.
export default function TabBar() {
  const pathname = usePathname();
  const active = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href) || (href === '/products' && /^\/(therapy|compositions)/.test(pathname)));

  return (
    <nav aria-label="Primary" className="no-print fixed inset-x-3 bottom-[calc(0.6rem+env(safe-area-inset-bottom))] z-40 rounded-[1.6rem] bg-surface/95 shadow-[var(--shadow-clay)] backdrop-blur-xl md:hidden">
      <ul className="mx-auto grid h-[4.1rem] max-w-md grid-cols-5 px-1">
        {TABS.map(([href, label, Icon]) => {
          const on = href && active(href);
          const cls = `flex h-full flex-col items-center justify-center gap-1 text-[0.66rem] font-semibold transition-colors ${on ? 'text-brand-deep' : 'text-ink-3'}`;
          return (
            <li key={label}>
              {href ? (
                <Link href={href} aria-current={on ? 'page' : undefined} className={cls}>
                  <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${on ? 'bg-brand-soft shadow-[var(--shadow-clay-pressed)]' : ''}`}><Icon /></span>
                  {label}
                </Link>
              ) : (
                <button onClick={() => window.dispatchEvent(new Event('jmvk:search'))} className={`${cls} w-full`}>
                  <span className="btn-brand -mt-1 grid h-9 w-12 place-items-center rounded-full text-white"><Icon width="19" height="19" /></span>
                  {label}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
