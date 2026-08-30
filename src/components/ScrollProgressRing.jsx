import { useEffect, useState } from 'react';

/**
 * ScrollProgressRing — circular progress indicator that fills as user scrolls.
 * Can be attached to any scrollable element or the whole page.
 */
export default function ScrollProgressRing({
  size = 40,
  stroke = 3,
  color = 'var(--primary)',
  bgColor = 'var(--outline-variant)',
  target = null, // null = whole page
  className = '',
  style = {},
}) {
  const [progress, setProgress] = useState(0);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;

  useEffect(() => {
    const el = target ? (typeof target === 'string' ? document.querySelector(target) : target) : document.documentElement;
    if (!el) return;

    let raf = 0;
    const update = () => {
      if (target) {
        const max = el.scrollHeight - el.clientHeight;
        setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    const scrollEl = target ? el : window;
    if (target) scrollEl.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      if (target) scrollEl.removeEventListener('scroll', onScroll);
    };
  }, [target]);

  return (
    <svg
      width={size}
      height={size}
      className={className}
      style={{ transform: 'rotate(-90deg)', ...style }}
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={bgColor}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.1s linear' }}
      />
    </svg>
  );
}
