import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import { db } from './db';

const COOKIE = 'bv_session';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return new TextEncoder().encode(s);
  if (process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET must be set (at least 32 characters) in production');
  }
  return new TextEncoder().encode('local-development-only-session-secret-000');
}

export const hashPassword = (plain) => bcrypt.hash(plain, 12);
export const checkPassword = (plain, hash) => bcrypt.compare(plain, hash);

export async function startSession(user) {
  const token = await new SignJWT({ role: user.role, name: user.name })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(user.id))
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in user, re-read from the database (so deleted or demoted accounts lose access). */
export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ['HS256'] });
    const sql = await db();
    const [user] = await sql`select id, name, email, role, company, phone, address, created_at from users where id = ${Number(payload.sub)}`;
    return user || null;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const user = await currentUser();
  if (!user || user.role !== 'admin') redirect('/admin/login');
  return user;
}

export async function requireUser() {
  const user = await currentUser();
  if (!user) redirect('/login');
  return user;
}

/**
 * Sign in. If no admin exists yet and the credentials match ADMIN_EMAIL /
 * ADMIN_PASSWORD from the host's environment, the first admin is created with
 * a hashed password. After that the environment password is never used again;
 * change it from the admin panel.
 */
export async function authenticate(email, password) {
  const sql = await db();
  const clean = String(email || '').trim().toLowerCase();
  const [user] = await sql`select * from users where email = ${clean}`;
  if (user) return (await checkPassword(password, user.password_hash)) ? user : null;

  const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const envPass = process.env.ADMIN_PASSWORD || '';
  if (!envEmail || envPass.length < 10 || clean !== envEmail || password !== envPass) return null;
  const [{ count }] = await sql`select count(*)::int as count from users where role = 'admin'`;
  if (count > 0) return null;
  const [admin] = await sql`
    insert into users (name, email, password_hash, role)
    values ('Administrator', ${clean}, ${await hashPassword(password)}, 'admin')
    returning *`;
  return admin;
}
