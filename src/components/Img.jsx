import { memo } from 'react';

/** Derive the WebP path for an image path (no-op if not jpg/png). */
export const toWebp = (path) => (path ? path.replace(/\.(jpe?g|png)$/i, '.webp') : path);

/**
 * Performance-friendly image — drop-in replacement for <img>.
 * Serves WebP (identical pixels, ~45% smaller) with the original
 * JPEG/PNG as fallback, lazy-loads below the fold, async-decodes,
 * and accepts explicit dimensions to prevent layout shift.
 */
function Img({ src, alt = '', eager = false, className, style, width, height, sizes }) {
  const webp = toWebp(src);
  return (
    <picture>
      <source srcSet={webp} type="image/webp" sizes={sizes} />
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className={className}
        style={style}
        width={width}
        height={height}
      />
    </picture>
  );
}

export default memo(Img);
