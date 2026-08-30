/**
 * Application-wide configuration constants.
 */
const appConfig = {
  name: 'Summer Escape Travel',
  tagline: 'Luxury Escapes, Unforgettable Journeys',
  baseUrl: process.env.REACT_APP_BASE_URL || 'https://summerescape.com',
  analytics: {
    // GA4 or Plausible — uncomment when ready
    // ga4Id: process.env.REACT_APP_GA4_ID || '',
    // plausibleDomain: process.env.REACT_APP_PLAUSIBLE_DOMAIN || '',
  },
  social: {
    whatsapp: '+213550123456',
    instagram: 'https://instagram.com/summerescape',
    facebook: 'https://facebook.com/summerescape',
  },
  features: {
    darkMode: true,
    searchModal: true,
    cookieConsent: true,
  },
};

export default appConfig;
