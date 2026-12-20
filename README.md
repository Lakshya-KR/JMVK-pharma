# Biovintis Pharma Website

Public website of **Biovintis Pharma Pvt Ltd, a division of JMVK Pharma Pvt Ltd**.

A full-stack pharmaceutical company website built with React.js and Node.js.

## Features

- Home Page with brand story and mission
- Product Catalog (Tablets, Syrups, Injections, etc.)
- Contact Page with form and address/map
- About Us, Vision/Mission, CSR activities
- Career Page
- Login/Register Panel for clients/distributors
- Admin Panel for product management

## Website (client/) — Next.js

The public website in `client/` is a **Next.js 16 (App Router)** app, exported as a fully static site.

- **Run locally:** `cd client && npm install && npm run dev` → http://localhost:3000
- **Build:** `npm run build` → static site in `client/out/` (preview it with `npm start`)
- **Deploy:** Vercel (auto-detects Next.js) or Netlify with build command `npm run build` and publish directory `out`. Any static host works.
- **Environment** (`client/.env.local`, or the host's settings):

  ```
  NEXT_PUBLIC_SITE_URL=https://your-domain.com      # canonical URLs, sitemap, Open Graph
  NEXT_PUBLIC_API_URL=https://jmvk-pharma.onrender.com/api   # Express backend (server/)
  ```

- **Catalogue data:** `client/lib/products.js` — 42 products from the 2026 Biovintis product-detail brochure (composition, strengths, indications, pack, flavour). Brochure page images live in `client/public/brochure/`.
- **Pages:** `/products` (search + filters), `/products/[slug]`, `/therapy/[id]`, `/compositions` (A–Z salt index) and `/compositions/[slug]`, `/brochure` (full-screen presenter + PDF), `/about`, `/contact`, `/career`, `/login`, `/register`.
- **SEO:** every page is pre-built HTML with its own title, description, canonical URL, Open Graph tags and schema.org JSON-LD (`Drug`, `BreadcrumbList`, `ItemList`, `Organization`, `WebSite` search box). `sitemap.xml`, `robots.txt` and the web manifest are generated at build time.
- **Design:** mobile-first — bottom tab bar, full-screen instant search (⌘K / `/` on desktop), bottom-sheet filters, sticky WhatsApp / call bar on product pages. Fonts: Instrument Serif (headings), Geist (text), Geist Mono (strengths & labels).
- **Admin:** product and enquiry management is the separate `admin/` app.

## Tech Stack

- Frontend: Next.js 16 (React 19, Tailwind CSS v4)
- Backend: Node.js + Express.js
- Database: MongoDB
- Admin Panel: React Admin

## Project Structure

```
JMVK-pharma/
├── client/          # React frontend
├── server/          # Express backend
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file with the following variables:
```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```

4. Start the server:
```bash
npm run dev
```

## Environment Variables

Create a `.env` file in the server directory with the following variables:

```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request 