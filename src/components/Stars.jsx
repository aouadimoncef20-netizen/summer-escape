import { memo } from 'react';

/**
 * Star rating display with half-star support (Material Symbols icons).
 */
const Stars = memo(function Stars({ rating = 0, size = 18, color = '#ffb347', emptyColor = '#c1c6d7' }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3 && rating - fullStars < 0.8;
  const roundedUp = rating - fullStars >= 0.8;
  const totalFull = roundedUp ? fullStars + 1 : fullStars;

  return (
    <span className="stars inline-flex gap-px" aria-label={`Rated ${rating} out of 5`} style={{ fontSize: size }}>
      {[1, 2, 3, 4, 5].map((i) => {
        let filled = false;
        let half = false;

        if (i <= totalFull) {
          filled = true;
        } else if (i === totalFull + 1 && hasHalf) {
          half = true;
        }

        return (
          <span
            key={i}
            className={`ms inline-block relative ${filled ? 'ms-fill' : ''}`}
            style={{ color: filled || half ? color : emptyColor }}
          >
            {half ? (
              <>
                <span className="absolute" style={{ color: emptyColor }}>star</span>
                <span className="ms relative" style={{ clipPath: 'inset(0 50% 0 0)' }}>star</span>
              </>
            ) : (
              'star'
            )}
          </span>
        );
      })}
    </span>
  );
});

export default Stars;
