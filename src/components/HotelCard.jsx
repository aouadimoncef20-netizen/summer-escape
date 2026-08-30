import { memo } from 'react';
import Stars from './Stars';
import Img from './Img';

/**
 * Hotel card — image, name, location, nightly rate, rating, note.
 */
const HotelCard = memo(function HotelCard({ name, location, price, rating, image, note }) {
  return (
    <article className="card overflow-hidden">
      <div className="dest-card-img" style={{ height: 200 }}>
        <Img src={image} alt={`${name} hotel in ${location}`} />
        <span className="chip chip-dark absolute" style={{ top: 16, right: 16 }}>
          <span className="ms ms-fill" style={{ color: '#ffb347', fontSize: 16 }}>star</span>
          {rating.toFixed(1)}
        </span>
      </div>
      <div className="p-24">
        <h3 className="font-headline-md" style={{ marginBottom: 2 }}>{name}</h3>
        <p className="text-primary" style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>
          <span className="ms" style={{ fontSize: 15, verticalAlign: -3, marginRight: 4 }}>location_on</span>
          {location}
        </p>
        {note && <p className="text-muted" style={{ fontSize: 14, marginBottom: 12 }}>{note}</p>}
        <div className="flex justify-between items-center" style={{ marginTop: 8 }}>
          <p className="font-headline-md text-primary" style={{ fontWeight: 700 }}>
            ${price}
            <span className="text-muted" style={{ fontSize: 13, fontWeight: 400 }}>/night</span>
          </p>
          <Stars rating={rating} size={15} />
        </div>
      </div>
    </article>
  );
});

export default HotelCard;
