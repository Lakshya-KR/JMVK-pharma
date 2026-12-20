import 'server-only';
import { hasDatabase, db } from './db';

/** Approved reviews in the shape lib/seo.js and ProductReviews expect. */
export async function approvedReviews(slug) {
  if (!hasDatabase) return [];
  try {
    const sql = await db();
    const rows = await sql`
      select name, role, rating, comment, created_at
      from reviews where product_slug = ${slug} and status = 'approved'
      order by created_at desc limit 50`;
    return rows.map((r) => ({
      author: r.name,
      role: r.role || undefined,
      rating: r.rating,
      body: r.comment || undefined,
      date: new Date(r.created_at).toISOString().slice(0, 10),
    }));
  } catch (e) {
    console.error('Could not load reviews', e.message);
    return [];
  }
}
