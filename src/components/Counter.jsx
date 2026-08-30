import { useRef, useEffect, useState } from 'react';

/**
 * Animated counter — counts up from 0 to `value` when scrolled into view.
 * Supports configurable easing, duration, threshold.
 * Respects prefers-reduced-motion (jumps to final value).
 */
export default function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1600,
  easing = 'cubic', // 'cubic' | 'quartic' | 'easeOut'
  threshold = 0.4,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    const easingFn = {
      cubic: (t) => 1 - Math.pow(1 - t, 3),
      quartic: (t) => 1 - Math.pow(1 - t, 4),
      easeOut: (t) => 1 - Math.pow(1 - t, 3),
    }[easing] || ((t) => 1 - Math.pow(1 - t, 3));

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (now) => {
              const t = Math.min(1, (now - start) / duration);
              setDisplay(Math.round(value * easingFn(t)));
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            obs.disconnect();
          }
        });
      },
      { threshold }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration, easing, threshold]);

  const formatted =
    typeof value === 'number' && value >= 1000
      ? display.toLocaleString('en-US')
      : String(display);

  return (
    <span
      ref={ref}
      className={`tabular-nums ${className}`}
      style={{ fontVariantNumeric: 'tabular-nums', ...style }}
    >
      {prefix}{formatted}{suffix}
    </span>
  );
}
