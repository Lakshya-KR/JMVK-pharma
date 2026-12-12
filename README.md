# JMVK Pharma Website

A full-stack pharmaceutical company website built with React.js and Node.js.

## Features

- Home Page with brand story and mission
- Product Catalog (Tablets, Syrups, Injections, etc.)
- Contact Page with form and address/map
- About Us, Vision/Mission, CSR activities
- Career Page
- Login/Register Panel for clients/distributors
- Admin Panel for product management

## Product catalogue & SEO (client)

- **Catalogue data** lives in `client/src/data/products.js` (42 products from the 2026 Biovintis product-detail brochure: composition, strengths, indications, pack, flavour). Edit this file to add or change products. Brochure page images are in `client/public/brochure/`.
- **Pages:** `/products` (search by brand, salt or indication + filters), `/products/:slug`, `/therapy/:id`, `/compositions` (A–Z salt index) and `/compositions/:slug`, `/brochure` (visual aid with presentation mode and PDF download).
- **SEO:** `npm run build` prerenders every public route to static HTML with its own title, description, canonical, Open Graph tags and schema.org JSON-LD (`Drug`, `BreadcrumbList`, `ItemList`, `Organization`, `WebSite` search). It also writes `sitemap.xml` and `robots.txt` (`client/scripts/prerender.mjs`).
- **Before deploying**, set the real domain in `client/.env`:

  ```
  VITE_SITE_URL=https://your-domain.com
  ```

- **Hosting:** deploy `client/dist`. Netlify (`public/_redirects`) and Vercel (`vercel.json`) rules serve prerendered pages directly and send other routes (login, admin) to the SPA shell `app.html`.

## Tech Stack

- Frontend: React.js (Vite)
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