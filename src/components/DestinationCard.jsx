import { memo } from 'react';
import { Link } from 'react-router-dom';
import Img from './Img';

/**
 * Destination preview card — image, name, duration, price, rating.
 * Used on Home ("Popular Destinations") and the Destinations overview.
 */
const DestinationCard = memo(function DestinationCard({ name, image, price, duration, rating, to, caption }) {
  return (
    <Link to={to} className="dest-card" aria-label={`Explore ${name}`}>
      <div className="dest-card-img">
        <Img src={image} alt={caption || name} />
        <span className="chip chip-glass absolute" style={{ top: 16, left: 16 }}>
          {duration}
        </span>
        <span className="chip chip-dark absolute" style={{ top: 16, right: 16 }}>
          <span className="ms ms-fill" style={{ color: '#ffb347', fontSize: 16 }}>star</span>
          {rating}
        </span>
      </div>
      <div className="p-24" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <h3 className="font-headline-md" style={{ marginBottom: 4 }}>{name}</h3>
          <p className="text-muted" style={{ fontSize: 14 }}>From</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p className="font-headline-md text-primary" style={{ fontWeight: 700 }}>${price.toLocaleString()}</p>
          <p className="text-muted" style={{ fontSize: 14 }}>per person</p>
        </div>
      </div>
    </Link>
  );
});

export default DestinationCard;
