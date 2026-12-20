import Link from 'next/link';
import { COMPANY } from '@/lib/products';

// Biovintis lockup: the leaf-and-capsule mark from the brochure logo, the
// name set like the printed logo, and the parent-company line.
export default function Logo({ dark = false, compact = false, asLink = true }) {
  const body = (
    <>
      <img src="/icon-192.png" alt="" width="40" height="40" className="h-10 w-10 shrink-0 rounded-[0.9rem] bg-white p-0.5 shadow-[var(--shadow-clay-sm)]" />
      <span className="leading-none">
        <span className={`block font-display text-[1.28rem] font-extrabold uppercase tracking-[0.02em] ${dark ? 'text-white' : 'text-ink'}`}>Biovintis</span>
        <span className={`mt-1 block text-[0.6rem] font-semibold tracking-[0.04em] ${dark ? 'text-white/60' : 'text-ink-3'} ${compact ? 'hidden min-[380px]:block' : ''}`}>
          {COMPANY.division}
        </span>
      </span>
    </>
  );
  if (!asLink) return <span className="flex items-center gap-2.5">{body}</span>;
  return (
    <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label={`${COMPANY.legalName}, ${COMPANY.divisionOf}: home`}>
      {body}
    </Link>
  );
}
