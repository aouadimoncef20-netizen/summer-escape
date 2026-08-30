/**
 * Lightweight analytics — wraps GA4 / Plausible when configured.
 * Falls back to console logging in development.
 */

const isDev = process.env.NODE_ENV === 'development';

export function trackPageView(path) {
  if (isDev) { console.log('[Analytics] Page view:', path); return; }

  // GA4
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', { page_path: path });
  }

  // Plausible
  if (typeof window.plausible === 'function') {
    window.plausible('pageview', { url: path });
  }
}

export function trackEvent(eventName, params = {}) {
  if (isDev) { console.log('[Analytics] Event:', eventName, params); return; }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: params });
  }
}

export function trackBooking(preset) {
  trackEvent('begin_checkout', {
    destination: preset.destination || 'unknown',
    package_name: preset.name || preset.packageName || 'unknown',
    value: preset.price || 0,
    currency: 'USD',
  });
}

export function trackFormSubmit(formType) {
  trackEvent('generate_lead', { form_type: formType });
}

export function trackSearch(query) {
  trackEvent('search', { search_term: query });
}
