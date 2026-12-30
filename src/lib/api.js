import { waLink } from './constants.js';

// Only talk to a backend when one is actually configured (VITE_API_URL at build
// time), or when running locally against the dev server. On the deployed site
// with no backend, we skip the network call entirely and hand the lead off to
// WhatsApp so it is never lost.
const API_BASE =
  import.meta.env.VITE_API_URL ||
  (typeof location !== 'undefined' && location.hostname === 'localhost' ? 'http://localhost:5000/api' : '');

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || 'Something went wrong. Please try again.');
    error.fieldErrors = data.errors;
    throw error;
  }
  return data;
}

// Opens WhatsApp (prefilled) so the enquiry reaches the business even without a
// server. Called within the submit click, so the navigation isn't popup-blocked.
function fallbackToWhatsApp(message) {
  window.location.href = waLink(message);
  return { via: 'whatsapp' };
}

async function send({ path, body, message, multipart = false }) {
  if (API_BASE) {
    try {
      const res = multipart
        ? await fetch(`${API_BASE}${path}`, { method: 'POST', body })
        : await fetch(`${API_BASE}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });
      await handleResponse(res);
      return { via: 'api' };
    } catch {
      // Server unreachable or errored — fall through to WhatsApp.
    }
  }
  return fallbackToWhatsApp(message);
}

export function submitLead(payload, message) {
  return send({ path: '/leads', body: payload, message });
}

// photos: File[] — sent as multipart so the server can persist the actual images.
// (Photos can't travel over a WhatsApp deep link; the fallback message asks the
// customer to attach them in the chat.)
export function submitLeadWithPhotos({ photos, ...fields }, message) {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => formData.append(key, value ?? ''));
  photos.forEach((file) => formData.append('photos', file));
  return send({ path: '/leads', body: formData, message, multipart: true });
}

export function submitContact(payload, message) {
  return send({ path: '/contact', body: payload, message });
}
