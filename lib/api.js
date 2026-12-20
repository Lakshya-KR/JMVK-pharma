// Browser helper for the site's own API routes (app/api/*). Same origin, so
// there is no separate backend to wake up and no CORS.
export async function apiPost(path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`/api${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
      credentials: 'same-origin',
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export const sendEnquiry = ({ kind = 'contact', name, email, phone, subject, message, product_slug, website }) =>
  apiPost('/enquiries', { kind, name, email, phone, subject, message, product_slug, website });

export const sendReview = (review) => apiPost('/reviews', review);
