import { CATALOGUE_UPDATED, CATEGORIES, PRODUCTS, imageFor, ingredientIndex, productBySlug } from '@/lib/products';
import { abs } from '@/lib/site';

export const dynamic = 'force-static';

// Every indexable route. Login and register are noindex and left out.
// lastModified is the catalogue date (lib/products.js), not the build time,
// so search engines only see a change when the content really changed.
export default function sitemap() {
  const page = (path, priority, extra = {}) => ({ url: abs(path), lastModified: CATALOGUE_UPDATED, changeFrequency: 'monthly', priority, ...extra });
  const images = (list) => ({ images: list.map((p) => abs(imageFor(p))) });
  return [
    page('/', 1),
    page('/products', 0.9),
    page('/brochure', 0.8, images(PRODUCTS)),
    page('/compositions', 0.8),
    ...PRODUCTS.map((p) => page(`/products/${p.slug}`, 0.9, images([p]))),
    ...CATEGORIES.map((c) => page(`/therapy/${c.id}`, 0.7)),
    ...ingredientIndex.map((i) => page(`/compositions/${i.slug}`, 0.6, images(i.products.map((s) => productBySlug[s])))),
    page('/about', 0.5),
    page('/contact', 0.5),
    page('/career', 0.3),
  ];
}
