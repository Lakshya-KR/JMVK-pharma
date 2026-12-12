// Prerenders every public route to static HTML (with per-page <head> tags and
// JSON-LD), and writes sitemap.xml + robots.txt. Runs after `vite build` and
// `vite build --ssr`. Non-prerendered routes (login, admin…) fall back to the
// empty SPA shell `app.html` via the host rewrite rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, renderHead, PRERENDER_ROUTES, SITE_URL, PRODUCTS, imageFor } = ssr;

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
}

const page = (url) => template
  .replace('<!--app-head-->', renderHead(url))
  .replace('<!--app-html-->', render(url));

// SPA shell for client-only routes.
fs.writeFileSync(path.join(dist, 'app.html'), template.replace('<!--app-head-->', renderHead('/login')).replace('<!--app-html-->', ''));

for (const url of PRERENDER_ROUTES) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
}
fs.writeFileSync(path.join(dist, '404.html'), page('/__not-found__'));

// sitemap.xml with image entries for product pages
const today = new Date().toISOString().slice(0, 10);
const bySlug = Object.fromEntries(PRODUCTS.map((p) => [`/products/${p.slug}`, p]));
const prio = (u) => (u === '/' ? '1.0' : u.startsWith('/products/') ? '0.9' : u === '/products' || u === '/brochure' ? '0.9' : '0.7');
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const urls = PRERENDER_ROUTES.map((u) => {
  const p = bySlug[u];
  const img = p ? `\n    <image:image><image:loc>${SITE_URL}${imageFor(p)}</image:loc><image:title>${xmlEsc(`${p.name} — ${p.generic}`)}</image:title></image:image>` : '';
  return `  <url>\n    <loc>${SITE_URL}${u === '/' ? '/' : u}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${prio(u)}</priority>${img}\n  </url>`;
});
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`);

fs.writeFileSync(path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /register\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${PRERENDER_ROUTES.length} routes · sitemap.xml · robots.txt · site ${SITE_URL}`);
