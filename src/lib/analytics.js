// Analytics stub: pushes to dataLayer (GA4/GTM ready) and emits a DOM event.
export function track(event, data = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
  window.dispatchEvent(new CustomEvent('ssv:track', { detail: { event, ...data } }));
}
