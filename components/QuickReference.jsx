import Link from 'next/link';

const strength = (s) => (s && s !== 'As per label' && s !== '—' ? ` ${s}` : '');

// Crawlable brand → composition reference. Stacked cards on phones, table on desktop.
export default function QuickReference({ products, title = 'Quick reference — brand & composition' }) {
  return (
    <section className="mt-16 md:mt-24">
      <h2 className="display text-[1.64rem] md:text-4xl">{title}</h2>
      <ul className="clay-list mt-6 md:hidden">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/products/${p.slug}`} className="block px-4 py-3.5 active:bg-paper">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-brand-deep">{p.name}</span>
                <span className="tag shrink-0 bg-sea-soft text-sea">{p.form}</span>
              </span>
              <span className="mt-1 block text-sm leading-snug text-ink-2">{p.composition.map((c) => `${c.ingredient}${strength(c.strength)}`).join(' + ')}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="clay-list mt-8 hidden md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand-soft/60 font-bold text-[0.68rem] uppercase tracking-[0.06em] text-brand-deep">
            <tr><th className="px-5 py-3 font-medium">Brand</th><th className="px-5 py-3 font-medium">Form</th><th className="px-5 py-3 font-medium">Composition</th><th className="px-5 py-3 font-medium">Indications</th></tr>
          </thead>
          <tbody className="hairlines">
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
