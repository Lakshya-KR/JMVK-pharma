import { COMPANY } from './products';

// Public origin of the website: canonical URLs, Open Graph and sitemap.
// Set NEXT_PUBLIC_SITE_URL in client/.env.local (or the host's env settings).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biovintispharma.com').replace(/\/$/, '');
export const SITE_NAME = 'Biovintis Pharma';
export const abs = (path) => `${SITE_URL}${path}`;

export const clip = (s, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

export function pageMeta({ title, description, path, image, imageAlt, imageSize, type = 'website', noindex = false }) {
  const ogImage = { url: image || '/og-image.jpg', ...(imageSize || (image ? {} : { width: 1200, height: 630 })), ...(imageAlt ? { alt: imageAlt } : {}) };
  return {
    title,
    description,
    alternates: path ? { canonical: path } : undefined,
    // Only set when needed: an explicit `robots: undefined` would drop the layout's robots tag.
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title, description, url: path, type, siteName: SITE_NAME, locale: 'en_IN', images: [ogImage] },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}

// Search Console / Bing Webmaster ownership tags, emitted only when the env vars are set.
export const verificationMeta = (() => {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;
  if (!google && !bing && !yandex) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
  };
})();

export const organizationLd = {
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: COMPANY.legalName,
  alternateName: [COMPANY.name, 'Biovintis', 'Biovintis Pharma Private Limited'],
  description: `${COMPANY.legalName}, ${COMPANY.divisionOf}: pharmaceutical and nutraceutical brands for Indian prescribers.`,
  slogan: COMPANY.tagline,
  url: abs('/'),
  logo: { '@type': 'ImageObject', url: abs('/logo-white.png'), width: 781, height: 305 },
  image: abs('/og-image.jpg'),
  email: COMPANY.email,
  telephone: COMPANY.phones[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.hqAddress.street,
    addressLocality: COMPANY.hqAddress.locality,
    addressRegion: COMPANY.hqAddress.region,
    postalCode: COMPANY.hqAddress.postalCode,
    addressCountry: COMPANY.hqAddress.country,
  },
  location: {
    '@type': 'Place',
    name: `${COMPANY.legalName}, Haridwar`,
    address: { '@type': 'PostalAddress', streetAddress: 'Plot-14, Sector-11, IIE SIDCUL', addressLocality: 'Haridwar', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
  },
  parentOrganization: {
    '@type': 'Organization',
    '@id': abs('/#parent'),
    name: COMPANY.parent.legalName,
    alternateName: COMPANY.parent.name,
  },
  contactPoint: COMPANY.phones.map((telephone) => ({
    '@type': 'ContactPoint', telephone, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'],
  })),
};

export const breadcrumbLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const itemListLd = (name, products) => ({
  '@type': 'ItemList',
  name,
  numberOfItems: products.length,
  itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/products/${p.slug}`), name: p.name })),
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });
