/**
 * EmailJS configuration — reads from environment variables.
 * Set these in .env:
 *   REACT_APP_EMAILJS_SERVICE_ID
 *   REACT_APP_EMAILJS_TEMPLATE_ID
 *   REACT_APP_EMAILJS_PUBLIC_KEY
 */
const emailConfig = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID || '',
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID || '',
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || '',
  apiUrl: 'https://api.emailjs.com/api/v1.0/email/send',
};

export default emailConfig;
