import Link from 'next/link';

export default function StatusTabs({ base, current, tabs }) {
  return (
    <nav aria-label="Filter" className="no-scrollbar -mx-[1.125rem] -my-3 mt-3 flex gap-2.5 overflow-x-auto px-[1.125rem] py-3 sm:mx-0 sm:px-0">
      {tabs.map(([value, label, count]) => (
        <Link key={value} href={`${base}?status=${value}`} aria-current={current === value ? 'page' : undefined} className="chip">
          {label}<span className="font-mono text-[0.7rem] text-ink-3">{count}</span>
        </Link>
      ))}
    </nav>
  );
}
