import { useState, useEffect } from 'react';

/**
 * useMediaQuery — React hook for CSS media queries.
 * @param {string} query - CSS media query string, e.g. '(min-width: 768px)'
 * @returns {boolean} - Whether the media query matches
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    setMatches(mq.matches);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/**
 * useReducedMotion — Returns true if user prefers reduced motion.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/**
 * useIsMobile — Returns true if viewport < 768px.
 */
export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)');
}

/**
 * useIsTablet — Returns true if viewport 768-1023px.
 */
export function useIsTablet() {
  return useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
}

/**
 * useIsDesktop — Returns true if viewport >= 1024px.
 */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}
