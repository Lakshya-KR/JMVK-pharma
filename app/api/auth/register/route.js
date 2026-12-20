import { db } from '@/lib/db';
import { hashPassword, startSession } from '@/lib/auth';
import { BadRequest, email, fail, field, isBot, phone, readJson, throttle } from '@/lib/validate';

// Partner (chemist / stockist / distributor) sign-up. The role is always
// "partner": admin accounts can never be created from this endpoint.
export async function POST(req) {
  try {
    throttle(req, 5);
    const body = await readJson(req);
    if (isBot(body)) return Response.json({ ok: true }, { status: 201 });
    const password = String(body.password || '');
    if (password.length < 8) throw new BadRequest('Password must be at least 8 characters.');
    const user = {
      name: field(body, 'name', { max: 120, label: 'Name' }),
      email: email(body),
      phone: phone(body),
      company: field(body, 'company', { max: 160, required: false }),
      address: field(body, 'address', { max: 400, required: false }),
      password_hash: await hashPassword(password),
      role: 'partner',
    };
    const sql = await db();
    const [created] = await sql`insert into users ${sql(user)} on conflict (email) do nothing returning id, name, role`;
    if (!created) throw new BadRequest('An account with this email already exists. Please sign in.');
    await startSession(created);
    return Response.json({ ok: true, redirect: '/account' }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}
