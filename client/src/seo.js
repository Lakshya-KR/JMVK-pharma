import {
  PRODUCTS, CATEGORIES, COMPANY, categoryById, productBySlug, ingredientIndex,
  imageFor, compositionText,
} from './data/products';

// Public origin of the website, used for canonical URLs, Open Graph and the
// sitemap. Set VITE_SITE_URL in client/.env to the real domain before deploying.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://jmvkpharma.com').replace(/\/$/, '');
const SITE_NAME = 'JMVK Pharma';
const abs = (path) => `${SITE_URL}${path}`;

const organization = {
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: COMPANY.legalName,
  alternateName: COMPANY.name,
  url: abs('/'),
  logo: abs('/logo.svg'),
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
  contactPoint: COMPANY.phones.map((telephone) => ({
    '@type': 'ContactPoint', telephone, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'],
  })),
};

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: abs(path),
  })),
});

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': [organization, ...nodes] });

const clip = (s, n = 158) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

const productJsonLd = (p) => ({
  '@type': 'Drug',
  '@id': abs(`/products/${p.slug}#drug`),
  name: p.name,
  url: abs(`/products/${p.slug}`),
  image: abs(imageFor(p)),
  description: `${p.generic}. ${p.indications.join(', ')}.`,
  nonProprietaryName: compositionText(p),
  dosageForm: p.form,
  activeIngredient: p.composition.map((c) => `${c.ingredient} ${c.strength}`).join('; '),
  isAvailableGenerically: false,
  prescriptionStatus: p.nutraceutical ? 'OTC' : 'PrescriptionOnly',
  manufacturer: { '@type': 'Organization', name: p.marketedBy },
  brand: { '@type': 'Brand', name: p.name },
  category: categoryById[p.category].name,
  ...(p.dosage ? { doseSchedule: { '@type': 'DoseSchedule', frequency: p.dosage } } : {}),
  indication: p.indications.map((name) => ({ '@type': 'MedicalIndication', name })),
});

export function getRouteMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const parts = path.split('/').filter(Boolean);

  if (path === '/') {
    return {
      title: `${SITE_NAME} — Pharmaceutical Products, Compositions & Brochure`,
      description: `Browse ${PRODUCTS.length} pharmaceutical brands from JMVK Pharma & Biovintis Pharma: respules, antibiotics, PPIs, vitamins, paediatric drops and syrups. Search by brand, salt or indication.`,
      jsonLd: graph(
        {
          '@type': 'WebSite', '@id': abs('/#website'), url: abs('/'), name: SITE_NAME, publisher: { '@id': abs('/#organization') },
          potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: abs('/products?q={search_term_string}') }, 'query-input': 'required name=search_term_string' },
        },
      ),
    };
  }

  if (path === '/products') {
    return {
      title: `All Products — ${PRODUCTS.length} Brands with Composition | ${SITE_NAME}`,
      description: 'Complete JMVK Pharma product list with composition, strength, dosage form and indications. Filter by therapy area or dosage form, or search by salt name.',
      jsonLd: graph(
        breadcrumb([['Home', '/'], ['Products', '/products']]),
        {
          '@type': 'ItemList', name: 'JMVK Pharma product catalogue', numberOfItems: PRODUCTS.length,
          itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/products/${p.slug}`), name: p.name })),
        },
      ),
    };
  }

  if (parts[0] === 'products' && parts[1]) {
    const p = productBySlug[parts[1]];
    if (!p) return notFound();
    const comp = p.composition.map((c) => `${c.ingredient.replace(/\s*\(.*?\)/g, '')} ${c.strength}`).join(' + ');
    return {
      title: clip(`${p.name} ${p.form} — ${compositionText(p)} | Composition & Uses`, 70),
      description: clip(`${p.name} (${p.generic}) by ${p.marketedBy}. Composition: ${comp}. Indicated in ${p.indications.join(', ')}.${p.pack ? ` Pack: ${p.pack}.` : ''}`),
      image: imageFor(p),
      type: 'product',
      jsonLd: graph(
        breadcrumb([['Home', '/'], ['Products', '/products'], [categoryById[p.category].name, `/therapy/${p.category}`], [p.name, `/products/${p.slug}`]]),
        productJsonLd(p),
      ),
    };
  }

  if (parts[0] === 'therapy' && parts[1]) {
    const c = categoryById[parts[1]];
    if (!c) return notFound();
    const list = PRODUCTS.filter((p) => p.category === c.id);
    return {
      title: `${c.name} Products — Brands & Compositions | ${SITE_NAME}`,
      description: clip(`${c.name} range from JMVK Pharma: ${list.map((p) => p.name).join(', ')}. ${c.blurb}`),
      jsonLd: graph(
        breadcrumb([['Home', '/'], ['Products', '/products'], [c.name, `/therapy/${c.id}`]]),
        { '@type': 'ItemList', name: c.name, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/products/${p.slug}`), name: p.name })) },
      ),
    };
  }

  if (path === '/compositions') {
    return {
      title: `Composition (Salt) Index A–Z | ${SITE_NAME}`,
      description: `Find JMVK Pharma brands by molecule: ${ingredientIndex.slice(0, 12).map((i) => i.name).join(', ')} and ${ingredientIndex.length - 12} more ingredients.`,
      jsonLd: graph(breadcrumb([['Home', '/'], ['Composition index', '/compositions']])),
    };
  }

  if (parts[0] === 'compositions' && parts[1]) {
    const ing = ingredientIndex.find((i) => i.slug === parts[1]);
    if (!ing) return notFound();
    const names = ing.products.map((s) => productBySlug[s].name);
    return {
      title: clip(`${ing.name} Brands — ${names.join(', ')} | ${SITE_NAME}`, 70),
      description: clip(`JMVK Pharma brands containing ${ing.name}: ${names.join(', ')}. See full composition, strength, dosage form and indications.`),
      jsonLd: graph(breadcrumb([['Home', '/'], ['Composition index', '/compositions'], [ing.name, `/compositions/${ing.slug}`]])),
    };
  }

  if (path === '/brochure') {
    return {
      title: `Product Brochure 2026 — Visual Aid for Doctors | ${SITE_NAME}`,
      description: `Digital product brochure (visual aid) with all ${PRODUCTS.length} JMVK Pharma & Biovintis Pharma brands — composition, indications and pack details, page by page.`,
      image: imageFor(PRODUCTS[0]),
      jsonLd: graph(breadcrumb([['Home', '/'], ['Brochure', '/brochure']])),
    };
  }

  if (path === '/about') {
    return {
      title: `About Us | ${SITE_NAME}`,
      description: 'JMVK Pharma markets quality-assured formulations across respiratory, anti-infective, gastro, pain, nutrition and liver care — in association with Biovintis Pharma Pvt Ltd, Haridwar.',
      jsonLd: graph(breadcrumb([['Home', '/'], ['About', '/about']])),
    };
  }

  if (path === '/contact') {
    return {
      title: `Contact, Samples & Distribution Enquiries | ${SITE_NAME}`,
      description: `Contact JMVK Pharma, New Delhi: ${COMPANY.phones.join(', ')} · ${COMPANY.email}. Request product literature, samples or distribution / franchise information.`,
      jsonLd: graph(breadcrumb([['Home', '/'], ['Contact', '/contact']])),
    };
  }

  if (path === '/career') {
    return { title: `Careers | ${SITE_NAME}`, description: 'Join JMVK Pharma — medical representative, sales and distribution opportunities across India.' };
  }

  if (['/login', '/register'].includes(path) || parts[0] === 'admin') {
    return { title: `Account | ${SITE_NAME}`, description: 'JMVK Pharma partner account.', noindex: true };
  }

  return notFound();
}

function notFound() {
  return { title: `Page not found | ${SITE_NAME}`, description: 'The page you are looking for does not exist.', noindex: true, notFound: true };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Serialises meta for the static prerenderer (server side).
export function renderHead(pathname) {
  const m = getRouteMeta(pathname);
  const canonical = abs(pathname === '/' ? '/' : pathname.replace(/\/+$/, ''));
  const image = abs(m.image || '/og-image.jpg');
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    m.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    m.notFound ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${m.type === 'product' ? 'product' : 'website'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:locale" content="en_IN" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    m.jsonLd ? `<script type="application/ld+json">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>` : '',
  ];
  return tags.filter(Boolean).join('\n    ');
}

export const PRERENDER_ROUTES = [
  '/', '/products', '/brochure', '/compositions', '/about', '/contact',
  ...CATEGORIES.map((c) => `/therapy/${c.id}`),
  ...PRODUCTS.map((p) => `/products/${p.slug}`),
  ...ingredientIndex.map((i) => `/compositions/${i.slug}`),
];
