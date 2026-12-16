import Link from 'next/link';

const strength = (s) => (s && s !== 'As per label' && s !== '—' ? ` ${s}` : '');

// Crawlable brand → composition reference. Stacked cards on phones, table on desktop.
export default function QuickReference({ products, title = 'Quick reference — brand & composition' }) {
  return (
    <section className="mt-16 md:mt-24">
      <h2 className="display text-[1.64rem] md:text-4xl">{title}</h2>
      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line md:hidden">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} className="block px-4 py-3.5 active:bg-mist">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{p.name}</span>
                <span className="font-bold text-[0.68rem] uppercase text-ink-3">{p.form}</span>
              </span>
              <span className="mt-1 block text-sm leading-snug text-ink-2">{p.composition.map((c) => `${c.ingredient}${strength(c.strength)}`).join(' + ')}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 hidden overflow-hidden rounded-[var(--radius-card)] bg-surface ring-1 ring-line md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-mist font-bold text-[0.68rem] uppercase tracking-[0.06em] text-ink-3">
            <tr><th className="px-5 py-3 font-medium">Brand</th><th className="px-5 py-3 font-medium">Form</th><th className="px-5 py-3 font-medium">Composition</th><th className="px-5 py-3 font-medium">Indications</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => (
              <tr key={p.slug} className="align-top hover:bg-paper">
                <td className="px-5 py-3.5 font-semibold"><Link href={`/products/${p.slug}`} className="text-brand hover:underline">{p.name}</Link></td>
                <td className="px-5 py-3.5 text-ink-2">{p.form}</td>
                <td className="px-5 py-3.5">{p.composition.map((c) => `${c.ingredient}${strength(c.strength)}`).join(' + ')}</td>
                <td className="px-5 py-3.5 text-ink-2">{p.indications.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
