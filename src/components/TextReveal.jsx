import { useRef, useEffect, useState, useMemo } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * TextReveal — animates text character-by-character or word-by-word
 * as it enters the viewport. Respects prefers-reduced-motion.
 */
export default function TextReveal({
  text,
  mode = 'words', // 'chars' | 'words'
  delay = 30,
  direction = 'up', // 'up' | 'down' | 'left' | 'right'
  className = '',
  style = {},
  stagger = 25,
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) { setVisible(true); return; }
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return; }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, reducedMotion]);

  const items = useMemo(() => {
    if (mode === 'chars') return text.split('');
    return text.split(' ');
  }, [text, mode]);

  const getTransform = (i) => {
    if (!visible) {
      switch (direction) {
        case 'up': return 'translateY(100%)';
        case 'down': return 'translateY(-100%)';
        case 'left': return 'translateX(100%)';
        case 'right': return 'translateX(-100%)';
        default: return 'translateY(100%)';
      }
    }
    return 'translate(0, 0)';
  };

  return (
    <span ref={ref} className={`inline-block overflow-hidden ${className}`} style={{ ...style, display: 'inline-flex', flexWrap: mode === 'words' ? 'wrap' : 'nowrap', gap: mode === 'words' ? '0.3em' : 0 }}>
      {items.map((item, i) => (
        <span
          key={i}
          className="inline-block"
          style={{
            transform: getTransform(i),
            transition: reducedMotion ? 'none' : `transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms`,
            willChange: reducedMotion ? 'auto' : 'transform',
          }}
        >
          {item}
          {mode === 'words' && <span style={{ width: '0.3em', display: 'inline-block' }} />}
        </span>
      ))}
    </span>
  );
}
