import { useRef, useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * Reveal — unified scroll-reveal wrapper.
 * Supports 7 animation variants + will-change cleanup.
 * Respects prefers-reduced-motion.
 *
 * Props:
 *   animation — 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleIn' | 'blurIn' | 'slideIn'
 *   delay     — ms delay before animation starts
 *   duration  — animation duration in ms (default 700)
 *   threshold — IntersectionObserver threshold (default 0.15)
 *   as        — element tag (default 'div')
 */
export default function Reveal({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 700,
  threshold = 0.15,
  className = '',
  as: Tag = 'div',
  style = {},
}) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(reducedMotion);
  const [cleaned, setCleaned] = useState(false);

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
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, reducedMotion]);

  // Cleanup will-change after animation completes
  useEffect(() => {
    if (!isVisible || reducedMotion || cleaned) return;
    const timer = setTimeout(() => setCleaned(true), duration + delay + 100);
    return () => clearTimeout(timer);
  }, [isVisible, reducedMotion, cleaned, duration, delay]);

  const animations = {
    fadeUp: {
      hidden: { opacity: 0, transform: 'translateY(40px)' },
      visible: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeDown: {
      hidden: { opacity: 0, transform: 'translateY(-40px)' },
      visible: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeLeft: {
      hidden: { opacity: 0, transform: 'translateX(-50px)' },
      visible: { opacity: 1, transform: 'translateX(0)' },
    },
    fadeRight: {
      hidden: { opacity: 0, transform: 'translateX(50px)' },
      visible: { opacity: 1, transform: 'translateX(0)' },
    },
    scaleIn: {
      hidden: { opacity: 0, transform: 'scale(0.9)' },
      visible: { opacity: 1, transform: 'scale(1)' },
    },
    blurIn: {
      hidden: { opacity: 0, filter: 'blur(12px)', transform: 'translateY(20px)' },
      visible: { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
    },
    slideIn: {
      hidden: { opacity: 0, transform: 'translateY(60px) scale(0.96)' },
      visible: { opacity: 1, transform: 'translateY(0) scale(1)' },
    },
  };

  const anim = animations[animation] || animations.fadeUp;
  const state = isVisible ? anim.visible : anim.hidden;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...state,
        transition: reducedMotion
          ? 'none'
          : `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, filter ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
        willChange: reducedMotion || cleaned ? 'auto' : 'opacity, transform',
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
