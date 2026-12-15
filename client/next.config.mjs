/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: every page is generated at build time into `out/`,
  // so it can be hosted on Netlify, Vercel, Render static, cPanel, S3, etc.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
};

export default nextConfig;
