import { memo } from 'react';
import Stars from './Stars';
import Img from './Img';

/**
 * Testimonial card — quote, avatar, name, origin, rating.
 */
const TestimonialCard = memo(function TestimonialCard({ name, origin, text, rating, avatar }) {
  return (
    <figure className="card p-32" style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <span className="font-display-lg absolute" style={{ top: 12, right: 24, color: 'rgba(43,127,255,0.12)', lineHeight: 1 }}>
        "
      </span>
      <Stars rating={rating} size={17} />
      <blockquote className="text-muted" style={{ margin: '16px 0 24px', flex: 1, fontSize: 16, fontStyle: 'italic' }}>
        {text}
      </blockquote>
      <figcaption className="flex items-center gap-16">
        <Img
          src={avatar}
          alt={name}
          style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <p style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{name}</p>
          <p className="text-primary" style={{ fontSize: 13, fontWeight: 600 }}>{origin}</p>
        </div>
      </figcaption>
    </figure>
  );
});

export default TestimonialCard;
