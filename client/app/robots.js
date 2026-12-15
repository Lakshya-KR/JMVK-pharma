import { abs } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/login', '/register'] }],
    sitemap: abs('/sitemap.xml'),
  };
}
