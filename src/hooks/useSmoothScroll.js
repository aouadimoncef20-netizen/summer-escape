import { useCallback, useEffect, useState } from 'react';

/**
 * useSmoothScroll — smooth scroll to a target element or position.
 * Handles fixed navbar offset automatically.
 */
export default function useSmoothScroll(offset = 80) {
  const scrollTo = useCallback((target) => {
    if (!target) return;
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }, [offset]);

  return scrollTo;
}

/**
 * useScrollProgress — Returns 0-1 progress of page scroll.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}

/**
 * useElementScrollProgress — Returns 0-1 how much an element is scrolled through viewport.
 */
export function useElementScrollProgress() {
  const [ref, setRef] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref) return;
    let raf = 0;
    const update = () => {
      const rect = ref.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = viewH + rect.height;
      const scrolled = viewH - rect.top;
      setProgress(Math.max(0, Math.min(1, scrolled / total)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref]);

  return [setRef, progress];
}
