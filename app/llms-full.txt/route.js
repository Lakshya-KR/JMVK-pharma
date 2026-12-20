import { llmsText } from '@/lib/seo';

// Full catalogue as plain text: every product's composition, uses, dosage, pack and marketer.
export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsText({ full: true }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
