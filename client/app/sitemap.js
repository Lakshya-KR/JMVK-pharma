import { CATEGORIES, PRODUCTS, imageFor, ingredientIndex } from '@/lib/products';
import { abs } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const now = new Date();
  const page = (path, priority, extra = {}) => ({ url: abs(path), lastModified: now, changeFrequency: 'monthly', priority, ...extra });
  return [
    page('/', 1),
    page('/products', 0.9),
    page('/brochure', 0.9),
    page('/compositions', 0.8),
    ...PRODUCTS.map((p) => page(`/products/${p.slug}`, 0.9, { images: [abs(imageFor(p))] })),
    ...CATEGORIES.map((c) => page(`/therapy/${c.id}`, 0.8)),
    ...ingredientIndex.map((i) => page(`/compositions/${i.slug}`, 0.6)),
    page('/about', 0.5),
    page('/contact', 0.6),
    page('/career', 0.4),
  ];
}
