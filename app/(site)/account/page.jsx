import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BookOpen, Download, MessageCircle } from 'lucide-react';
import LogoutButton from '@/components/LogoutButton';
import { currentUser } from '@/lib/auth';
import { hasDatabase } from '@/lib/db';
import { COMPANY } from '@/lib/products';

export const metadata = { title: 'Partner account', robots: { index: false, follow: false } };

export default async function Account() {
  const user = hasDatabase ? await currentUser() : null;
  if (!user) redirect('/login');
  if (user.role === 'admin') redirect('/admin');
  return (
    <div className="wrap max-w-3xl pt-6 md:pt-12">
      <p className="kicker">Partner account</p>
      <h1 className="display mt-2 text-[2.1rem] md:text-5xl">Welcome, {user.name.split(' ')[0]}</h1>
      <p className="mt-2 text-ink-2">{user.company || 'Registered partner'} · {user.email}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Link href="/brochure" className="card flex items-center gap-3 p-5 font-semibold"><span className="clay-icon"><BookOpen size={22} aria-hidden="true" /></span>Digital brochure</Link>
        <a href="/biovintis-pharma-product-brochure-2026.pdf" download className="card flex items-center gap-3 p-5 font-semibold"><span className="clay-icon"><Download size={22} aria-hidden="true" /></span>Brochure PDF</a>
        <a href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello Biovintis Pharma, this is ${user.name}${user.company ? ` (${user.company})` : ''}. I would like to place an order / enquiry.`)}`} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-3 p-5 font-semibold"><span className="clay-icon"><MessageCircle size={22} aria-hidden="true" /></span>Order on WhatsApp</a>
      </div>
      <div className="mt-8"><LogoutButton /></div>
    </div>
  );
}
