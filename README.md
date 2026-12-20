# Biovintis Pharma Website

Website of **Biovintis Pharma Pvt Ltd, a division of JMVK Pharma Pvt Ltd**: the full 2026 product catalogue with exact compositions, a searchable salt index, the digital brochure, doctor reviews, enquiries and partner accounts.

## One Next.js app

Everything (public website, admin panel, API and database access) is a single **Next.js 16 (App Router)** app at the repository root. The old `admin/` (Vite) and `server/` (Express + MongoDB on Render) apps have been removed.

| Path | What it is |
|---|---|
| `app/(site)/` | Public website: catalogue, product pages, salt index, brochure, contact, career, partner login/register, partner account |
| `app/admin/` | Admin panel: enquiries, product review moderation, partners, password settings (`/admin`) |
| `app/api/` | API routes: `enquiries`, `reviews`, `auth/login`, `auth/register`, `auth/logout` |
| `lib/products.js` | The 42-product catalogue from the 2026 brochure (source of truth for product pages) |
| `lib/db.js`, `lib/schema.js` | Postgres (Neon) connection; tables are created automatically on first use |
| `lib/auth.js` | Sessions (signed HTTP-only cookie) and bcrypt password hashing |
| `lib/seo.js`, `lib/site.js` | Metadata, JSON-LD, llms.txt |

Public pages are pre-rendered to static HTML at build time, so they never "sleep". A product page is rebuilt automatically when an admin approves or removes one of its reviews.

### Run locally

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL etc.
npm run dev                  # http://localhost:3000, admin at /admin/login
```

### Environment variables

| Name | Purpose |
|---|---|
| `DATABASE_URL` | Neon **pooled** connection string |
| `SESSION_SECRET` | Random string of at least 32 characters (signs login cookies) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Create the first admin on the first sign-in at `/admin/login`; change the password afterwards in Admin > Settings |
| `NEXT_PUBLIC_SITE_URL` | `https://biovintispharma.com` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Optional |

### Deploy (free): Neon + Netlify

1. **Neon:** create a free project at neon.tech (region: Asia Pacific, Singapore or Mumbai if offered). Copy the **pooled** connection string from *Connect*.
2. **Netlify:** *Add new project > Import from Git >* this repository. Netlify detects Next.js; `netlify.toml` sets the build. Leave the base directory empty.
3. In *Site configuration > Environment variables* add the variables above, then deploy.
4. Open `/admin/login` and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`, then change the password in *Settings*.
5. *Domain management:* add `biovintispharma.com` and follow Netlify's DNS instructions in Hostinger. Keep Hostinger's MX records for email.

The app also runs unchanged on Vercel (`vercel.json`), but Vercel's free Hobby plan is for non-commercial use.

See `SEO.md` for the search-engine checklist.
