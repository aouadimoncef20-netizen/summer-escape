import { useReducedMotion } from '../hooks/useMediaQuery';

/**
 * Skeleton — loading placeholder with shimmer animation.
 * Respects prefers-reduced-motion (shows static placeholder).
 */

const shimmerClass = 'relative overflow-hidden rounded-md bg-surface-low';

const shimmerKeyframes = `
@keyframes skeletonShimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
`;

export function SkeletonBlock({ width = '100%', height = 200, borderRadius, className = '', style = {} }) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <style>{shimmerKeyframes}</style>
      <div
        className={`${shimmerClass} ${className}`}
        style={{ width, height, borderRadius: borderRadius || undefined, ...style }}
        aria-hidden="true"
      >
        {!reducedMotion && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
              animation: 'skeletonShimmer 1.5s ease-in-out infinite',
            }}
          />
        )}
      </div>
    </>
  );
}

export function SkeletonText({ lines = 3, lineHeight = 16, gap = 10, className = '', style = {} }) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <style>{shimmerKeyframes}</style>
      <div className={`flex flex-col ${className}`} style={{ gap, ...style }} aria-hidden="true">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`${shimmerClass} relative overflow-hidden`}
            style={{ width: i === lines - 1 ? '60%' : '100%', height: lineHeight, borderRadius: lineHeight / 2 }}
          >
            {!reducedMotion && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                  animation: `skeletonShimmer 1.5s ease-in-out infinite ${i * 100}ms`,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export function SkeletonCard({ className = '', style = {} }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`} style={style}>
      <SkeletonBlock height={200} borderRadius="var(--r-md)" />
      <SkeletonText lines={2} lineHeight={18} gap={8} />
    </div>
  );
}

export default SkeletonBlock;
