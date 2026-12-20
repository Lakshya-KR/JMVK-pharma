import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TabBar from '@/components/TabBar';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <>
    <Header />
    <main id="main" className="wrap py-24 text-center md:py-32">
      <p className="kicker">Error 404</p>
      <h1 className="display mt-3 text-5xl md:text-8xl">Page not found</h1>
      <p className="mt-4 text-ink-2">The page may have moved. Try the product catalogue instead.</p>
      <div className="mt-8 flex flex-col justify-center gap-2 min-[420px]:flex-row">
        <Link href="/products" className="btn btn-brand">Browse products</Link>
        <Link href="/" className="btn btn-line">Go home</Link>
      </div>
    </main>
    <Footer />
    <TabBar />
    </>
  );
}
