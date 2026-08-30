import { useRef, useEffect, useState, Children } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * StaggerReveal — reveals its children with staggered delays as they scroll into view.
 * Respects prefers-reduced-motion.
 */
export default function StaggerReveal({
  children,
  stagger = 80,
  direction = 'up', // up | down | left | right | scale
  threshold = 0.1,
  className = '',
  style = {},
  asList = false,
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(reducedMotion);
  const items = Children.toArray(children);

  useEffect(() => {
    if (reducedMotion) { setIsVisible(true); return; }
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setIsVisible(true); return; }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, reducedMotion]);

  const getHiddenStyle = () => {
    switch (direction) {
      case 'up': return { opacity: 0, transform: 'translateY(40px)' };
      case 'down': return { opacity: 0, transform: 'translateY(-40px)' };
      case 'left': return { opacity: 0, transform: 'translateX(-40px)' };
      case 'right': return { opacity: 0, transform: 'translateX(40px)' };
      case 'scale': return { opacity: 0, transform: 'scale(0.85)' };
      default: return { opacity: 0, transform: 'translateY(40px)' };
    }
  };

  return (
    <div ref={ref} className={className} style={{ ...style }} role={asList ? 'list' : undefined}>
      {items.map((child, i) => (
        <div
          key={i}
          role={asList ? 'listitem' : undefined}
          style={{
            ...(isVisible ? { opacity: 1, transform: 'translate(0,0) scale(1)' } : getHiddenStyle()),
            transition: reducedMotion ? 'none' : `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms`,
            willChange: reducedMotion ? 'auto' : 'opacity, transform',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
