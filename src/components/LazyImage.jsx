import { useState, useRef, useEffect } from 'react';
import Img from './Img';

/**
 * LazyImage — enhanced image with blur-up placeholder + retry on error.
 * Falls back gracefully on load failure.
 */
export default function LazyImage({
  src,
  alt = '',
  width,
  height,
  className = '',
  style = {},
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  // IntersectionObserver for lazy loading
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setInView(true); return; }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.unobserve(entry.target);
        }
      },
      { rootMargin: '200px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onLoad = () => setLoaded(true);
  const onError = () => {
    if (!error) {
      setError(true);
      // Retry once after 2s
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ width: width || '100%', height: height || 'auto', ...style }}
    >
      {/* Blur-up placeholder */}
      {!loaded && !error && (
        <div
          className="absolute inset-0 transition-opacity duration-slow"
          style={{ background: 'linear-gradient(135deg, var(--surface-low) 0%, var(--surface-container) 100%)' }}
        />
      )}

      {/* Error state */}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-low text-outline text-xs">
          <span className="ms text-[24px] mr-2">broken_image</span>
          Failed to load
        </div>
      )}

      {/* Actual image */}
      {inView && !error && (
        <Img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={onLoad}
          onError={onError}
          className="w-full object-cover transition-opacity duration-slow"
          style={{ height: height || 'auto', opacity: loaded ? 1 : 0 }}
          {...props}
        />
      )}
    </div>
  );
}
