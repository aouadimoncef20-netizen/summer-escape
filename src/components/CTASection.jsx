import { Link } from 'react-router-dom';
import Reveal from './Reveal';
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
 * Full-width call-to-action band with background image + glass overlay.
 */
export default function CTASection({ title, text, image, primary, secondary, children }) {
  const bgRef = useParallax(0.18);
  return (
    <section className="section relative overflow-hidden">
      <div
        ref={bgRef}
        className="absolute inset-0 parallax-layer"
        style={{ backgroundImage: `url(${toWebp(image)})`, backgroundSize: 'cover', backgroundPosition: 'center', inset: '-40px 0 0 0' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(0,87,191,0.88), rgba(43,127,255,0.62))' }} />
      <div className="container relative" style={{ zIndex: 2, textAlign: 'center' }}>
        <Reveal>
          <h2 className="font-display-lg text-white" style={{ fontSize: 'clamp(30px, 5vw, 48px)', maxWidth: 760, margin: '0 auto' }}>
            {title}
          </h2>
          {text && (
            <p className="text-white" style={{ maxWidth: 620, margin: '20px auto 0', fontSize: 17, opacity: 0.92 }}>
              {text}
            </p>
          )}
          {(primary || secondary) && (
            <div className="flex flex-wrap justify-center gap-16" style={{ marginTop: 36 }}>
              {primary && <Cta cta={primary} className="btn btn-white btn-lg" />}
              {secondary && <Cta cta={secondary} className="btn btn-glass btn-lg" />}
            </div>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
