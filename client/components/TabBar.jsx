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
    <nav aria-label="Primary" className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/92 backdrop-blur-xl safe-bottom md:hidden">
      <ul className="mx-auto grid h-[4.25rem] max-w-md grid-cols-5">
        {TABS.map(([href, label, Icon]) => {
          const on = href && active(href);
          const cls = `flex h-full flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold tracking-wide transition-colors ${on ? 'text-brand' : 'text-ink-3'}`;
          return (
            <li key={label}>
              {href ? (
                <Link href={href} aria-current={on ? 'page' : undefined} className={cls}>
                  <span className={`grid h-7 w-12 place-items-center rounded-full transition-colors ${on ? 'bg-brand-soft' : ''}`}><Icon /></span>
                  {label}
                </Link>
              ) : (
                <button onClick={() => window.dispatchEvent(new Event('jmvk:search'))} className={`${cls} w-full`}>
                  <span className="grid h-7 w-12 place-items-center rounded-full bg-ink text-white"><Icon width="18" height="18" /></span>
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
