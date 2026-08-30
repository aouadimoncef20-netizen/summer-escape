import { memo } from 'react';
import Reveal from './Reveal';

/**
 * Centered / left section heading with eyebrow + title + subtitle.
 */
const SectionHeading = memo(function SectionHeading({ eyebrow, title, subtitle, align = 'center', light }) {
  const isCenter = align === 'center';
  return (
    <Reveal className={isCenter ? 'text-center' : ''}>
      <span className="eyebrow" style={light ? { color: 'var(--tertiary)' } : undefined}>{eyebrow}</span>
      <h2
        className="font-headline-lg"
        style={{
          marginTop: 12,
          maxWidth: isCenter ? 640 : 560,
          marginLeft: isCenter ? 'auto' : undefined,
          marginRight: isCenter ? 'auto' : undefined,
          color: light ? '#fff' : undefined,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-muted"
          style={{
            marginTop: 16,
            maxWidth: isCenter ? 600 : 560,
            marginLeft: isCenter ? 'auto' : undefined,
            marginRight: isCenter ? 'auto' : undefined,
            color: light ? 'rgba(255,255,255,0.85)' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
      <div className={`divider ${isCenter ? '' : 'divider-left'}`} />
    </Reveal>
  );
});

export default SectionHeading;
