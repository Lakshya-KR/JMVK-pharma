import { Link } from 'react-router-dom';

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map(([label, to], i) => (
          <li key={to} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className="text-ink-soft/50">/</span>}
            {i === items.length - 1
              ? <span aria-current="page" className="font-semibold text-ink">{label}</span>
              : <Link to={to} className="hover:text-brand-700">{label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
