import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { destinations } from '../data/destinations';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * DestinationExplorer — a full-width, immersive destination carousel.
 * Each destination takes up the full viewport height with parallax
 * background and content that fades in on scroll.
 */
export default function DestinationExplorer() {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const tr = (val) => reducedMotion ? 'none' : val;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const sections = el.querySelectorAll('.de-section');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(sections).indexOf(entry.target);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      {destinations.map((dest, i) => (
        <section
          key={dest.id}
          className="de-section"
          style={{
            minHeight: '100vh',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Background image with parallax */}
          <div
            style={{
              position: 'absolute',
              inset: '-60px 0 0 0',
              backgroundImage: `url(${dest.gallery[0]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: tr('transform 0.6s ease'),
              transform: active === i ? 'scale(1)' : 'scale(1.05)',
            }}
            aria-hidden="true"
          />
          {/* Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(${i % 2 === 0 ? '105deg' : '255deg'},
                rgba(31,45,61,0.88) 0%,
                rgba(31,45,61,0.55) 50%,
                rgba(43,127,255,0.2) 100%)`,
            }}
          />

          {/* Content */}
          <div
            className="container relative"
            style={{
              zIndex: 2,
              paddingTop: 'var(--nav-h)',
              paddingBottom: 80,
            }}
          >
            <div className="split" style={{ alignItems: 'center', minHeight: '60vh' }}>
              <div>
                <span className="chip chip-glass" style={{ marginBottom: 20 }}>
                  <span className="ms" style={{ fontSize: 16 }}>{i + 1}</span> of {destinations.length}
                </span>
                <span className="eyebrow" style={{ color: 'var(--tertiary)', display: 'block', marginBottom: 8 }}>
                  {dest.heroLabel}
                </span>
                <h2
                  className="font-display-lg text-white"
                  style={{
                    fontSize: 'clamp(36px, 5vw, 64px)',
                    ...(reducedMotion ? {} : { opacity: active === i ? 1 : 0.3, transform: active === i ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }),
                  }}
                >
                  {dest.name}, {dest.country}
                </h2>
                <p
                  className="text-white"
                  style={{
                    marginTop: 16,
                    fontSize: 18,
                    ...(reducedMotion ? { opacity: 0.92 } : { opacity: active === i ? 0.92 : 0, transform: active === i ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 100ms' }),
                    maxWidth: 480,
                  }}
                >
                  {dest.tagline}
                </p>
                <div
                  className="flex flex-wrap gap-16"
                  style={{
                    marginTop: 32,
                    ...(reducedMotion ? {} : { opacity: active === i ? 1 : 0, transform: active === i ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 200ms' }),
                  }}
                >
                  <Link to={`/destinations/${dest.id}`} className="btn btn-primary btn-lg">
                    Explore {dest.name} <span className="ms">arrow_forward</span>
                  </Link>
                  <span className="btn btn-glass btn-lg" style={{ pointerEvents: 'none' }}>
                    From ${dest.priceFrom.toLocaleString()}/person
                  </span>
                </div>
              </div>

              {/* Stats cards */}
              <div
                className="grid"
                role="list"
                aria-label={`${dest.name} statistics`}
                style={{
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  ...(reducedMotion ? {} : { opacity: active === i ? 1 : 0, transform: active === i ? 'translateX(0)' : 'translateX(40px)', transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1) 300ms' }),
                }}
              >
                {dest.stats.map((s) => (
                  <div
                    key={s.label}
                    role="listitem"
                    className="glass-card"
                    style={{
                      padding: '20px 24px',
                      borderRadius: 'var(--r-md)',
                      textAlign: 'center',
                    }}
                  >
                    <p className="font-headline-lg text-white" style={{ fontWeight: 800, fontSize: 28 }}>
                      {s.value.toLocaleString()}{s.suffix}
                    </p>
                    <p className="text-white" style={{ fontSize: 13, opacity: 0.8 }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side dots navigation */}
          <div
            style={{
              position: 'absolute',
              right: 24,
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              zIndex: 3,
            }}
          >
            {destinations.map((d, j) => (
              <button
                key={d.id}
                onClick={() => {
                  const sections = containerRef.current.querySelectorAll('.de-section');
                  sections[j]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                aria-label={`Go to ${d.name}`}
                style={{
                  width: active === j ? 32 : 12,
                  height: 12,
                  borderRadius: 999,
                  background: active === j ? '#fff' : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: tr('all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'),
                  padding: 0,
                }}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
