import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * useScrollReveal — IntersectionObserver-based scroll reveal.
 * Returns a ref and a boolean `isVisible`.
 *
 * @param {Object} opts
 * @param {number} opts.threshold - Visibility threshold (0-1, default 0.15)
 * @param {string} opts.rootMargin - Root margin (default '0px 0px -60px 0px')
 * @param {boolean} opts.once - Only trigger once (default true)
 * @param {number} opts.delay - Delay in ms before revealing
 */
export default function useScrollReveal({
  threshold = 0.15,
  rootMargin = '0px 0px -60px 0px',
  once = true,
  delay = 0,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            setTimeout(() => setIsVisible(true), delay);
          } else {
            setIsVisible(true);
          }
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, delay]);

  return { ref, isVisible };
}

/**
 * useScrollRevealGroup — Reveals a list of children with staggered delays.
 * Returns a container ref and an array of booleans.
 */
export function useScrollRevealGroup(count, { stagger = 100, ...opts } = {}) {
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(() => new Array(count).fill(false));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(new Array(count).fill(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          for (let i = 0; i < count; i++) {
            setTimeout(() => {
              setVisible((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, i * stagger);
          }
          observer.unobserve(el);
        }
      },
      { threshold: opts.threshold || 0.1, rootMargin: opts.rootMargin || '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [count, stagger, opts.threshold, opts.rootMargin]);

  return { containerRef, visible };
}
