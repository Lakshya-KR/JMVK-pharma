'use client';

import Link from 'next/link';
import { SearchIcon } from './Icons';

const open = () => window.dispatchEvent(new Event('jmvk:search'));

export default function SearchTrigger({ chips = [] }) {
  return (
    <div>
      <button
        onClick={open}
        className="flex h-14 w-full items-center gap-3 rounded-full bg-surface pl-5 pr-2 text-left shadow-[var(--shadow-clay)] transition-shadow hover:shadow-[var(--shadow-lift)] active:shadow-[var(--shadow-clay-pressed)] md:h-16 md:max-w-xl md:pl-6"
      >
        <SearchIcon className="shrink-0 text-ink-3" />
        <span className="flex-1 truncate text-ink-3 md:text-[1.05rem]"><span className="sm:hidden">Brand, salt or indication</span><span className="hidden sm:inline">Search brand, salt or indication</span></span>
        <span className="btn btn-brand btn-sm hidden min-[380px]:inline-flex md:min-h-12 md:px-6">Search</span>
      </button>
      {chips.length > 0 && (
        <div className="no-scrollbar -mx-[1.125rem] mt-2 flex gap-2.5 overflow-x-auto px-[1.125rem] py-3 sm:mx-0 sm:flex-wrap sm:px-0">
          {chips.map((c) => (
            <Link key={c} href={`/products?q=${encodeURIComponent(c)}`} className="chip shrink-0">{c}</Link>
          ))}
        </div>
      )}
    </div>
  );
}
