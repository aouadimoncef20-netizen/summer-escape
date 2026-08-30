import { useRef, useEffect, useState } from 'react';
import Img from './Img';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * ParallaxHero — immersive hero with scroll-linked parallax background,
 * text that fades and translates on scroll, and a scroll indicator.
 */
export default function ParallaxHero({
  image,
  imageAlt = '',
  eyebrow,
  title,
  subtitle,
  children,
  height = '100vh',
  overlay = 'linear-gradient(105deg, rgba(31,45,61,0.85) 0%, rgba(31,45,61,0.4) 55%, rgba(43,127,255,0.15) 100%)',
  parallaxStrength = 0.35,
  showScrollHint = true,
  breadcrumb,
}) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return;

    let raf = 0;
    const update = () => {
      setScrollY(window.scrollY);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const bgOffset = scrollY * parallaxStrength;
  const contentOffset = scrollY * 0.15;
  const contentOpacity = Math.max(0, 1 - scrollY / 600);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ minHeight: height, display: 'flex', alignItems: 'center' }}
    >
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate3d(0, ${bgOffset.toFixed(1)}px, 0)`,
          willChange: 'transform',
          inset: '-80px 0 0 0',
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{ background: overlay }} />

      {/* Content */}
      <div
        ref={contentRef}
        className="container relative"
        style={{
          zIndex: 2,
          paddingTop: 'var(--nav-h)',
          paddingBottom: 80,
          opacity: contentOpacity,
          transform: `translate3d(0, ${-contentOffset.toFixed(1)}px, 0)`,
          willChange: 'opacity, transform',
        }}
      >
        {breadcrumb && (
          <nav className="breadcrumb" style={{ marginBottom: 24, color: 'rgba(255,255,255,0.75)' }} aria-label="Breadcrumb">
            {breadcrumb.map((b, i) =>
              i === breadcrumb.length - 1 ? (
                <span key={i} className="current" style={{ color: 'rgba(255,255,255,0.95)' }}>{b.label}</span>
              ) : (
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <a href={b.to} onClick={(e) => { e.preventDefault(); document.querySelector(b.to)?.scrollIntoView({ behavior: 'smooth' }); }}>{b.label}</a>
                  <span className="ms" style={{ fontSize: 16 }}>chevron_right</span>
                </span>
              )
            )}
          </nav>
        )}
        {eyebrow && <span className="chip chip-glass" style={{ marginBottom: 20 }}>{eyebrow}</span>}
        <h1
          className="font-display-lg text-white"
          style={{
            maxWidth: 720,
            fontSize: 'clamp(34px, 5.5vw, 64px)',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-white" style={{ maxWidth: 600, marginTop: 20, fontSize: 18, opacity: 0.92 }}>
            {subtitle}
          </p>
        )}
        {children && <div style={{ marginTop: 32 }}>{children}</div>}
      </div>

      {/* Scroll hint */}
      {showScrollHint && (
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
            opacity: contentOpacity,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 28,
              height: 44,
              borderRadius: 14,
              border: '2px solid rgba(255,255,255,0.5)',
              margin: '0 auto 8px',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: 4,
                height: 10,
                borderRadius: 2,
                background: '#fff',
                position: 'absolute',
                top: 8,
                left: '50%',
                transform: 'translateX(-50%)',
                animation: reducedMotion ? 'none' : 'scrollBounce 2s ease-in-out infinite',
              }}
            />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Scroll to explore
          </p>
        </div>
      )}
    </section>
  );
}
