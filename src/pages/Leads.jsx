import { useState } from 'react';
import { Link } from 'react-router-dom';
import { clearLeads, getLeads } from '../lib/leads';

const TYPE_LABEL = {
  booking: { label: 'Booking Request', icon: 'luggage', color: 'var(--primary)' },
  consultation: { label: 'Consultation', icon: 'forum', color: 'var(--secondary-dark)' },
  newsletter: { label: 'Newsletter', icon: 'mail', color: 'var(--tertiary-dark)' },
};

const STATUS_STYLES = {
  new: { bg: 'rgba(43,127,255,0.12)', color: 'var(--primary)', label: 'New' },
  contacted: { bg: 'rgba(217,119,6,0.12)', color: 'var(--warning)', label: 'Contacted' },
  converted: { bg: 'rgba(22,163,74,0.12)', color: 'var(--success)', label: 'Converted' },
  archived: { bg: 'var(--surface-low)', color: 'var(--outline)', label: 'Archived' },
};

const fmt = (iso) => {
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  } catch { return iso; }
};

/**
 * Agency inbox — every booking request, consultation and newsletter
 * signup lands here (localStorage + email when configured).
 * Private tool, not linked from navigation or sitemap.
 */
export default function Leads() {
  const [leads, setLeads] = useState(getLeads());
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? leads : leads.filter((l) => (l.status || 'new') === filter);
  const stats = {
    total: leads.length,
    new: leads.filter((l) => (l.status || 'new') === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted').length,
    converted: leads.filter((l) => l.status === 'converted').length,
  };

  const updateStatus = (id, newStatus) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, status: newStatus } : l));
  };

  return (
    <section className="min-h-[80vh]" style={{ paddingTop: 'var(--nav-h)' }}>
      <div className="container pt-14 pb-20">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <span className="chip chip-blue mb-4">
              <span className="ms text-[16px]">inbox</span> Agency Inbox
            </span>
            <h1 className="font-headline-lg">Lead Inbox</h1>
            <p className="text-muted mt-2">
              {leads.length} submission{leads.length !== 1 ? 's' : ''} stored on this device.
              {leads.length > 0 && ' Shown newest first.'}
            </p>
          </div>
          <div className="flex gap-3">
            {leads.length > 0 && (
              <button
                className="btn btn-outline"
                onClick={() => { if (window.confirm('Delete all stored leads?')) { clearLeads(); setLeads([]); } }}
              >
                <span className="ms">delete_sweep</span> Clear All
              </button>
            )}
            <Link to="/" className="btn btn-primary"><span className="ms">home</span> Back to Site</Link>
          </div>
        </div>

        {/* Stats bar */}
        {leads.length > 0 && (
          <div className="flex flex-wrap gap-16 mt-6">
            {Object.entries(stats).map(([key, count]) => (
              <button
                key={key}
                className="chip py-2 px-4 border-none cursor-pointer font-semibold text-[13px] rounded-full"
                onClick={() => setFilter(key === 'all' ? 'all' : key)}
                style={{
                  background: filter === key ? 'var(--primary)' : 'var(--surface-low)',
                  color: filter === key ? '#fff' : 'var(--text)',
                  transition: 'all 0.2s',
                }}
              >
                {key === 'all' ? 'All' : key.charAt(0).toUpperCase() + key.slice(1)}: {count}
              </button>
            ))}
          </div>
        )}

        {leads.length === 0 ? (
          <div className="card p-48 text-center mt-10">
            <span className="ms text-[52px] text-outline">mark_email_unread</span>
            <h3 className="font-headline-md mt-3.5">Inbox is empty</h3>
            <p className="text-muted max-w-[420px] mx-auto mt-2.5">
              Booking requests, contact messages and newsletter signups from the live site will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            {filtered.map((lead) => {
              const t = TYPE_LABEL[lead.type] || { label: lead.type, icon: 'inbox', color: 'var(--outline)' };
              const status = lead.status || 'new';
              const sStyle = STATUS_STYLES[status] || STATUS_STYLES.new;
              return (
                <article key={lead.id} className="card p-24 grid gap-1">
                  <div className="flex justify-between items-center flex-wrap gap-3">
                    <div className="flex items-center gap-12">
                      <span className="ms ms-fill text-[28px]" style={{ color: t.color }}>{t.icon}</span>
                      <div>
                        <h3 className="font-headline-md text-[17px]">{lead.subject || t.label}</h3>
                        <p className="text-outline text-[13px]">{lead.id} · {fmt(lead.submittedAt)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8 flex-wrap">
                      <span className="chip text-xs font-semibold" style={{ background: sStyle.bg, color: sStyle.color }}>{sStyle.label}</span>
                      <span className="chip chip-blue">{t.label}</span>
                    </div>
                  </div>
                  <div className="mt-3 grid text-xs" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px 24px' }}>
                    {Object.entries(lead).filter(([k]) => !['id', 'type', 'subject', 'submittedAt', 'to_name', 'reply_to', 'status'].includes(k)).map(([k, v]) => (
                      <p key={k} className="flex gap-2">
                        <span className="text-muted min-w-[110px] capitalize">{k.replace(/_/g, ' ')}</span>
                        <strong className="break-words">{String(v)}</strong>
                      </p>
                    ))}
                  </div>
                  {/* Status actions */}
                  <div className="flex gap-8 mt-3 border-t border-outline-variant pt-3">
                    {Object.entries(STATUS_STYLES).filter(([k]) => k !== status).map(([key, s]) => (
                      <button
                        key={key}
                        className="btn btn-outline btn-sm text-xs py-1 px-3"
                        onClick={() => updateStatus(lead.id, key)}
                      >
                        Mark as {s.label}
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
