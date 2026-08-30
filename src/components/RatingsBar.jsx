import Stars from './Stars';
import Reveal from './Reveal';

/**
 * Aggregate ratings & trust strip (Ritz Tours style review bar):
 * average star rating, verified review count, recommendation rate
 * and support promise — shown above testimonials/reviews sections.
 */
export default function RatingsBar({ average = 4.8, total = '1,200+', recommend = '98%', support = '24/7' }) {
  const stat = (value, label) => (
    <div className="text-center" style={{ borderLeft: '1px solid var(--outline-variant)', paddingLeft: 40 }}>
      <p className="font-display-lg text-primary" style={{ fontSize: 28, fontWeight: 800 }}>{value}</p>
      <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>{label}</p>
    </div>
  );

  return (
    <Reveal>
      <div
        className="card p-32 flex flex-wrap justify-center items-center gap-40"
        style={{ marginTop: 48, maxWidth: 900, marginLeft: 'auto', marginRight: 'auto', boxShadow: 'var(--shadow-sm)' }}
        aria-label={`Rated ${average} out of 5 from ${total} verified reviews`}
      >
        <div className="text-center">
          <div className="flex items-center justify-center gap-8">
            <Stars rating={average} size={24} />
            <span className="font-display-lg text-primary" style={{ fontSize: 28, fontWeight: 800 }}>{average}</span>
          </div>
          <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>{total} verified reviews</p>
        </div>
        {stat(recommend, 'would recommend us')}
        {stat(support, 'concierge support')}
        <span className="chip" style={{ background: 'rgba(57,197,187,0.14)', color: 'var(--secondary-dark)', padding: '10px 18px' }}>
          <span className="ms ms-fill" style={{ fontSize: 16 }}>verified_user</span>
          Verified Travelers
        </span>
      </div>
    </Reveal>
  );
}
