import { db } from '@/lib/db';
import { productBySlug } from '@/lib/products';
import { BadRequest, email, fail, field, isBot, phone, readJson, throttle } from '@/lib/validate';

// Feedback is stored as "pending". It appears on the product page (and in its
// rating markup) only after an admin approves it in /admin/reviews.
export async function POST(req) {
  try {
    throttle(req, 6);
    const body = await readJson(req);
    if (isBot(body)) return Response.json({ ok: true }, { status: 201 });
    const slug = String(body.product_slug || '');
    if (!productBySlug[slug]) throw new BadRequest('Unknown product.');
    const rating = Number(body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new BadRequest('Please choose a rating from 1 to 5 stars.');
    const row = {
      product_slug: slug,
      rating,
      name: field(body, 'name', { max: 120, label: 'Name' }),
      email: email(body),
      phone: phone(body, 'phone', { required: false }),
      role: field(body, 'role', { max: 80, required: false }),
      comment: field(body, 'comment', { max: 2000, required: false }),
    };
    const sql = await db();
    const [{ dup }] = await sql`select count(*)::int as dup from reviews where email = ${row.email} and product_slug = ${slug} and created_at > now() - interval '30 days'`;
    if (dup > 0) throw new BadRequest('You have already rated this product recently. Thank you!');
    await sql`insert into reviews ${sql(row)}`;
    return Response.json({ ok: true }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
