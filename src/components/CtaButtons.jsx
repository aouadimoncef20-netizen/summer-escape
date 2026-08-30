import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

/**
 * Shared CTA button pair — used in CTASection, PageHero, etc.
 */
export default function CtaButtons({
  primaryLabel = 'Plan My Trip',
  primaryTo = '/contact',
  secondaryLabel = 'View Packages',
  secondaryTo = '/packages',
  variant = 'hero', // 'hero' | 'section'
  className = '',
}) {
  const isHero = variant === 'hero';

  return (
    <div className={`flex flex-wrap gap-16 ${className}`}>
      <Link to={primaryTo} className="no-underline">
        <MagneticButton
          className={`btn ${isHero ? 'btn-white btn-lg' : 'btn-primary btn-lg'}`}
          strength={0.15}
        >
          <span className="ms">flight_takeoff</span> {primaryLabel}
        </MagneticButton>
      </Link>
      <Link to={secondaryTo} className="no-underline">
        <MagneticButton
          className={`btn ${isHero ? 'btn-glass btn-lg' : 'btn-outline btn-lg'}`}
          strength={0.15}
        >
          {secondaryLabel} <span className="ms">arrow_forward</span>
        </MagneticButton>
      </Link>
    </div>
  );
}
