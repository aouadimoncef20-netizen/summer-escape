import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * ImageReveal — reveals an image with a diagonal clip-path wipe.
 * Respects prefers-reduced-motion (shows image immediately).
 */
export default function ImageReveal({
  src,
  alt = '',
  className = '',
  style = {},
  direction = 'left', // 'left' | 'right' | 'up' | 'down'
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) { setIsVisible(true); return; }
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setIsVisible(true); return; }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  const clipPaths = {
    left: { hidden: 'polygon(0 0, 0 0, 0 100%, 0 100%)', visible: 'polygon(0 0, 110% 0, 100% 100%, 0 100%)' },
    right: { hidden: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', visible: 'polygon(0 0, 100% 0, 100% 100%, -10% 100%)' },
    up: { hidden: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)', visible: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
    down: { hidden: 'polygon(0 0, 100% 0, 100% 0, 0 0)', visible: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' },
  };

  const clip = clipPaths[direction] || clipPaths.left;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        clipPath: reducedMotion ? clip.visible : (isVisible ? clip.visible : clip.hidden),
        transition: reducedMotion ? 'none' : 'clip-path 1s cubic-bezier(0.22, 1, 0.36, 1)',
        ...style,
      }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover block" loading="lazy" />
    </div>
  );
}
