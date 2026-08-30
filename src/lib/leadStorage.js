/**
 * Lead storage — persists submitted leads in localStorage for admin tracking.
 * Statuses: 'new' | 'contacted' | 'converted' | 'archived'
 */

const STORAGE_KEY = 'summerescape_leads';

export function getLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function addLead(lead) {
  const leads = getLeads();
  const newLead = {
    id: lead.id || `lead-${Date.now()}`,
    type: lead.type || 'unknown',
    params: lead.params || {},
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  leads.unshift(newLead);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {}
  return newLead;
}

export function updateLeadStatus(id, status) {
  const leads = getLeads();
  const lead = leads.find((l) => l.id === id);
  if (lead) {
    lead.status = status;
    lead.updatedAt = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {}
  }
  return lead;
}

export function getLeadsByStatus(status) {
  return getLeads().filter((l) => l.status === status);
}

export function getLeadStats() {
  const leads = getLeads();
  return {
    total: leads.length,
    new: leads.filter((l) => l.status === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted').length,
    converted: leads.filter((l) => l.status === 'converted').length,
  };
}
