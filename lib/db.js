import 'server-only';
import postgres from 'postgres';
import { SCHEMA } from './schema';

// Neon (or any Postgres) connection string, e.g.
// postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/neondb?sslmode=require
// Use Neon's *pooled* connection string on serverless hosts.
const url = process.env.DATABASE_URL;
const local = url && /@(localhost|127\.0\.0\.1)[:/]/.test(url);

const g = globalThis;
export const sql = url
  ? (g.__biovintisSql ??= postgres(url, {
      max: 3,
      idle_timeout: 20,
      connect_timeout: 15,
      prepare: false, // required behind Neon's PgBouncer pooler
      ssl: local ? false : 'require',
      onnotice: () => {},
    }))
  : null;

export const hasDatabase = Boolean(sql);

export class DatabaseNotConfigured extends Error {
  constructor() {
    super('DATABASE_URL is not set');
  }
}

let ready;
/** Creates tables on first use; later calls reuse the same promise. */
export async function db() {
  if (!sql) throw new DatabaseNotConfigured();
  ready ??= sql.unsafe(SCHEMA).catch((e) => {
    ready = undefined;
    throw e;
  });
  await ready;
  return sql;
}
