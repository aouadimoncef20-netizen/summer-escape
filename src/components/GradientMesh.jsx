import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * GradientMesh — animated gradient mesh background for hero sections.
 * Respects prefers-reduced-motion (shows static gradient).
 */

const meshKeyframes = `
@keyframes meshFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(5%, 8%) scale(1.05); }
  50% { transform: translate(-3%, 12%) scale(0.98); }
  75% { transform: translate(8%, -4%) scale(1.02); }
}
@keyframes meshFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(-7%, 5%) scale(1.08); }
  50% { transform: translate(4%, -6%) scale(0.95); }
  75% { transform: translate(-2%, 8%) scale(1.03); }
}
@keyframes meshFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(6%, -4%) scale(1.06); }
  66% { transform: translate(-5%, 7%) scale(0.97); }
}
`;

const blobStyle = (bg, anim, dur) => ({
  position: 'absolute',
  borderRadius: '50%',
  filter: 'blur(80px)',
  opacity: 0.5,
  background: bg,
  animation: anim,
  willChange: 'transform',
});

export default function GradientMesh({ className = '', style = {}, colors = {} }) {
  const reducedMotion = useReducedMotion();
  const c1 = colors.c1 || 'rgba(43, 127, 255, 0.4)';
  const c2 = colors.c2 || 'rgba(57, 197, 187, 0.35)';
  const c3 = colors.c3 || 'rgba(255, 179, 71, 0.3)';

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} style={style}>
      <style>{meshKeyframes}</style>
      <div style={{
        ...blobStyle(c1, reducedMotion ? 'none' : 'meshFloat1 12s ease-in-out infinite', '12s'),
        width: '60%', height: '60%', top: '-10%', left: '-10%',
      }} />
      <div style={{
        ...blobStyle(c2, reducedMotion ? 'none' : 'meshFloat2 15s ease-in-out infinite', '15s'),
        width: '50%', height: '50%', bottom: '-15%', right: '-10%',
      }} />
      <div style={{
        ...blobStyle(c3, reducedMotion ? 'none' : 'meshFloat3 18s ease-in-out infinite', '18s'),
        width: '40%', height: '40%', top: '30%', left: '40%',
      }} />
    </div>
  );
}
