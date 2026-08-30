import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDestination, relatedDestinations } from '../data/destinations';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Stars from '../components/Stars';
import HotelCard from '../components/HotelCard';
import Img from '../components/Img';
import TestimonialCard from '../components/TestimonialCard';
import FAQ from '../components/FAQ';
import JsonLd from '../components/JsonLd';
import Gallery from '../components/Gallery';
import DestinationCard from '../components/DestinationCard';
import CTASection from '../components/CTASection';
import Tilt from '../components/Tilt';
import { useBooking } from '../components/BookingContext';
/* ---- Enhanced components ---- */
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import HorizontalScroller from '../components/HorizontalScroller';
import ImageParallax from '../components/ImageParallax';
import Counter from '../components/Counter';
import StaggerReveal from '../components/StaggerReveal';

/**
 * REUSABLE DESTINATION DETAIL PAGE — enhanced with scroll storytelling,
 * horizontal hotel scroller, parallax images, staggered reveals,
 * magnetic CTAs, and smooth section transitions.
 */
export default function DestinationDetails() {
  const { id } = useParams();
  const dest = getDestination(id);
  const { openBooking } = useBooking();
  const [openDays, setOpenDays] = useState(() => dest ? new Set([0]) : new Set());

  const toggleDay = (idx) => {
    setOpenDays((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  if (!dest) {
    return (
      <section className="section text-center" style={{ paddingTop: 'calc(var(--nav-h) + 80px)', minHeight: '60vh' }}>
        <h1 className="font-headline-lg">Destination not found</h1>
        <p className="text-muted mt-16">The destination you're looking for doesn't exist yet.</p>
        <Link to="/destinations" className="btn btn-primary" style={{ marginTop: 28 }}>
          Browse Destinations
        </Link>
      </section>
    );
  }

  const related = relatedDestinations(dest.id);
  const bookingImage = { bali: '/images/img-0010.jpg', dubai: '/images/img-0074.jpg', spain: '/images/img-0120.jpg', tunisia: '/images/img-0129.jpg', tanzania: '/images/img-0124.jpg' }[dest.id] || dest.hero;

  const touristTripSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: `${dest.name} — Luxury Travel Package`,
    description: dest.seoDescription || (Array.isArray(dest.about) ? dest.about[0] : ''),
    touristType: 'Leisure',
    itinerary: {
      '@type': 'ItemList',
      itemListElement: (dest.packages || []).map((p, i) => ({
        position: i + 1,
        name: p.name,
        price: p.price,
        priceCurrency: 'USD',
      })),
    },
  };

  const faqSchema = dest.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dest.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  const bookDest = (pkg) => openBooking({
    destination: dest.name,
    name: pkg?.name || dest.packages?.[1]?.name,
    price: pkg?.price ?? dest.packages?.[1]?.price,
    duration: dest.duration,
  });

  return (
    <main>
      <JsonLd data={touristTripSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      {/* ============ HERO ============ */}
      <PageHero
        image={dest.hero}
        eyebrow={dest.heroLabel}
        title={`${dest.name}, ${dest.country}`}
        subtitle={dest.tagline}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Destinations', to: '/destinations' },
          { label: dest.name },
        ]}
        primary={{ label: 'Book This Trip', to: `/contact?dest=${dest.id}` }}
        secondary={{ label: 'View Packages', to: '#packages' }}
      />

      {/* ============ SHARE BUTTONS ============ */}
      <section className="section" style={{ paddingTop: 40, paddingBottom: 0 }}>
        <div className="container">
          <div className="flex flex-wrap items-center gap-12" style={{ justifyContent: 'center' }}>
            <span className="text-outline" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', marginRight: 4 }}>Share</span>
            <button
              className="btn btn-outline"
              style={{ borderRadius: 'var(--r-full)', padding: '8px 18px', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}
              onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Check out ${dest.name}, ${dest.country} — ${dest.tagline} ${window.location.href}`)}`, '_blank', 'noopener,noreferrer')}
              aria-label="Share on WhatsApp"
            >
              <span className="ms" style={{ fontSize: 18 }}>chat</span> WhatsApp
            </button>
            <button
              className="btn btn-outline"
              style={{ borderRadius: 'var(--r-full)', padding: '8px 18px', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}
              onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank', 'noopener,noreferrer')}
              aria-label="Share on Facebook"
            >
              <span className="ms" style={{ fontSize: 18 }}>facebook</span> Facebook
            </button>
            <button
              className="btn btn-outline"
              style={{ borderRadius: 'var(--r-full)', padding: '8px 18px', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}
              onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Explore ${dest.name}, ${dest.country} — ${dest.tagline}`)}&url=${encodeURIComponent(window.location.href)}`, '_blank', 'noopener,noreferrer')}
              aria-label="Share on X / Twitter"
            >
              <span className="ms" style={{ fontSize: 18 }}>close</span> X / Twitter
            </button>
            <button
              className="btn btn-outline"
              style={{ borderRadius: 'var(--r-full)', padding: '8px 18px', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}
              onClick={() => {
                navigator.clipboard.writeText(window.location.href).then(() => {
                  alert('Link copied to clipboard!');
                });
              }}
              aria-label="Copy link to clipboard"
            >
              <span className="ms" style={{ fontSize: 18 }}>content_copy</span> Copy Link
            </button>
          </div>
        </div>
      </section>

      {/* ============ QUICK INFO STRIP ============ */}
      <section className="relative" style={{ marginTop: -64, zIndex: 3 }}>
        <div className="container">
          <Reveal animation="fadeUp">
            <div className="glass-card p-20" style={{ borderRadius: 'var(--r-lg)', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px 12px' }}>
              <div>
                <p className="font-headline-md text-primary" style={{ fontWeight: 800 }}>
                  <Stars rating={dest.rating} size={16} /> {dest.rating}
                </p>
                <p className="text-muted" style={{ fontSize: 13 }}>{dest.reviewsCount >= 1000 ? (dest.reviewsCount / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : dest.reviewsCount} reviews</p>
              </div>
              <div>
                <p className="font-headline-md text-primary" style={{ fontWeight: 800 }}>${dest.priceFrom.toLocaleString()}</p>
                <p className="text-muted" style={{ fontSize: 13 }}>from · per person</p>
              </div>
              {dest.quickInfo.map((q) => (
                <div key={q.label}>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>{q.value}</p>
                  <p className="text-outline" style={{ fontSize: 12, letterSpacing: '0.04em' }}>{q.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ ABOUT — Parallax image ============ */}
      <section className="section-lg" id="about">
        <div className="container">
          <div className="split">
            <Reveal animation="fadeLeft">
              <div style={{ position: 'relative', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
                <ImageParallax
                  src={dest.aboutImage}
                  alt={`${dest.name} — ${dest.aboutTitle}`}
                  style={{ width: '100%', height: 420, borderRadius: 'var(--r-lg)' }}
                />
                <div className="glass-card absolute" style={{ bottom: 24, left: 24, padding: '18px 26px', borderRadius: 'var(--r-md)' }}>
                  <Stars rating={dest.rating} size={16} />
                  <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>{dest.reviewsCount >= 1000 ? (dest.reviewsCount / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : dest.reviewsCount} reviews · travelers' choice</p>
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal animation="fadeRight" delay={0}>
                <span className="eyebrow">About {dest.name}</span>
                <h2 className="font-headline-lg" style={{ marginTop: 12 }}>{dest.aboutTitle}</h2>
              </Reveal>
              {dest.about.map((p, i) => (
                <Reveal key={i} animation="fadeRight" delay={100 + i * 80}>
                  <p className="text-muted" style={{ marginTop: 18 }}>{p}</p>
                </Reveal>
              ))}
              <Reveal animation="fadeRight" delay={260}>
                <div className="grid-3" style={{ marginTop: 36, gap: 16 }}>
                  {dest.stats.map((s) => (
                    <div key={s.label} className="card p-24 text-center card-lift" style={{ borderRadius: 'var(--r-md)' }}>
                      <p className="font-headline-lg text-primary" style={{ fontWeight: 800 }}>
                        <Counter value={s.value} suffix={s.suffix} />
                      </p>
                      <p className="text-muted" style={{ fontSize: 13 }}>{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHAT'S INCLUDED ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Included" title="Everything's Taken Care Of" />
          <StaggerReveal stagger={80} className="grid-3" style={{ marginTop: 56 }}>
            {dest.included.map((inc) => (
              <div key={inc.label} className="flex items-center gap-16 card p-24 card-lift" style={{ borderRadius: 'var(--r-md)', height: '100%' }}>
                <span className="ms ms-fill" style={{ fontSize: 34, color: 'var(--primary)', background: 'var(--surface-low)', borderRadius: '50%', padding: 12, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  {inc.icon}
                </span>
                <p style={{ fontWeight: 600, fontSize: 15 }}>{inc.label}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ PACKAGES ============ */}
      <section className="section" id="packages">
        <div className="container">
          <SectionHeading eyebrow="Packages" title={`Choose Your ${dest.name} Experience`} subtitle="Transparent pricing, fully customisable — every package can be tailored." />
          <StaggerReveal stagger={150} className="grid-3" style={{ marginTop: 56, alignItems: 'stretch' }}>
            {dest.packages.map((p) => (
              <article
                key={p.name}
                className="card p-20 flex flex-col relative card-lift"
                style={{
                  height: '100%',
                  border: p.tag === 'MOST POPULAR' ? '2px solid var(--primary)' : undefined,
                  boxShadow: p.tag === 'MOST POPULAR' ? 'var(--shadow-xl)' : undefined,
                }}
              >
                {p.tag === 'MOST POPULAR' && (
                  <span className="badge badge-primary absolute" style={{ top: -14, left: 28 }}>
                    ⭐ {p.tag}
                  </span>
                )}
                {p.tag && p.tag !== 'MOST POPULAR' && (
                  <span className="badge badge-gold absolute" style={{ top: -14, left: 28 }}>{p.tag}</span>
                )}
                <h3 className="font-headline-md">{p.name}</h3>
                <p className="mt-8" style={{ fontSize: 14, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--outline)' }}>
                  {p.period}
                </p>
                <p className="font-display-lg text-primary" style={{ fontSize: 42, fontWeight: 800, margin: '12px 0 20px' }}>
                  ${p.price.toLocaleString()}
                </p>
                <ul className="flex flex-col" style={{ gap: 12, flex: 1 }}>
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-10" style={{ fontSize: 15 }}>
                      <span className="ms ms-fill" style={{ color: 'var(--secondary-dark)', fontSize: 20, marginTop: 1 }}>check_circle</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <MagneticButton
                  className={`btn btn-block ${p.tag === 'MOST POPULAR' ? 'btn-primary' : 'btn-outline'}`}
                  strength={0.15}
                  style={{ marginTop: 28 }}
                  onClick={() => bookDest(p)}
                >
                  Book This Package
                </MagneticButton>
              </article>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ HOTELS — Horizontal scroll ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container" style={{ paddingBottom: 'var(--stack-md)' }}>
          <SectionHeading eyebrow="Stay" title="Handpicked Hotels & Resorts" subtitle="Personally inspected, exclusively negotiated rates." />
        </div>
        <div style={{ paddingLeft: 'var(--margin-mobile)', paddingRight: 'var(--margin-mobile)' }}>
          <Reveal>
            <HorizontalScroller
              itemWidth={320}
              gap={24}
              showDots={true}
              style={{ marginTop: 24 }}
            >
              {dest.hotels.map((h) => (
                <Tilt key={h.name} max={5}>
                  <div style={{ width: 320 }}>
                    <HotelCard {...h} />
                  </div>
                </Tilt>
              ))}
            </HorizontalScroller>
          </Reveal>
        </div>
      </section>

      {/* ============ ITINERARY ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Itinerary" title="Your Journey, Day by Day" />
          <div className="timeline" style={{ marginTop: 64, maxWidth: 900, marginLeft: 'auto', marginRight: 'auto' }}>
            {dest.itinerary.map((day, i) => {
              const isOpen = openDays.has(i);
              return (
                <Reveal key={day.day} animation="fadeUp" delay={i * 100}>
                  <div className="tl-item" style={i % 2 === 1 ? { marginLeft: 0 } : undefined}>
                    <span className="tl-dot">{i + 1}</span>
                    <div className="card" style={{ borderRadius: 'var(--r-md)', marginLeft: 16, overflow: 'hidden' }}>
                      <button
                        onClick={() => toggleDay(i)}
                        className="flex flex-wrap justify-between items-center gap-12"
                        style={{ width: '100%', padding: '20px 32px', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left' }}
                        aria-expanded={isOpen}
                        aria-controls={`itinerary-day-${i}`}
                      >
                        <div className="flex flex-wrap items-center gap-12">
                          <span className="chip chip-blue">{day.day}</span>
                          <h3 className="font-headline-md" style={{ marginBottom: 0 }}>{day.title}</h3>
                        </div>
                        <div className="flex items-center gap-12">
                          <span className="text-outline" style={{ fontSize: 13 }}>Day {i + 1} of {dest.itinerary.length}</span>
                          <span
                            className="ms"
                            style={{
                              fontSize: 22,
                              color: 'var(--outline)',
                              transition: 'transform 0.3s ease',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              display: 'inline-block',
                            }}
                          >
                            expand_more
                          </span>
                        </div>
                      </button>
                      <div
                        id={`itinerary-day-${i}`}
                        role="region"
                        style={{
                          maxHeight: isOpen ? 300 : 0,
                          overflow: 'hidden',
                          transition: 'max-height 0.35s ease, padding 0.35s ease',
                          padding: isOpen ? '0 32px 24px' : '0 32px',
                        }}
                      >
                        <p className="text-muted" style={{ fontSize: 15 }}>{day.text}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCES ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Experiences" title="Signature Moments" subtitle="Add these once-in-a-lifetime experiences to any package." />
          <StaggerReveal stagger={80} className="grid-4" style={{ marginTop: 56 }}>
            {dest.experiences.map((x) => (
              <div key={x.title} className="card p-20 text-center card-lift" style={{ height: '100%' }}>
                <span className="ms ms-fill" style={{ fontSize: 38, color: 'var(--secondary-dark)', background: 'var(--secondary-container)', borderRadius: '50%', padding: 16, opacity: 0.9, display: 'inline-block' }}>
                  {x.icon}
                </span>
                <h3 className="font-headline-md" style={{ marginTop: 18, marginBottom: 8 }}>{x.title}</h3>
                <p className="text-muted" style={{ fontSize: 14 }}>{x.text}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ FOOD ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Taste" title="A Culinary Journey" subtitle={`From street food to fine dining — taste the real ${dest.name}.`} />
          <StaggerReveal stagger={80} className="grid-4" style={{ marginTop: 56 }}>
            {dest.food.map((f) => (
              <div key={f.name} className="card p-20 text-center card-lift" style={{ height: '100%' }}>
                <span className="ms ms-fill" style={{ fontSize: 36, color: 'var(--tertiary-dark)', background: 'var(--tertiary-container)', borderRadius: '50%', padding: 15, display: 'inline-block' }}>
                  {f.icon}
                </span>
                <h3 className="font-headline-md" style={{ marginTop: 16 }}>{f.name}</h3>
                <p className="text-muted" style={{ fontSize: 14, marginTop: 6 }}>{f.desc}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Gallery" title={`Postcards from ${dest.name}`} />
          <Reveal style={{ marginTop: 48 }}>
            <Gallery images={dest.gallery.map((src) => ({ src, alt: `${dest.name} travel photography` }))} />
          </Reveal>
        </div>
      </section>

      {/* ============ REVIEWS ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Reviews" title="Loved by Travelers" subtitle={`Rated ${dest.rating}★ from ${dest.reviewsCount >= 1000 ? (dest.reviewsCount / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : dest.reviewsCount} reviews`} />
          <StaggerReveal stagger={150} className="grid-3" style={{ marginTop: 56 }}>
            {dest.reviews.map((r) => (
              <TestimonialCard key={r.name} name={r.name} origin={r.country} text={r.text} rating={r.rating} avatar="/images/img-0085.jpg" />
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
              <h2 className="font-headline-lg" style={{ marginTop: 12, maxWidth: 420 }}>
                {dest.name} Travel Questions
              </h2>
              <p className="text-muted" style={{ marginTop: 16, maxWidth: 380 }}>
                Quick answers to the questions travelers ask us most.
              </p>
              <MagneticButton className="btn btn-outline" strength={0.2} style={{ marginTop: 28 }}>
                <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Ask a Specialist</Link>
              </MagneticButton>
            </Reveal>
            <Reveal animation="fadeRight" delay={120}>
              <FAQ items={dest.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ BOOKING SECTION ============ */}
      <section className="section-lg">
        <div className="container">
          <div className="split" style={{ alignItems: 'stretch' }}>
            <Reveal animation="fadeLeft">
              <div className="relative rounded-lg overflow-hidden" style={{ borderRadius: 'var(--r-lg)', minHeight: 420 }}>
                <Img
                  src={bookingImage}
                  alt={`Book your ${dest.name} trip`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(31,45,61,0.7))' }} />
                <div className="absolute" style={{ bottom: 24, left: 24, right: 24 }}>
                  <span className="chip chip-glass" style={{ marginBottom: 12 }}>Limited Availability</span>
                  <p className="font-headline-lg text-white">Summer dates are booking fast</p>
                </div>
              </div>
            </Reveal>
            <Reveal animation="fadeRight" delay={120}>
              <div className="card p-24" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <span className="eyebrow">Reserve</span>
                <h2 className="font-headline-lg" style={{ marginTop: 10 }}>Start Planning {dest.name}</h2>
                <p className="text-muted" style={{ marginTop: 14 }}>
                  Tell us your dates and we'll send a tailored quote within 24 hours — with handpicked hotels,
                  private guides and insider rates.
                </p>
                <ul className="flex flex-col" style={{ gap: 12, marginTop: 24, flex: 1 }}>
                  {['Free cancellation up to 30 days', 'No payment required to get a quote', 'Dedicated travel designer'].map((b) => (
                    <li key={b} className="flex items-center gap-10" style={{ fontSize: 15, fontWeight: 500 }}>
                      <span className="ms ms-fill" style={{ color: 'var(--secondary-dark)' }}>check_circle</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-16" style={{ marginTop: 32 }}>
                  <MagneticButton className="btn btn-primary btn-lg" strength={0.2} onClick={() => bookDest()}>
                    Book This Trip <span className="ms">arrow_forward</span>
                  </MagneticButton>
                  <Link to={`/contact?dest=${dest.id}`} className="btn btn-outline btn-lg">
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ RELATED DESTINATIONS — Horizontal scroll ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container" style={{ paddingBottom: 'var(--stack-md)' }}>
          <SectionHeading eyebrow="Keep Exploring" title="More Worlds to Discover" />
        </div>
        <div style={{ paddingLeft: 'var(--margin-mobile)', paddingRight: 'var(--margin-mobile)' }}>
          <Reveal>
            <HorizontalScroller
              itemWidth={340}
              gap={24}
              showDots={true}
              style={{ marginTop: 8 }}
            >
              {related.map((d) => (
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
          </Reveal>
        </div>
      </section>

      <CTASection
        image={dest.hero}
        title={`Your ${dest.name} Adventure Awaits`}
        text="Let our experts craft the perfect journey — tailored to you, down to the last detail."
        primary={{ label: 'Plan My Trip', to: '/contact' }}
        secondary={{ label: 'View All Destinations', to: '/destinations' }}
      />
    </main>
  );
}
