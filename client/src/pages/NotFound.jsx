import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-site py-32 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-4 text-ink-soft">The page may have moved. Try searching our product catalogue instead.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/products" className="btn btn-primary">Browse products</Link>
        <Link to="/" className="btn btn-ghost">Go home</Link>
      </div>
    </div>
  );
}
