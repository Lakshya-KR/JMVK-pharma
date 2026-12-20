// Database schema. Every statement is idempotent, so it is safe to run on
// every cold start (lib/db.js does this once per server instance).
export const SCHEMA = `
create table if not exists users (
  id            serial primary key,
  name          text not null,
  email         text not null unique,
  password_hash text not null,
  role          text not null default 'partner' check (role in ('partner', 'admin')),
  company       text,
  phone         text,
  address       text,
  created_at    timestamptz not null default now()
);

create table if not exists enquiries (
  id           serial primary key,
  kind         text not null default 'contact' check (kind in ('contact', 'career', 'sample')),
  name         text not null,
  email        text not null,
  phone        text not null,
  subject      text not null,
  message      text not null,
  product_slug text,
  status       text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at   timestamptz not null default now()
);
create index if not exists enquiries_status_created on enquiries (status, created_at desc);

create table if not exists reviews (
  id           serial primary key,
  product_slug text not null,
  rating       smallint not null check (rating between 1 and 5),
  name         text not null,
  email        text not null,
  phone        text,
  role         text,
  comment      text,
  status       text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at   timestamptz not null default now(),
  moderated_at timestamptz
);
create index if not exists reviews_product_status on reviews (product_slug, status);
`;
