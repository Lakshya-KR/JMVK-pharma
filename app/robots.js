import { abs } from '@/lib/site';

export const dynamic = 'force-static';

const DISALLOW = ['/login', '/register', '/account', '/admin', '/api/'];

// Search and AI assistants are explicitly welcome: the client wants product
// compositions quoted (with a link back) in Google AI Overviews, ChatGPT,
// Perplexity, Claude, Copilot and Gemini answers. A crawler that matches a
// named group ignores the `*` group, so each group repeats the disallow list.
const AI_AGENTS = [
  'Googlebot', 'Google-Extended', 'Bingbot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'PerplexityBot', 'Perplexity-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'Applebot', 'Applebot-Extended', 'CCBot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      { userAgent: AI_AGENTS, allow: '/', disallow: DISALLOW },
    ],
    sitemap: abs('/sitemap.xml'),
  };
}
