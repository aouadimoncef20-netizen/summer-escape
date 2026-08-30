import { Link } from 'react-router-dom';
import useParallax from '../hooks/useParallax';
import { toWebp } from './Img';

/**
 * Renders a CTA. Hash targets (#id) smooth-scroll to the element;
 * anything else is a router Link.
 */
function Cta({ cta, className }) {
  if (cta.to.startsWith('#')) {
    const id = cta.to.slice(1);
    return (
      <a
        href={cta.to}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      >
        {cta.label}
      </a>
    );
  }
  return (
    <Link to={cta.to} className={className}>
      {cta.label}
    </Link>
  );
}

/**
 * Reusable inner-page hero: background image, gradient overlay,
 * eyebrow badge, title, subtitle and optional CTAs.
 */
export default function PageHero({ image, eyebrow, title, subtitle, breadcrumb, primary, secondary, compact }) {
  const bgRef = useParallax(0.22);
  return (
    <section className="relative overflow-hidden" style={{ minHeight: compact ? 420 : 520, display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-h)' }}>
      <div
        ref={bgRef}
        className="absolute inset-0 parallax-layer"
        style={{ backgroundImage: `url(${toWebp(image)})`, backgroundSize: 'cover', backgroundPosition: 'center', inset: '-40px 0 0 0' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(105deg, rgba(31,45,61,0.82) 0%, rgba(31,45,61,0.45) 55%, rgba(43,127,255,0.25) 100%)' }}
      />
      <div className="container relative" style={{ zIndex: 2, paddingTop: 40, paddingBottom: 64 }}>
        {breadcrumb && (
          <nav className="breadcrumb" style={{ marginBottom: 24, color: 'rgba(255,255,255,0.75)' }} aria-label="Breadcrumb">
            {breadcrumb.map((b, i) =>
              i === breadcrumb.length - 1 ? (
                <span key={i} className="current" style={{ color: 'rgba(255,255,255,0.95)' }}>{b.label}</span>
              ) : (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {b.to ? <Link to={b.to}>{b.label}</Link> : b.label}
                  <span className="ms" style={{ fontSize: 16 }}>chevron_right</span>
                </span>
              )
            )}
          </nav>
        )}
        {eyebrow && <span className="chip chip-glass" style={{ marginBottom: 20 }}>{eyebrow}</span>}
        <h1 className="font-display-lg text-white" style={{ maxWidth: 720, fontSize: 'clamp(34px, 5.5vw, 56px)' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-white" style={{ maxWidth: 640, marginTop: 20, fontSize: 17, opacity: 0.92 }}>
            {subtitle}
          </p>
        )}
        {(primary || secondary) && (
          <div className="flex flex-wrap gap-16" style={{ marginTop: 32 }}>
            {primary && <Cta cta={primary} className="btn btn-primary btn-lg" />}
            {secondary && <Cta cta={secondary} className="btn btn-glass btn-lg" />}
          </div>
        )}
      </div>
    </section>
  );
}
