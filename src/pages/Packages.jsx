import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { packageFilters, packagesPage, packageCategories, ratings } from '../data/site';
import PackageCard from '../components/PackageCard';
import Img from '../components/Img';
import TestimonialCard from '../components/TestimonialCard';
import FAQ from '../components/FAQ';
import JsonLd from '../components/JsonLd';
import SectionHeading from '../components/SectionHeading';
import RatingsBar from '../components/RatingsBar';
import CTASection from '../components/CTASection';
import { useBooking } from '../components/BookingContext';
/* ---- Enhanced components ---- */
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import StaggerReveal from '../components/StaggerReveal';

const ALL_CARDS = [
  ...packagesPage.featuredCards,
  { id: 'tunisia-coast', name: 'Tunisia Mediterranean Coast', image: '/images/img-0129.jpg', price: 799, duration: '7 Days', destination: 'Tunisia', rating: 4.8, tag: 'Beach Escapes', text: 'Blue-and-white villages, Carthage ruins and golden Sahara dunes.', to: '/destinations/tunisia' },
  { id: 'zanzibar-adventure', name: 'Zanzibar & Serengeti Safari', image: '/images/img-0123.jpg', price: 1850, duration: '8 Days', destination: 'Tanzania', rating: 4.9, tag: 'Adventure', text: 'The Great Migration, Ngorongoro Crater and paradise beaches.', to: '/destinations/tanzania' },
  { id: 'bali-honeymoon', name: 'Bali Royal Honeymoon', image: '/images/img-0013.jpg', price: 1499, duration: '7 Days', destination: 'Bali', rating: 4.9, tag: 'Honeymoon', text: 'Private pool villas, spa rituals and sunset dinners for two.', to: '/destinations/bali' },
  { id: 'dubai-family', name: 'Dubai Family Fun', image: '/images/img-0002.jpg', price: 1199, duration: '6 Days', destination: 'Dubai', rating: 4.8, tag: 'Family Fun', text: 'Aquaventure, Global Village and desert adventures for all ages.', to: '/destinations/dubai' },
  { id: 'tunisia-wellness', name: 'Tunisia Wellness Retreat', image: '/images/img-0091.jpg', price: 999, duration: '5 Days', destination: 'Tunisia', rating: 4.7, tag: 'Wellness', text: 'Thalasso spas, beachfront yoga and golden-hour medinas.', to: '/destinations/tunisia' },
];

const REGION_DESTINATIONS = {
  'Asia & Pacific': ['Bali'],
  'Middle East': ['Dubai'],
  'Europe': ['Spain'],
  'Africa': ['Tunisia', 'Tanzania'],
};

/**
 * PACKAGES PAGE — enhanced with horizontal scroll showcase,
 * animated counters, staggered card reveals, magnetic buttons,
 * and smooth section transitions.
 */
export default function Packages() {
  const { openBooking } = useBooking();
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('Any Type');
  const [region, setRegion] = useState('All Destinations');
  const [maxPrice, setMaxPrice] = useState(packageFilters.priceRange.max);

  const filtered = useMemo(() => ALL_CARDS.filter((c) => {
    const matchCat = category === 'All' || c.tag === category;
    const matchType = type === 'Any Type' || c.tag === type;
    const matchRegion = region === 'All Destinations' || REGION_DESTINATIONS[region].some((d) => c.destination.includes(d));
    const matchPrice = c.price <= maxPrice;
    return matchCat && matchType && matchRegion && matchPrice;
  }), [category, type, region, maxPrice]);

  const bookCard = (c) => openBooking({
    destination: c.destination.split(',')[0],
    name: c.name,
    price: c.price,
    duration: c.duration,
  });

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: packagesPage.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="relative overflow-hidden" style={{ paddingTop: 'var(--nav-h)', paddingBottom: 48 }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, var(--surface-low), var(--surface))' }} />
        <div className="container relative" style={{ paddingTop: 64 }}>
          <Reveal animation="fadeUp">
            <span className="chip chip-blue" style={{ marginBottom: 20 }}>
              <span className="ms" style={{ fontSize: 16 }}>workspace_premium</span>
              {packagesPage.hero.eyebrow}
            </span>
            <h1 className="font-display-lg" style={{ fontSize: 'clamp(36px, 5.5vw, 72px)' }}>{packagesPage.hero.title}</h1>
            <p className="text-muted" style={{ maxWidth: 560, marginTop: 16, fontSize: 17 }}>
              {packagesPage.hero.subtitle}
            </p>
          </Reveal>

          {/* Bento hero with staggered reveal */}
          <Reveal animation="fadeUp" delay={150}>
            <div className="bento-grid" style={{ marginTop: 48 }}>
              {packagesPage.hero.bento.map((b, i) => (
                <Link
                  key={b.name}
                  to={b.to}
                  className={`img-zoom relative overflow-hidden rounded-lg ${b.span === 'tall' ? 'bento-tall' : 'bento-half'}`}
                  style={{ borderRadius: 'var(--r-lg)', display: 'block', position: 'relative' }}
                >
                  <Img
                    src={b.image}
                    alt={b.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(31,45,61,0.72))' }} />
                  <div className="absolute flex items-center gap-12" style={{ bottom: 20, left: 20 }}>
                    <span className="chip chip-glass">{b.name}</span>
                    <span className="ms text-white" style={{ fontSize: 22 }}>arrow_forward</span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>

          {/* ============ SEARCH / FILTER BAR ============ */}
          <Reveal animation="fadeUp" delay={220}>
            <div className="glass-card glow-pulse" style={{ marginTop: 48, padding: '24px 24px 28px', borderRadius: 'var(--r-lg)' }}>
              <form
                className="grid"
                style={{ gridTemplateColumns: '1fr', gap: 16 }}
                onSubmit={(e) => e.preventDefault()}
                aria-label="Filter packages"
              >
                <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 16 }}>
                  <div className="field" style={{ margin: 0 }}>
                    <label htmlFor="p-dest">Destination</label>
                    <select
                      id="p-dest"
                      className="input input-white input-pill"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                    >
                      {packageFilters.destinations.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="field" style={{ margin: 0 }}>
                    <label htmlFor="p-type">Trip Type</label>
                    <select
                      id="p-type"
                      className="input input-white input-pill"
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                    >
                      {packageFilters.types.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="field" style={{ margin: 0 }}>
                    <label htmlFor="p-price">
                      Max Budget: <strong className="text-primary">${maxPrice.toLocaleString()}</strong>
                    </label>
                    <input
                      id="p-price"
                      type="range"
                      min={packageFilters.priceRange.min}
                      max={packageFilters.priceRange.max}
                      step={100}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      style={{ width: '100%', accentColor: 'var(--primary)' }}
                    />
                  </div>
                </div>
                <MagneticButton className="btn btn-primary btn-lg" strength={0.15} type="submit">
                  <span className="ms">search</span> Search Packages
                </MagneticButton>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CATEGORY CHIPS ============ */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="hscroll" style={{ display: 'flex', gap: 12, paddingBottom: 8 }}>
            {packageCategories.map((c) => (
              <button
                key={c.label}
                className={`chip ${category === c.label ? 'btn-primary' : 'chip-blue'}`}
                style={{ padding: '12px 24px', cursor: 'pointer' }}
                onClick={() => setCategory(category === c.label ? 'All' : c.label)}
                aria-pressed={category === c.label}
              >
                <span className="ms" style={{ fontSize: 17 }}>{c.icon}</span>
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center flex-wrap" style={{ marginTop: 36, gap: 12 }}>
            <p className="text-muted" style={{ fontSize: 15 }}>
              Showing <strong className="text-primary">{filtered.length}</strong> package{filtered.length !== 1 ? 's' : ''}
              {category !== 'All' ? ` in ${category}` : ''}
              {region !== 'All Destinations' ? ` · ${region}` : ''}
            </p>
            <button
              className="chip chip-blue"
              onClick={() => { setCategory('All'); setType('Any Type'); setRegion('All Destinations'); setMaxPrice(packageFilters.priceRange.max); }}
            >
              <span className="ms" style={{ fontSize: 16 }}>refresh</span> Reset Filters
            </button>
          </div>

          {/* ============ PACKAGE CARDS — Staggered reveal ============ */}
          {filtered.length > 0 ? (
            <StaggerReveal stagger={100} className="grid-3" style={{ marginTop: 24 }}>
              {filtered.map((c) => (
                <PackageCard key={c.id} {...c} onBook={bookCard} />
              ))}
            </StaggerReveal>
          ) : (
            <Reveal animation="scaleIn">
              <div className="card p-24 text-center" style={{ marginTop: 24 }}>
                <span className="ms" style={{ fontSize: 44, color: 'var(--outline)' }}>search_off</span>
                <h3 className="font-headline-md" style={{ marginTop: 12 }}>No packages match your filters</h3>
                <p className="text-muted" style={{ marginTop: 8 }}>Try widening your budget or clearing the filters.</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ============ FLASH SALE ============ */}
      <FlashSale sale={packagesPage.flashSale} />

      {/* ============ COMPARISON TABLE ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Compare" title={packagesPage.comparison.title} subtitle="Every tier includes flights, hotels, tours and 24/7 support — choose your level of indulgence." />
          <Reveal animation="fadeUp">
            <div className="hscroll" style={{ marginTop: 56, borderRadius: 'var(--r-lg)' }}>
              <table className="card" style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse', overflow: 'hidden' }}>
                <caption className="sr-only">{packagesPage.comparison.title} — compare features and pricing across our three tiers</caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: 'left', padding: 20, background: 'var(--surface-low)' }}></th>
                    {packagesPage.comparison.columns.map((col) => (
                      <th key={col.name} scope="col" style={{ padding: 20, textAlign: 'center', background: col.badge ? 'var(--primary)' : 'var(--surface-low)', color: col.badge ? '#fff' : 'var(--text)', position: 'relative' }}>
                        {col.badge && (
                          <span className="badge badge-gold" style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                            {col.badge}
                          </span>
                        )}
                        <p className="font-headline-md" style={{ color: col.badge ? '#fff' : 'var(--text)' }}>{col.name}</p>
                        <p style={{ fontWeight: 800, fontSize: 24, marginTop: 6, color: col.badge ? '#fff' : 'var(--primary)' }}>
                          ${col.price.toLocaleString()}
                        </p>
                        <p style={{ fontSize: 12, opacity: 0.8, color: col.badge ? '#fff' : 'var(--text-variant)' }}>per person</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {packagesPage.comparison.rows.map((row, ri) => (
                    <tr key={row.key} style={{ background: ri % 2 ? 'var(--surface-low)' : 'var(--surface, #fff)' }}>
                      <th scope="row" style={{ padding: '14px 20px', fontWeight: 600, textAlign: 'left', color: 'var(--text)' }}>{row.label}</th>
                      {packagesPage.comparison.columns.map((col) => (
                        <td key={col.name} style={{ padding: '14px 20px', textAlign: 'center', fontSize: 14, color: 'var(--text-variant)' }}>
                          {col.features[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td style={{ padding: 24 }}></td>
                    {packagesPage.comparison.columns.map((col) => (
                      <td key={col.name} style={{ padding: 24, textAlign: 'center' }}>
                        <MagneticButton
                          className={`btn ${col.badge ? 'btn-primary' : 'btn-outline'}`}
                          strength={0.15}
                          onClick={() => openBooking({ name: `${col.name} Tier`, price: col.price, duration: '7 Days' })}
                        >
                          Book {col.name}
                        </MagneticButton>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ GROUP BOOKING CALCULATOR ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <Reveal animation="fadeUp">
            <div className="card p-24" style={{ maxWidth: 600, margin: '0 auto' }}>
              <SectionHeading eyebrow="Group Booking" title="Calculate Your Group Price" />
              <GroupCalculator openBooking={openBooking} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ WHAT'S INCLUDED ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Always Included" title="Every Package Includes" />
          <StaggerReveal stagger={80} className="grid-4" asList style={{ marginTop: 48 }}>
            {packagesPage.included.map((inc) => (
              <div key={inc.title} className="card p-24 text-center card-lift" style={{ height: '100%' }}>
                <span className="ms ms-fill" style={{ fontSize: 32, color: 'var(--primary)', background: 'rgba(43,127,255,0.08)', borderRadius: '50%', padding: 12, display: 'inline-block' }}>
                  {inc.icon}
                </span>
                <h3 className="font-headline-md text-[17px]" style={{ marginTop: 12 }}>{inc.title}</h3>
                <p style={{ fontSize: 13, marginTop: 5, color: 'var(--text-variant)' }}>{inc.text}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ WHY BOOK ============ */}
      <section className="section" style={{ background: 'linear-gradient(120deg, var(--surface-low), var(--surface))' }}>
        <div className="container">
          <div className="split">
            <Reveal animation="fadeLeft">
              <span className="eyebrow">Why Book With Us</span>
              <h2 className="font-headline-lg" style={{ marginTop: 12, maxWidth: 420 }}>
                The Summer Escape Difference
              </h2>
              <p className="text-muted" style={{ marginTop: 16, maxWidth: 440 }}>
                We're not a booking site — we're your travel partner. Here's what that means on every single trip.
              </p>
              <MagneticButton className="btn btn-outline" strength={0.2} style={{ marginTop: 28 }}>
                <Link to="/about" style={{ color: 'inherit', textDecoration: 'none' }}>
                  More About Us <span className="ms">arrow_forward</span>
                </Link>
              </MagneticButton>
            </Reveal>
            <StaggerReveal stagger={100} className="grid-2" style={{ gap: 20 }}>
              {packagesPage.whyBook.map((w) => (
                <div key={w.title} className="card p-24 flex items-start gap-16 card-lift" style={{ height: '100%' }}>
                  <span className="ms ms-fill" style={{ fontSize: 30, color: 'var(--secondary-dark)', flexShrink: 0 }}>{w.icon}</span>
                  <div>
                    <h3 className="font-headline-md" style={{ fontSize: 18, marginBottom: 6 }}>{w.title}</h3>
                    <p className="text-muted" style={{ fontSize: 14 }}>{w.text}</p>
                  </div>
                </div>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Reviews" title="Trusted by Thousands" subtitle="Real reviews from real travelers." />
          <RatingsBar {...ratings} />
          <StaggerReveal stagger={150} className="grid-3" asList style={{ marginTop: 56 }}>
            {packagesPage.reviews.map((r) => (
              <TestimonialCard key={r.name} {...r} />
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <div className="split-faq">
            <Reveal animation="fadeLeft">
              <span className="eyebrow">FAQ</span>
              <h2 className="font-headline-lg" style={{ marginTop: 12, maxWidth: 420 }}>Package Questions</h2>
              <p className="text-muted" style={{ marginTop: 16, maxWidth: 380 }}>
                Everything you need to know about booking a Summer Escape package.
              </p>
              <MagneticButton className="btn btn-outline" strength={0.2} style={{ marginTop: 28 }}>
                <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact Our Team</Link>
              </MagneticButton>
            </Reveal>
            <Reveal animation="fadeRight" delay={120}>
              <FAQ items={packagesPage.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        image="/images/img-0144.jpg"
        title="Ready for the Journey of a Lifetime?"
        text="Browse our destinations, customise any package, and let's make it happen."
        primary={{ label: 'Get a Free Quote', to: '/contact' }}
        secondary={{ label: 'Explore Destinations', to: '/destinations' }}
      />
    </>
  );
}

/** Flash-sale banner with live countdown. */
function FlashSale({ sale }) {
  const [count, setCount] = useState({ h: 8, m: 14, s: 55 });

  useEffect(() => {
    const t = setInterval(() => {
      setCount((c) => {
        const total = c.h * 3600 + c.m * 60 + c.s - 1;
        if (total <= 0) return { h: 0, m: 0, s: 0, ended: true };
        return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const isEnded = count.h === 0 && count.m === 0 && count.s === 0;

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="section relative overflow-hidden" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal animation="scaleIn">
          <div
            className="relative overflow-hidden text-center"
            style={{ borderRadius: 'var(--r-xl)', padding: '56px 24px', background: 'linear-gradient(120deg, #FF8A3D, #FF5E62)' }}
          >
            <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18), transparent 40%)' }} />
            <div className="relative" style={{ zIndex: 2 }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 16 }}>Limited Time</span>
              <h2 className="font-display-lg text-white" style={{ fontSize: 'clamp(28px, 4.5vw, 42px)' }}>{sale.title}</h2>
              <p className="text-white" style={{ marginTop: 10, fontSize: 17, opacity: 0.95 }}>{sale.text}</p>
              <div className="flex justify-center gap-12" style={{ marginTop: 28 }}>
                {isEnded ? (
                  <div style={{ borderRadius: 'var(--r-md)', padding: '20px 40px', background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(10px)' }}>
                    <p className="font-headline-md text-white" style={{ fontSize: 22, fontWeight: 700 }}>Sale Ended</p>
                    <p className="text-white" style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>Check back soon for new offers!</p>
                  </div>
                ) : (
                  [
                    { v: pad(count.h), l: 'Hours' },
                    { v: pad(count.m), l: 'Minutes' },
                    { v: pad(count.s), l: 'Seconds' },
                  ].map((u) => (
                    <div key={u.l} style={{ borderRadius: 'var(--r-md)', padding: '14px 22px', minWidth: 76, background: 'rgba(255,255,255,0.25)', backdropFilter: 'blur(10px)' }}>
                      <p className="font-display-lg text-white" style={{ fontSize: 32, fontWeight: 800 }}>{u.v}</p>
                      <p className="text-white" style={{ fontSize: 12, opacity: 0.9, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{u.l}</p>
                    </div>
                  ))
                )}
              </div>
              <MagneticButton className="btn btn-white btn-lg" strength={0.15} style={{ marginTop: 32, borderRadius: 999 }}>
                <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>
                  Claim 30% Off <span className="ms">local_fire_department</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ GROUP BOOKING CALCULATOR ============ */
function GroupCalculator({ openBooking }) {
  const [travelers, setTravelers] = useState(2);
  const tiers = packagesPage.comparison.columns;

  const calcDiscount = (n) => {
    if (n >= 10) return 0.15;
    if (n >= 6) return 0.10;
    if (n >= 4) return 0.05;
    return 0;
  };

  const discount = calcDiscount(travelers);

  return (
    <div style={{ marginTop: 32 }}>
      <div className="field" style={{ maxWidth: 300, margin: '0 auto 32px' }}>
        <label htmlFor="group-size" style={{ display: 'block', textAlign: 'center', marginBottom: 8, fontWeight: 600 }}>Number of Travelers</label>
        <input
          id="group-size"
          type="number"
          min="2"
          max="50"
          className="input"
          value={travelers}
          onChange={(e) => setTravelers(Math.max(2, parseInt(e.target.value) || 2))}
          style={{ textAlign: 'center', fontSize: 20, fontWeight: 700, padding: '12px 16px' }}
        />
      </div>
      {discount > 0 && (
        <p className="text-center" style={{ color: 'var(--success)', fontWeight: 600, marginBottom: 24 }}>
          <span className="ms" style={{ fontSize: 18, verticalAlign: 'middle' }}>local_offer</span>{' '}
          Group discount: {Math.round(discount * 100)}% off per person!
        </p>
      )}
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        {tiers.map((col) => {
          const baseTotal = col.price * travelers;
          const discountedTotal = Math.round(baseTotal * (1 - discount));
          const perPerson = Math.round(discountedTotal / travelers);
          return (
            <div key={col.name} className="card p-20 text-center" style={{ borderColor: col.badge ? 'var(--primary)' : undefined }}>
              <p style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary)', marginBottom: 6 }}>{col.name}</p>
              <p style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)' }}>${perPerson.toLocaleString()}</p>
              <p style={{ fontSize: 11, color: 'var(--text-variant)' }}>per person</p>
              {discount > 0 && (
                <p style={{ fontSize: 11, textDecoration: 'line-through', color: 'var(--outline)', marginTop: 3 }}>
                  ${col.price.toLocaleString()}/pp
                </p>
              )}
              <p style={{ fontSize: 12, fontWeight: 600, marginTop: 6, color: 'var(--text)' }}>
                Total: ${discountedTotal.toLocaleString()}
              </p>
              <button
                className={`btn ${col.badge ? 'btn-primary' : 'btn-outline'} btn-sm`}
                style={{ marginTop: 10, width: '100%' }}
                onClick={() => openBooking({ name: col.name, price: perPerson, duration: '7 Days' })}
              >
                Book Now
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}