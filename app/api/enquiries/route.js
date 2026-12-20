import { db } from '@/lib/db';
import { productBySlug } from '@/lib/products';
import { BadRequest, email, fail, field, isBot, phone, readJson, throttle } from '@/lib/validate';

const KINDS = new Set(['contact', 'career', 'sample']);

export async function POST(req) {
  try {
    throttle(req);
    const body = await readJson(req);
    if (isBot(body)) return Response.json({ ok: true }, { status: 201 });
    const kind = KINDS.has(body.kind) ? body.kind : 'contact';
    const slug = productBySlug[body.product_slug] ? body.product_slug : null;
    const row = {
      kind,
      name: field(body, 'name', { max: 120, label: 'Name' }),
      email: email(body),
      phone: phone(body),
      subject: field(body, 'subject', { max: 200, label: 'Subject' }),
      message: field(body, 'message', { max: 5000, label: 'Message' }),
      product_slug: slug,
    };
    const sql = await db();
    const [{ recent }] = await sql`select count(*)::int as recent from enquiries where email = ${row.email} and created_at > now() - interval '1 hour'`;
    if (recent >= 5) throw new BadRequest('You have sent several messages already. We will get back to you shortly.');
    await sql`insert into enquiries ${sql(row)}`;
    return Response.json({ ok: true, message: 'Message received. We will get back to you shortly.' }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
