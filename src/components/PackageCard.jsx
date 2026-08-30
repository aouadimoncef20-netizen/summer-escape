import { memo } from 'react';
import { Link } from 'react-router-dom';
import Stars from './Stars';
import Img from './Img';

/**
 * Package preview card — used on Home featured package + Packages page.
 * `onBook` opens the booking modal for this package.
 */
const PackageCard = memo(function PackageCard({
  name,
  image,
  price,
  oldPrice,
  duration,
  destination,
  rating,
  tag,
  text,
  to,
  onBook,
  buttonLabel = 'Book This Trip',
}) {
  return (
    <article className="card overflow-hidden" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="dest-card-img" style={{ height: 200 }}>
        <Img src={image} alt={name} />
        {tag && <span className="badge badge-sale absolute" style={{ top: 12, left: 12 }}>{tag}</span>}
        {oldPrice && (
          <span className="badge badge-primary absolute" style={{ top: 12, right: 12 }}>
            Save ${(oldPrice - price).toLocaleString()}
          </span>
        )}
      </div>
      <div className="p-16 flex flex-col" style={{ flex: 1 }}>
        <div className="flex justify-between items-center mb-2">
          <span className="chip chip-blue" style={{ padding: '3px 10px', fontSize: 12 }}>{duration}</span>
          {rating && <Stars rating={rating} size={14} />}
        </div>
        <h3 className="font-headline-md text-[16px]" style={{ marginBottom: 3 }}>{name}</h3>
        {destination && <p style={{ fontSize: 13, color: 'var(--text-variant)', marginBottom: 6 }}>{destination}</p>}
        {text && <p style={{ fontSize: 14, color: 'var(--text-variant)', marginBottom: 12, flex: 1 }}>{text}</p>}
        <div className="flex justify-between items-center" style={{ marginTop: 'auto', gap: 10 }}>
          <div>
            {oldPrice && (
              <p style={{ fontSize: 13, textDecoration: 'line-through', color: 'var(--outline)' }}>
                ${oldPrice.toLocaleString()}
              </p>
            )}
            <p style={{ fontWeight: 700, fontSize: 18, color: 'var(--primary)' }}>
              ${price.toLocaleString()}
              <span style={{ fontSize: 12, fontWeight: 400, color: 'var(--text-variant)' }}> / person</span>
            </p>
          </div>
          {onBook ? (
            <button className="btn btn-primary btn-sm" onClick={() => onBook({ name, price, destination, duration })}>
              {buttonLabel}
            </button>
          ) : (
            <Link to={to || '/packages'} className="btn btn-primary btn-sm">{buttonLabel}</Link>
          )}
        </div>
      </div>
    </article>
  );
});

export default PackageCard;
