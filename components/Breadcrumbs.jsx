import Link from 'next/link';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="no-scrollbar -mx-1 overflow-x-auto px-1 text-[0.8125rem] text-ink-3">
      <ol className="flex items-center gap-1.5 whitespace-nowrap">
        {items.map(([label, href], i) => (
          <li key={href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1
              ? <span aria-current="page" className="font-medium text-ink">{label}</span>
              : <Link href={href} className="hover:text-ink">{label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
