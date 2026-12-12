import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Seo from './components/Seo';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Brochure from './pages/Brochure';
import Compositions, { CompositionDetail } from './pages/Compositions';
import About from './pages/About';
import Contact from './pages/Contact';
import Career from './pages/Career';
import NotFound from './pages/NotFound';

// Account & admin screens use MUI; load them on demand.
const MuiShell = lazy(() => import('./components/MuiShell'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const PrivateRoute = lazy(() => import('./components/PrivateRoute'));

const Mui = ({ children }) => (
  <Suspense fallback={<div className="container-site py-32 text-center text-ink-soft">Loading…</div>}>
    <MuiShell>{children}</MuiShell>
  </Suspense>
);

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Seo />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/therapy/:therapy" element={<Products />} />
          <Route path="/compositions" element={<Compositions />} />
          <Route path="/compositions/:slug" element={<CompositionDetail />} />
          <Route path="/brochure" element={<Brochure />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<Career />} />
          <Route path="/login" element={<Mui><Login /></Mui>} />
          <Route path="/register" element={<Mui><Register /></Mui>} />
          <Route path="/admin/*" element={<Mui><PrivateRoute><AdminDashboard /></PrivateRoute></Mui>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
