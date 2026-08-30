import { useRef, useCallback } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * MagneticButton — a button that subtly follows the cursor on hover.
 * Respects prefers-reduced-motion.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.3,
  style = {},
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();

  const onMove = useCallback((e) => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * strength;
    const dy = (e.clientY - cy) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.02)`;
  }, [strength, reducedMotion]);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (el) el.style.transform = 'translate3d(0, 0, 0) scale(1)';
  }, []);

  return (
    <button
      ref={ref}
      className={className}
      style={{
        transition: reducedMotion ? 'none' : 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: reducedMotion ? 'auto' : 'transform',
        ...style,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...props}
    >
      {children}
    </button>
  );
}
