import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Img from './Img';

/**
 * ImageParallax — image that scales and translates as you scroll past it.
 * Respects prefers-reduced-motion.
 */
export default function ImageParallax({
  src,
  alt,
  scale = 1.15,
  offset = 0.15,
  style = {},
  className = '',
  ...props
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) { setProgress(1); return; }
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const total = viewH + rect.height;
      const scrolled = viewH - rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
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
  }, [reducedMotion]);

  const currentScale = 1 + (scale - 1) * progress;
  const translateY = (0.5 - progress) * 100 * offset;

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${className}`}
      style={{ ...style, position: 'relative' }}
    >
      <Img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: reducedMotion ? 'none' : `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${currentScale.toFixed(4)})`,
          transition: reducedMotion ? 'none' : 'transform 0.05s linear',
          willChange: reducedMotion ? 'auto' : 'transform',
          display: 'block',
        }}
        {...props}
      />
    </div>
  );
}
