import { useState, useMemo } from 'react';
import { destinations } from '../data/destinations';
import PageHero from '../components/PageHero';
import DestinationCard from '../components/DestinationCard';
import CTASection from '../components/CTASection';
import Tilt from '../components/Tilt';
/* ---- Enhanced components ---- */
import Reveal from '../components/Reveal';
import HorizontalScroller from '../components/HorizontalScroller';
import StaggerReveal from '../components/StaggerReveal';
import Counter from '../components/Counter';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'name', label: 'A – Z' },
];

/**
 * DESTINATIONS OVERVIEW — enhanced with horizontal scroll showcase,
 * staggered card reveals, animated counters, and smooth scroll effects.
 */
export default function Destinations() {
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = useMemo(() => {
    let result = [...destinations];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d) => d.name.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
      );
    }
    switch (sortBy) {
      case 'price-low': result.sort((a, b) => a.priceFrom - b.priceFrom); break;
      case 'price-high': result.sort((a, b) => b.priceFrom - a.priceFrom); break;
      case 'rating': result.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return result;
  }, [sortBy, searchQuery]);
  return (
    <>
      <PageHero
        image="/images/img-0059.jpg"
        eyebrow="Our Destinations"
        title="Five Extraordinary Worlds"
        subtitle="From island temples to African savannahs — discover the destinations our travelers can't stop talking about."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Destinations' }]}
        primary={{ label: 'Explore Packages', to: '/packages' }}
      />

      {/* ============ HORIZONTAL SHOWCASE ============ */}
      <section className="section" style={{ background: 'var(--surface-low)', paddingBottom: 0 }}>
        <div className="container" style={{ paddingBottom: 'var(--stack-md)' }}>
          <Reveal>
            <div className="text-center" style={{ marginBottom: 8 }}>
              <span className="eyebrow">Scroll to Explore</span>
              <h2 className="font-headline-lg" style={{ marginTop: 12 }}>Swipe Through Our Worlds</h2>
              <p className="text-muted" style={{ marginTop: 12, maxWidth: 520, margin: '12px auto 0' }}>
                Drag or scroll horizontally to discover each destination — or tap to dive deeper.
              </p>
            </div>
          </Reveal>
        </div>
        <div style={{ paddingLeft: 'var(--margin-mobile)', paddingRight: 'var(--margin-mobile)' }}>
          <HorizontalScroller
            itemWidth={340}
            gap={24}
            showDots={true}
            showArrows={true}
            style={{ marginTop: 8 }}
          >
            {destinations.map((d) => (
              <Tilt key={d.id} max={6}>
                <div style={{ width: 340 }}>
                  <DestinationCard
                    name={`${d.name}, ${d.country}`}
                    image={d.hero}
                    price={d.priceFrom}
                    duration={d.duration}
                    rating={d.rating}
                    to={`/destinations/${d.id}`}
                    caption={d.tagline}
                  />
                </div>
              </Tilt>
            ))}
          </HorizontalScroller>
        </div>
      </section>

      {/* ============ DESTINATIONS GRID ============ */}
      <section className="section">
        <div className="container">
          {/* Filter/Sort Controls */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-16" style={{ marginBottom: 32 }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <input
                  type="text"
                  className="input"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search destinations"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label htmlFor="dest-sort" className="sr-only">Sort by</label>
                <select
                  id="dest-sort"
                  className="input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ minWidth: 180 }}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </Reveal>

          {filteredDestinations.length === 0 && (
            <div className="text-center" style={{ padding: 48, color: 'var(--text-variant)' }}>
              <span className="ms" style={{ fontSize: 48, display: 'block', marginBottom: 16 }}>search_off</span>
              <p>No destinations match your search. Try a different term.</p>
            </div>
          )}

          <StaggerReveal stagger={120} className="grid-3" asList style={{ marginTop: 8 }}>
            {filteredDestinations.map((d) => (
              <Tilt key={d.id} max={6}>
                <DestinationCard
                  name={`${d.name}, ${d.country}`}
                  image={d.hero}
                  price={d.priceFrom}
                  duration={d.duration}
                  rating={d.rating}
                  to={`/destinations/${d.id}`}
                  caption={d.tagline}
                />
              </Tilt>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ BY THE NUMBERS ============ */}
      <section className="section relative overflow-hidden" style={{ background: 'linear-gradient(120deg, var(--primary), var(--primary-dark))' }}>
        <div className="container relative" style={{ zIndex: 2 }}>
          <Reveal>
            <div className="text-center" style={{ marginBottom: 48 }}>
              <span className="chip chip-glass" style={{ marginBottom: 16 }}>
                <span className="ms" style={{ fontSize: 16 }}>auto_awesome</span>
                By the Numbers
              </span>
              <h2 className="font-display-lg text-white" style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}>
                Our Track Record Speaks
              </h2>
            </div>
          </Reveal>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32 }}>
            {[
              { value: 5, suffix: '', label: 'Destinations' },
              { value: 15, suffix: '+', label: 'Years Experience' },
              { value: 10000, suffix: '+', label: 'Happy Travelers' },
              { value: 98, suffix: '%', label: 'Recommendation Rate' },
            ].map((s, i) => (
              <Reveal key={s.label} animation="fadeUp" delay={i * 100}>
                <div className="text-center">
                  <p className="font-display-lg text-white" style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 800 }}>
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <div className="divider" style={{ margin: '12px auto', background: 'rgba(255,255,255,0.3)' }} />
                  <p className="text-white" style={{ fontSize: 15, opacity: 0.9 }}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUICK FACTS ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <Reveal animation="fadeUp">
            <div className="card p-40" style={{ textAlign: 'center' }}>
              <span className="ms ms-fill" style={{ fontSize: 44, color: 'var(--primary)' }}>auto_awesome</span>
              <h2 className="font-headline-lg" style={{ marginTop: 12 }}>
                Every Journey, Perfectly Designed
              </h2>
              <p className="text-muted" style={{ maxWidth: 560, margin: '14px auto 0' }}>
                Each destination page shows handpicked hotels, day-by-day itineraries, authentic food,
                real traveler reviews and transparent pricing. Pick a world, and we'll take care of the rest.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        image="/images/img-0143.jpg"
        title="Not sure where to start?"
        text="Tell us your dream — we'll match you with the perfect destination, package and resort."
        primary={{ label: 'Get a Free Quote', to: '/contact' }}
        secondary={{ label: 'Browse Packages', to: '/packages' }}
      />
    </>
  );
}
