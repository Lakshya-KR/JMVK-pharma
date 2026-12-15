export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'JMVK Pharma — Product Catalogue',
    short_name: 'JMVK Pharma',
    description: 'Search JMVK Pharma brands by brand, salt or indication.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f4ee',
    theme_color: '#0f211b',
    icons: [{ src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' }],
    shortcuts: [
      { name: 'Search products', url: '/products' },
      { name: 'Brochure', url: '/brochure' },
    ],
  };
}
