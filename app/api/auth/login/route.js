import { authenticate, startSession } from '@/lib/auth';
import { BadRequest, fail, readJson, throttle } from '@/lib/validate';

export async function POST(req) {
  try {
    throttle(req, 10);
    const { email, password } = await readJson(req);
    const user = await authenticate(email, String(password || ''));
    if (!user) throw new BadRequest('Invalid email or password.');
    await startSession(user);
    return Response.json({ ok: true, redirect: user.role === 'admin' ? '/admin' : '/account' });
  } catch (e) {
    return fail(e);
  }
}
