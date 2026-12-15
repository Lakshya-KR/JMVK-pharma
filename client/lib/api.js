// Backend (Express, server/) base URL. Override with NEXT_PUBLIC_API_URL.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://jmvk-pharma.onrender.com/api').replace(/\/$/, '');

export async function apiPost(path, body) {
  const headers = { 'Content-Type': 'application/json' };
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  // Render free instances can take a while to wake up.
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(`${API_URL}${path}`, { method: 'POST', headers, body: JSON.stringify(body), signal: controller.signal });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export const sendEnquiry = ({ name, email, phone, subject, message }) =>
  apiPost('/contact', { name, email, phone, subject, message });
