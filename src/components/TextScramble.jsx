import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * TextScramble — animates text by randomizing characters before settling.
 * Respects prefers-reduced-motion (shows final text immediately).
 */
const CHARS = '!<>-_\\/[]{}—=+*^?#_ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function TextScramble({ text, duration = 800, delay = 0, className = '', style = {} }) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(reducedMotion ? text : '');
  const elRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (reducedMotion) { setDisplay(text); return; }
    const el = elRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') { setDisplay(text); return; }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          obs.unobserve(entry.target);

          const startTime = performance.now() + delay;
          const len = text.length;
          const frameTime = duration / len;

          const tick = (now) => {
            const elapsed = now - startTime;
            if (elapsed < 0) { requestAnimationFrame(tick); return; }

            const progress = Math.min(1, elapsed / duration);
            const idx = Math.floor(progress * len);

            let result = '';
            for (let i = 0; i < len; i++) {
              if (i < idx) {
                result += text[i];
              } else if (text[i] === ' ') {
                result += ' ';
              } else {
                result += CHARS[Math.floor(Math.random() * CHARS.length)];
              }
            }
            setDisplay(result);

            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplay(text);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [text, duration, delay, reducedMotion]);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`} style={style}>
      {display}
    </span>
  );
}
