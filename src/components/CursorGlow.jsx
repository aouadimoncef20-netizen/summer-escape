import { useRef, useEffect, useCallback, useState } from 'react';
import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * CursorGlow — adds a subtle glow effect that follows the cursor.
 * Wraps a container and applies glow to child `.glow-target` elements.
 * Respects prefers-reduced-motion.
 */
export default function CursorGlow({ children, className = '', color = 'rgba(43, 127, 255, 0.15)', radius = 200 }) {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  const onMouseMove = useCallback((e) => {
    if (reducedMotion || !containerRef.current || !glowRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.transform = `translate(${x - radius}px, ${y - radius}px)`;
    if (!active) setActive(true);
  }, [reducedMotion, radius, active]);

  const onMouseLeave = useCallback(() => {
    setActive(false);
  }, []);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          width: radius * 2,
          height: radius * 2,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          pointerEvents: 'none',
          opacity: active ? 1 : 0,
          transition: 'opacity 0.3s ease',
          zIndex: 0,
        }}
      />
      <div className="relative z-[1]">
        {children}
      </div>
    </div>
  );
}
