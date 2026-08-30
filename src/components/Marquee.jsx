/**
 * Marquee brand ticker — infinite horizontal scroll of destination names.
 * Transform-only animation; pauses on hover; disabled under
 * prefers-reduced-motion (CSS). Duplicate content is aria-hidden.
 */
export default function Marquee({ items, suffix = '✈' }) {
  const row = items.map((item, i) => (
    <span
      key={i}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 32,
        padding: '0 32px', fontFamily: 'var(--font-display)',
        fontSize: 'clamp(20px, 2.6vw, 30px)', fontWeight: 700,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        color: 'var(--primary)', opacity: 0.85, whiteSpace: 'nowrap',
      }}
    >
      {item}
      <span className="ms ms-fill" style={{ fontSize: 20, color: 'var(--secondary-dark)' }}>{suffix}</span>
    </span>
  ));

  return (
    <section className="marquee" style={{ padding: '28px 0', background: 'var(--surface-low)', borderTop: '1px solid var(--outline)', borderBottom: '1px solid var(--outline)' }} aria-label="Destinations we serve">
      <div className="marquee-track">
        <div style={{ display: 'flex' }}>{row}</div>
        <div style={{ display: 'flex' }} aria-hidden="true">{row}</div>
      </div>
    </section>
  );
}
