export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Biovintis Pharma: Product Catalogue',
    short_name: 'Biovintis',
    description: 'Search Biovintis Pharma brands by brand, salt or indication. A division of JMVK Pharma Pvt Ltd.',
    start_url: '/',
    display: 'standalone',
    background_color: '#e8f0ea',
    theme_color: '#e8f0ea',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
    shortcuts: [
      { name: 'Search products', url: '/products' },
      { name: 'Brochure', url: '/brochure' },
    ],
  };
}
