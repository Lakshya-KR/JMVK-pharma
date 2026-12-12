import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App.jsx';
import { renderHead, PRERENDER_ROUTES, SITE_URL } from './seo';
import { PRODUCTS, imageFor } from './data/products';

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

export { renderHead, PRERENDER_ROUTES, SITE_URL, PRODUCTS, imageFor };
