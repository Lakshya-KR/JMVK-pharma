import 'server-only';
import { DatabaseNotConfigured } from './db';

export class BadRequest extends Error {}

const str = (v, max) => String(v ?? '').trim().slice(0, max);

export function field(body, key, { max = 200, required = true, label = key } = {}) {
  const v = str(body?.[key], max);
  if (required && !v) throw new BadRequest(`${label} is required.`);
  return v || null;
}

export function email(body, key = 'email') {
  const v = str(body?.[key], 160).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) throw new BadRequest('Please enter a valid email address.');
  return v;
}

export function phone(body, key = 'phone', { required = true } = {}) {
  const v = str(body?.[key], 24);
  if (!v && !required) return null;
  if ((v.match(/\d/g) || []).length < 8) throw new BadRequest('Please enter a valid phone number.');
  return v;
}

/** Hidden "website" field: real people never fill it in. */
export const isBot = (body) => Boolean(str(body?.website, 100));

// Best-effort per-instance throttle (serverless instances are short-lived;
// the database checks in each route are the real limit).
const hits = new Map();
export function throttle(req, limit = 8, windowMs = 10 * 60 * 1000) {
  const ip = req.headers.get('x-nf-client-connection-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const key = `${new URL(req.url).pathname}|${ip}`;
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  if (list.length > limit) throw new BadRequest('Too many requests. Please try again in a few minutes.');
}

export async function readJson(req) {
  try {
    return await req.json();
  } catch {
    throw new BadRequest('Invalid request.');
  }
}

export function fail(e) {
  if (e instanceof BadRequest) return Response.json({ message: e.message }, { status: 400 });
  if (e instanceof DatabaseNotConfigured) {
    return Response.json({ message: 'The website database is not connected yet. Please call or WhatsApp us.' }, { status: 503 });
  }
  console.error(e);
  return Response.json({ message: 'Something went wrong. Please try again, or call us.' }, { status: 500 });
}
