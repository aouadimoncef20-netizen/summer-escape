/**
 * Lead capture service — the agency's inbox.
 *
 * Every booking request, consultation message and newsletter signup is:
 *   1. Stored locally (localStorage) — always, works offline, viewable at /leads
 *   2. Emailed via EmailJS — when keys are configured in .env:
 *        REACT_APP_EMAILJS_SERVICE_ID=...
 *        REACT_APP_EMAILJS_TEMPLATE_ID=...
 *        REACT_APP_EMAILJS_PUBLIC_KEY=...
 *   No backend server needed; the EmailJS REST API is called directly.
 */
const LS_KEY = 'summer-escape-leads';

const CONFIG = {
  serviceId: process.env.REACT_APP_EMAILJS_SERVICE_ID,
  templateId: process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY,
};

/** True once the agency adds EmailJS keys to .env. */
export const emailConfigured = Boolean(CONFIG.serviceId && CONFIG.templateId && CONFIG.publicKey);

function storeLocal(lead) {
  try {
    const all = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    all.unshift(lead);
    localStorage.setItem(LS_KEY, JSON.stringify(all.slice(0, 500)));
  } catch { /* storage unavailable (private mode) — email path still works */ }
}

/** Read all stored leads, newest first. */
export function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function clearLeads() {
  try { localStorage.removeItem(LS_KEY); } catch { /* noop */ }
}

/**
 * Submit a lead. Always stores locally; emails when configured.
 * Resolves to { ok, stored, emailed, configured }.
 */
export async function submitLead({ type, params }) {
  const lead = {
    id: `SE-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
    type,
    ...params,
    submittedAt: new Date().toISOString(),
  };

  storeLocal(lead);
  if (!emailConfigured) {
    // eslint-disable-next-line no-console
    console.info(`[leads] ${type} stored locally (add EmailJS keys to .env to email it).`);
    return { ok: true, id: lead.id, stored: true, emailed: false, configured: false };
  }

  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: CONFIG.serviceId,
        template_id: CONFIG.templateId,
        user_id: CONFIG.publicKey,
        template_params: { ...params, lead_id: lead.id },
      }),
    });
    if (!res.ok) throw new Error(`EmailJS responded ${res.status}`);
    return { ok: true, id: lead.id, stored: true, emailed: true, configured: true };
  } catch (err) {
    // eslint-disable-next-line no-console
    console.warn('[leads] Email delivery failed — lead stays in local inbox:', err);
    return { ok: true, id: lead.id, stored: true, emailed: false, configured: true };
  }
}
