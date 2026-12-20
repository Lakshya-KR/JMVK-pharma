'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminNav({ items }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="no-scrollbar -mx-[1.125rem] -my-3 flex gap-2.5 overflow-x-auto px-[1.125rem] py-3 sm:mx-0 sm:px-0">
      {items.map(({ href, label, count }) => {
        const on = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={on ? 'page' : undefined} className="chip">
            {label}
            {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1.5 text-[0.65rem] font-bold text-white">{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
