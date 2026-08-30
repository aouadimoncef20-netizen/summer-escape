import { useEffect, useRef } from 'react';

/**
 * Subtle scroll parallax for background layers.
 * Applies `translate3d(0, offset, 0)` via rAF — transform-only, and
 * completely disabled when the user prefers reduced motion.
 *
 * @param {number} strength 0–1 — fraction of scroll applied to the layer
 * @returns ref to attach to the layer element
 */
export default function useParallax(strength = 0.25) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (typeof window.requestAnimationFrame !== 'function') return undefined;

    let raf = 0;
    const update = () => {
      const offset = window.scrollY * strength;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [strength]);

  return ref;
}
