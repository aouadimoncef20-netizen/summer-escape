import { useState } from 'react';
import { Link } from 'react-router-dom';
import { home } from '../data/site';
import Img, { toWebp } from '../components/Img';
import FAQ from '../components/FAQ';
import JsonLd from '../components/JsonLd';
import Gallery from '../components/Gallery';
import SectionHeading from '../components/SectionHeading';
import Marquee from '../components/Marquee';
import { useBooking } from '../components/BookingContext';
import { submitLead } from '../lib/leads';
/* ---- New enhanced components ---- */
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';
import ImageParallax from '../components/ImageParallax';
import DestinationExplorer from '../components/DestinationExplorer';
/* ---- Section components ---- */
import HeroSection from '../components/sections/HeroSection';
import OffersSection from '../components/sections/OffersSection';
import HowItWorksSection from '../components/sections/HowItWorksSection';

/**
 * HOME PAGE — enhanced with scroll-driven animations, horizontal
 * scrollers, magnetic buttons, staggered reveals, and immersive
 * parallax effects.
 */
export default function Home() {
  const { openBooking } = useBooking();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: home.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
    <JsonLd data={faqSchema} />
      {/* ============ HERO ============ */}
      <HeroSection />

      {/* ============ MARQUEE TICKER ============ */}
      <Marquee items={['Bali', 'Dubai', 'Spain', 'Tunisia', 'Tanzania', 'Serengeti', 'Sidi Bou Said', 'Costa Brava']} />

      {/* ============ ABOUT / TRAVEL MADE EASY — Image parallax ============ */}
      <section className="section-lg">
        <div className="container">
          <div className="split">
            <Reveal animation="fadeLeft">
              <div className="relative rounded-lg overflow-hidden">
                <ImageParallax
                  src={home.about.image}
                  alt="Luxury resort at Summer Escape destination"
                  className="w-full h-[420px] rounded-lg"
                  scale={1.12}
                />
                <div className="glass-card absolute bottom-6 left-6 py-5 px-7 rounded-md max-w-[260px]">
                  <p className="font-headline-md text-primary font-bold">15+ Years</p>
                  <p className="text-muted text-xs">of crafting unforgettable journeys</p>
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal animation="fadeRight" delay={0}>
                <span className="eyebrow">{home.about.eyebrow}</span>
                <h2 className="font-headline-lg mt-3">{home.about.title}</h2>
                <p className="text-muted mt-5">{home.about.text}</p>
              </Reveal>
              <Reveal animation="fadeRight" delay={120}>
                <ul className="mt-7 flex flex-col gap-3.5">
                  {home.about.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-12 font-medium">
                      <span className="ms ms-fill text-secondary-dark text-[22px]">check_circle</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal animation="fadeRight" delay={220}>
                <div className="flex flex-wrap items-center gap-24 mt-8">
                  <MagneticButton className="btn btn-primary" strength={0.2}>
                    <Link to={home.about.cta.to} className="text-inherit no-underline">
                      {home.about.cta.label} <span className="ms">arrow_forward</span>
                    </Link>
                  </MagneticButton>
                  <div>
                    <p style={{ fontFamily: 'var(--font-display)' }} className="font-bold italic">
                      {home.about.signature}
                    </p>
                    <p className="text-outline text-[13px]">Founders, Summer Escape Travel</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURED PACKAGE — Gradient border card ============ */}
      <section className="section" style={{ background: 'linear-gradient(120deg, var(--surface-low), var(--surface))' }}>
        <div className="container">
          <SectionHeading eyebrow={home.featured.eyebrow} title={home.featured.title} />
          <Reveal animation="scaleIn" delay={0}>
            <div
              className="card overflow-hidden gradient-border mt-14 bg-transparent border-none shadow-none"
            >
              <div className="split-featured bg-white rounded-lg overflow-hidden" style={{ boxShadow: 'var(--shadow-xl)' }}>
                <div className="relative img-zoom min-h-[320px]">
                  <Img
                    src={home.featured.image}
                    alt={home.featured.title}
                    className="w-full h-full object-cover absolute inset-0"
                  />
                  <span className="badge badge-sale absolute top-5 left-5">
                    Summer Special
                  </span>
                  <span className="chip chip-glass absolute bottom-5 left-5">
                    <span className="ms text-sm">schedule</span> {home.featured.duration}
                  </span>
                </div>
                <div className="p-40">
                  <div className="flex flex-wrap justify-between items-start gap-16">
                    <h3 className="font-headline-lg max-w-[340px]">{home.featured.title}</h3>
                    <div className="text-right">
                      <p className="text-outline text-sm line-through">
                        ${home.featured.oldPrice.toLocaleString()}
                      </p>
                      <p className="font-display-lg text-primary text-[40px] font-extrabold">
                        ${home.featured.price.toLocaleString()}
                      </p>
                      <p className="text-muted text-[13px]">per person</p>
                    </div>
                  </div>
                  <p className="text-muted mt-4">{home.featured.description}</p>
                  <ul className="grid-2 mt-6 gap-3">
                    {home.featured.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-8 text-[15px] font-medium">
                        <span className="ms ms-fill text-primary text-[20px]">check</span>
                        {inc}
                      </li>
                    ))}
                  </ul>
                  <MagneticButton className="btn btn-primary btn-lg mt-8"
                    onClick={() => openBooking({
                      name: home.featured.title,
                      price: home.featured.price,
                      duration: home.featured.duration,
                      destination: 'Spain',
                    })}
                  >
                    {home.featured.cta.label} <span className="ms">arrow_forward</span>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ LIMITED-TIME OFFERS ============ */}
      <OffersSection />

      {/* ============ HOW IT WORKS ============ */}
      <HowItWorksSection />

      {/* ============ CREATE YOUR OWN PRIVATE TOUR ============ */}
      <section className="section bg-bg">
        <div className="container">
          <div
            className="split-featured bg-white rounded-lg overflow-hidden"
            style={{ boxShadow: 'var(--shadow-xl)' }}
          >
            <div className="relative img-zoom min-h-[340px]">
              <Img
                src={home.privateTour.image}
                alt={home.privateTour.title}
                className="w-full h-full object-cover absolute inset-0"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(31,45,61,0.4), transparent 70%)' }} />
              <span className="badge badge-gold absolute top-5 left-5">Private & Bespoke</span>
            </div>
            <div className="p-40">
              <Reveal animation="fadeRight">
                <span className="eyebrow">{home.privateTour.eyebrow}</span>
                <h2 className="font-headline-lg mt-2">{home.privateTour.title}</h2>
                <p className="text-muted mt-3.5">{home.privateTour.text}</p>
              </Reveal>
              <Reveal animation="fadeRight" delay={120}>
                <div className="mini-journey mt-7">
                  <div className="mini-line" aria-hidden="true" />
                  {home.privateTour.steps.map((s, i) => (
                    <div key={s.title} className="mini-step">
                      <div className="mini-node">
                        <span className="ms text-[22px]">{s.icon}</span>
                        <span className="mini-num">{i + 1}</span>
                      </div>
                      <div className="mini-card">
                        <h3 className="font-headline-md text-[17px]">{s.title}</h3>
                        <p className="text-muted text-xs mt-0.5">{s.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal animation="fadeRight" delay={220}>
                <MagneticButton className="btn btn-primary btn-lg mt-8">
                  <Link to={home.privateTour.cta.to} className="text-inherit no-underline">
                    {home.privateTour.cta.label} <span className="ms">arrow_forward</span>
                  </Link>
                </MagneticButton>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DESTINATIONS EXPLORER — Full-screen scroll ============ */}
      <section className="section bg-surface-low p-0">
        <Reveal>
          <div style={{ padding: 'var(--stack-xl) 0 var(--stack-lg)' }}>
            <div className="container">
              <SectionHeading
                eyebrow="Destinations"
                title="Immerse Yourself"
                subtitle="Scroll through our five extraordinary destinations — each one a world of its own."
              />
            </div>
          </div>
        </Reveal>
        <DestinationExplorer />
      </section>

      {/* ============ GALLERY ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={home.gallery.eyebrow} title={home.gallery.title} />
          <Reveal className="mt-12">
            <Gallery images={home.gallery.images} />
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section bg-surface-low">
        <div className="container">
          <div className="split-faq">
            <Reveal animation="fadeLeft">
              <span className="eyebrow">FAQ</span>
              <h2 className="font-headline-lg mt-3 max-w-[420px]">
                Everything You Need to Know
              </h2>
              <p className="text-muted mt-4 max-w-[380px]">
                Still have questions? Our travel experts are one message away.
              </p>
              <MagneticButton className="btn btn-outline mt-7" strength={0.2}>
                <Link to="/contact" className="text-inherit no-underline">Ask Us Anything</Link>
              </MagneticButton>
            </Reveal>
            <Reveal animation="fadeRight" delay={120}>
              <FAQ items={home.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <Newsletter />
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) return;
    try {
      await submitLead({ type: 'newsletter', params: { subject: 'Newsletter signup', to_name: 'Summer Escape Team', email, reply_to: email } });
      setDone(true);
    } catch (err) {
      console.error('Newsletter signup failed:', err);
    }
  };

  return (
    <section className="section relative overflow-hidden pt-0">
      <div className="container">
        <div
          className="relative overflow-hidden rounded-xl py-16 px-8 bg-cover bg-center"
          style={{
            backgroundImage: `url(${toWebp(home.hero.image)})`,
          }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(0,87,191,0.92), rgba(43,127,255,0.75))' }} />
          <Reveal animation="scaleIn">
            <div className="relative text-center z-[2] max-w-[560px] mx-auto">
              <span className="chip chip-glass mb-5">
                <span className="ms text-sm">mail</span> Newsletter
              </span>
              <h2 className="font-headline-lg text-white">{home.newsletter.title}</h2>
              <p className="text-white mt-3.5" style={{ opacity: 0.9 }}>{home.newsletter.text}</p>
              {done ? (
                <div className="chip chip-glass mt-7 py-3.5 px-7">
                  <span className="ms ms-fill text-[18px]">check_circle</span>
                  Welcome aboard! Check your inbox for a little travel magic.
                </div>
              ) : (
                <form onSubmit={submit} className="flex mt-7 gap-2 rounded-full p-1.5" style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder={home.newsletter.placeholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-label="Email address"
                    required
                  />
                  <MagneticButton className="btn btn-white rounded-full" strength={0.15} type="submit">
                    {home.newsletter.button}
                  </MagneticButton>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
