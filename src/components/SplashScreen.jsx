import { useEffect, useState } from 'react';
import './SplashScreen.css';

const MESSAGES = [
  'Plotting your route…',
  'Packing the sunsets…',
  'Booking first-class seats…',
  'Chasing golden hour…',
  'Almost ready for takeoff…',
];

const WORDMARK = 'Summer Escape';

/**
 * SPLASH SCREEN — cinematic opening loader.
 * A paper plane flies a curved route across a night-sky gradient while the
 * brand reveals letter by letter, a shimmering bar fills, and travel-themed
 * messages cycle. Auto-dismisses after ~3s (or ~0.9s for reduced-motion
 * users); clicking anywhere skips the animation instantly.
 */
export default function SplashScreen() {
  const [phase, setPhase] = useState('loading'); // loading → leaving → gone
  const [msg, setMsg] = useState(0);

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cycle loading messages
  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 700);
    return () => clearInterval(t);
  }, []);

  // Auto-dismiss (shortened for reduced motion)
  useEffect(() => {
    const t = setTimeout(() => setPhase('leaving'), reduce ? 900 : 3000);
    return () => clearTimeout(t);
  }, [reduce]);

  // Unmount after the exit transition
  useEffect(() => {
    if (phase !== 'leaving') return;
    const t = setTimeout(() => setPhase('gone'), 650);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`splash ${phase === 'leaving' ? 'splash-leaving' : ''}`}
      onClick={() => setPhase('leaving')}
      role="status"
      aria-label="Loading Summer Escape Travel"
    >
      {/* Night sky backdrop */}
      <div className="splash-bg" aria-hidden="true">
        <span className="splash-cloud c1" />
        <span className="splash-cloud c2" />
        <span className="splash-cloud c3" />
        <span className="splash-star s1" />
        <span className="splash-star s2" />
        <span className="splash-star s3" />
        <span className="splash-star s4" />
      </div>

      <button type="button" className="splash-skip" onClick={(e) => { e.stopPropagation(); setPhase('leaving'); }}>
        Skip
      </button>

      <div className="splash-inner">
        {/* Plane tracing a route across the sky */}
        <div className="splash-route" aria-hidden="true">
          <svg viewBox="0 0 380 240" className="splash-svg">
            <defs>
              <path id="splash-route" d="M 40 218 C 110 60, 250 28, 356 42" fill="none" />
            </defs>
            {/* Route being drawn in */}
            <use href="#splash-route" className="splash-routebase" />
            {/* Flowing dashed trail */}
            <use href="#splash-route" className="splash-trail" />
            {/* Paper plane following the route */}
            <g className="splash-plane">
              <path
                d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"
                transform="scale(1.5) translate(-12 -12)"
                fill="#fff"
              />
              <animateMotion dur="2.4s" repeatCount="indefinite" rotate="auto">
                <mpath href="#splash-route" />
              </animateMotion>
            </g>
          </svg>
        </div>

        {/* Brand */}
        <div className="splash-brand">
          <div className="splash-logo">
            <img src="/images/img-0059.jpg" alt="" />
          </div>
          <h1 className="splash-wordmark" aria-label="Summer Escape">
            {WORDMARK.split('').map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.25 + i * 0.055}s` }}>{ch === ' ' ? ' ' : ch}</span>
            ))}
          </h1>
          <p className="splash-tagline">Luxury Travel Experts</p>
        </div>

        {/* Loader */}
        <div className="splash-loader" aria-hidden="true">
          <div className="splash-bar"><span /></div>
          <p className="splash-msg">{MESSAGES[msg]}</p>
        </div>
      </div>
    </div>
  );
}
