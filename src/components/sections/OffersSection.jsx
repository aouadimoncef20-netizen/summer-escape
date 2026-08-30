import { Link } from 'react-router-dom';
import { home } from '../../data/site';
import Img from '../Img';
import SectionHeading from '../SectionHeading';
import HorizontalScroller from '../HorizontalScroller';
import Reveal from '../Reveal';

export default function OffersSection() {
  return (
    <section className="section bg-bg">
      <div className="container">
        <SectionHeading eyebrow={home.offers.eyebrow} title={home.offers.title} />
      </div>
      <div style={{ paddingLeft: 'var(--margin-mobile)', paddingRight: 'var(--margin-mobile)' }}>
        <Reveal>
          <HorizontalScroller
            itemWidth={300}
            gap={24}
            showDots={true}
            className="mt-10"
          >
            {home.offers.items.map((o) => (
              <Link
                key={o.id}
                to={o.to}
                className="card overflow-hidden relative card-lift block p-0 w-[280px]"
                style={{ borderRadius: 'var(--r-lg)' }}
                aria-label={`${o.name} — save up to ${o.save}, from $${o.from.toLocaleString()}`}
              >
                <div className="img-zoom relative h-[170px]">
                  <Img src={o.image} alt={o.name} className="w-full h-full object-cover" />
                  <span className="badge badge-sale absolute top-3 left-3">{o.tag}</span>
                </div>
                <div className="p-16">
                  <h3 className="font-headline-md text-[15px] mb-2">{o.name}</h3>
                  <p className="inline-flex items-center gap-1 text-[12px] mb-3" style={{ color: 'var(--secondary-dark)', background: 'rgba(57,197,187,0.12)', borderRadius: 999, padding: '4px 10px' }}>
                    <span className="ms ms-fill text-[13px]">local_fire_department</span>
                    Save up to {o.save}
                  </p>
                  <div className="flex items-end justify-between">
                    <p className="text-[12px]" style={{ color: 'var(--text-variant)' }}>{o.duration}</p>
                    <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', lineHeight: 1 }}>
                      ${o.from.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </HorizontalScroller>
        </Reveal>
      </div>
    </section>
  );
}
