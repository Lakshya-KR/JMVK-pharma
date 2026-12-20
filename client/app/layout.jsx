import { Bricolage_Grotesque, Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TabBar from '@/components/TabBar';
import JsonLd from '@/components/JsonLd';
import { PRODUCTS } from '@/lib/products';
import { SITE_NAME, SITE_URL, abs, graph, organizationLd, verificationMeta } from '@/lib/site';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });
const queensides = localFont({ src: './fonts/Queensides.ttf', variable: '--font-queensides', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Pharmaceutical Products, Compositions & Brochure`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `Browse ${PRODUCTS.length} pharmaceutical brands from Biovintis Pharma Pvt Ltd, a division of JMVK Pharma Pvt Ltd, with exact salt composition, strength, indications and pack size.`,
  applicationName: SITE_NAME,
  icons: { icon: [{ url: '/favicon-48.png', sizes: '48x48', type: 'image/png' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  formatDetection: { telephone: false },
  openGraph: { siteName: SITE_NAME, locale: 'en_IN', type: 'website', images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  ...(verificationMeta ? { verification: verificationMeta } : {}),
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#e8f0ea',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${bricolage.variable} ${geistMono.variable} ${queensides.variable}`}>
      <body className="min-h-dvh">
        <JsonLd
          data={graph(organizationLd, {
            '@type': 'WebSite',
            '@id': abs('/#website'),
            url: abs('/'),
            name: SITE_NAME,
            publisher: { '@id': abs('/#organization') },
            potentialAction: {
              '@type': 'SearchAction',
              target: { '@type': 'EntryPoint', urlTemplate: abs('/products?q={search_term_string}') },
              'query-input': 'required name=search_term_string',
            },
          })}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <TabBar />
      </body>
    </html>
  );
}
