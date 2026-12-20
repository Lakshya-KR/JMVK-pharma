import { llmsText } from '@/lib/seo';

// Plain-text site summary for language-model crawlers (llmstxt.org format).
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsText(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
