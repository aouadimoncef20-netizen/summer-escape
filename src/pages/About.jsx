import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { aboutPage } from '../data/site';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import FAQ from '../components/FAQ';
import JsonLd from '../components/JsonLd';
import Gallery from '../components/Gallery';
import CTASection from '../components/CTASection';
import Tilt from '../components/Tilt';
import useParallax from '../hooks/useParallax';
/* ---- Enhanced components ---- */
import MagneticButton from '../components/MagneticButton';
import ImageParallax from '../components/ImageParallax';
import Counter from '../components/Counter';
import StaggerReveal from '../components/StaggerReveal';

/**
 * ABOUT PAGE — hero, story, mission & vision, values, why choose us,
 * destinations bento, process, stats, team, gallery, testimonials, FAQ, CTA.
 */
export default function About() {
  const statsBgRef = useParallax(0.2);
  const [teamMember, setTeamMember] = useState(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setTeamMember(null); };
    if (teamMember) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [teamMember]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: aboutPage.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <PageHero
        image={aboutPage.hero.image}
        eyebrow={aboutPage.hero.eyebrow}
        title={aboutPage.hero.title}
        subtitle={aboutPage.hero.subtitle}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        primary={{ label: 'Explore Destinations', to: '/destinations' }}
        secondary={{ label: 'Contact Us', to: '/contact' }}
      />

      {/* ============ OUR STORY — Parallax image ============ */}
      <section className="section-lg">
        <div className="container">
          <div className="split">
            <Reveal animation="fadeLeft">
              <div style={{ position: 'relative', borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
                <ImageParallax
                  src={aboutPage.story.image}
                  alt="The Summer Escape Travel team at work"
                  style={{ width: '100%', height: 420, borderRadius: 'var(--r-lg)' }}
                />
                <div className="glass-card absolute" style={{ bottom: 24, left: 24, padding: '18px 26px', borderRadius: 'var(--r-md)' }}>
                  <p className="font-headline-md text-primary" style={{ fontWeight: 800 }}>Est. 2012</p>
                  <p className="text-muted" style={{ fontSize: 13 }}>Algiers, Algeria</p>
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal animation="fadeRight">
                <span className="eyebrow">Who We Are</span>
                <h2 className="font-headline-lg" style={{ marginTop: 12 }}>{aboutPage.story.title}</h2>
              </Reveal>
              {aboutPage.story.paragraphs.map((p, i) => (
                <Reveal key={i} animation="fadeRight" delay={100 + i * 80}>
                  <p className="text-muted" style={{ marginTop: 18 }}>{p}</p>
                </Reveal>
              ))}
              <Reveal animation="fadeRight" delay={260}>
                <div className="flex items-center gap-16" style={{ marginTop: 32 }}>
                  <Img
                    src="/images/img-0154.jpg"
                    alt="Julian Vane, Founder & CEO"
                    style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <p className="font-headline-md" style={{ fontSize: 18, fontStyle: 'italic' }}>{aboutPage.story.signature}</p>
                    <p className="text-outline" style={{ fontSize: 13 }}>Founder & CEO</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION & VISION ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 32 }}>
            <Reveal>
              <div className="card p-24" style={{ height: '100%', borderTop: '4px solid var(--primary)' }}>
                <span className="ms ms-fill" style={{ fontSize: 40, color: 'var(--primary)' }}>{aboutPage.mission.icon}</span>
                <h2 className="font-headline-lg" style={{ marginTop: 16 }}>{aboutPage.mission.title}</h2>
                <p className="text-muted" style={{ marginTop: 14 }}>{aboutPage.mission.text}</p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card p-24" style={{ height: '100%', borderTop: '4px solid var(--secondary)' }}>
                <span className="ms ms-fill" style={{ fontSize: 40, color: 'var(--secondary-dark)' }}>{aboutPage.vision.icon}</span>
                <h2 className="font-headline-lg" style={{ marginTop: 16 }}>{aboutPage.vision.title}</h2>
                <p className="text-muted" style={{ marginTop: 14 }}>{aboutPage.vision.text}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ VALUES ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Values" title="What We Stand For" />
          <StaggerReveal stagger={100} className="grid-3" style={{ marginTop: 56 }}>
            {aboutPage.values.map((v) => (
              <div key={v.title} className="card p-20 text-center card-lift" style={{ height: '100%' }}>
                <span className="ms ms-fill" style={{ fontSize: 36, color: 'var(--tertiary-dark)', background: 'var(--tertiary-container)', borderRadius: '50%', padding: 15, display: 'inline-block' }}>
                  {v.icon}
                </span>
                <h3 className="font-headline-md" style={{ marginTop: 16, marginBottom: 8 }}>{v.title}</h3>
                <p className="text-muted" style={{ fontSize: 14 }}>{v.text}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Why Us" title={aboutPage.whyChoose.title} />
          <div className="grid-4" style={{ marginTop: 56 }}>
            {aboutPage.whyChoose.items.map((w, i) => (
              <Reveal key={w.title} delay={(i % 4) * 80}>
                <div className="card p-20 text-center" style={{ height: '100%' }}>
                  <span className="ms ms-fill" style={{ fontSize: 38, color: 'var(--primary)', background: 'var(--surface-low)', borderRadius: '50%', padding: 16 }}>{w.icon}</span>
                  <h3 className="font-headline-md" style={{ marginTop: 16 }}>{w.title}</h3>
                  <p className="text-muted" style={{ fontSize: 14, marginTop: 6 }}>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DESTINATIONS BENTO ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow={aboutPage.destinations.eyebrow} title={aboutPage.destinations.title} />
          <Reveal>
            <div className="bento-grid" style={{ marginTop: 56 }}>
              {aboutPage.destinations.items.map((d) => (
                <Link
                  key={d.name}
                  to={d.to}
                  className={`zoom relative overflow-hidden rounded-lg ${d.span === 'tall' ? 'bento-tall' : 'bento-half'}`}
                  style={{ borderRadius: 'var(--r-lg)', display: 'block', position: 'relative' }}
                >
                  <Img
                    src={d.image}
                    alt={d.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(31,45,61,0.7))' }} />
                  <div className="absolute flex items-center gap-12" style={{ bottom: 20, left: 20 }}>
                    <span className="chip chip-glass">{d.name}</span>
                    <span className="ms text-white" style={{ fontSize: 22 }}>arrow_forward</span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Our Process" title="From Dream to Departure in 5 Steps" />
          <div className="grid-3" style={{ marginTop: 56 }}>
            {aboutPage.process.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 100}>
                <div className="card p-24 flex items-center gap-20" style={{ height: '100%' }}>
                  <div
                    className="relative flex items-center justify-center"
                    style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: '#fff', flexShrink: 0 }}
                  >
                    <span className="ms" style={{ fontSize: 30 }}>{s.icon}</span>
                    <span className="badge badge-gold absolute" style={{ top: -4, right: -4, minWidth: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, fontSize: 12 }}>
                      {i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline-md" style={{ fontSize: 18 }}>{s.title}</h3>
                    <p className="text-muted" style={{ fontSize: 14, marginTop: 4 }}>{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section relative overflow-hidden">
        <div ref={statsBgRef} className="absolute inset-0 parallax-layer" style={{ backgroundImage: 'url(/images/img-0145.webp)', backgroundSize: 'cover', backgroundPosition: 'center', inset: '-40px 0 0 0' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(120deg, rgba(0,87,191,0.9), rgba(43,127,255,0.7))' }} />
        <div className="container relative" style={{ zIndex: 2 }}>
          <StaggerReveal stagger={100} className="grid-4" style={{ gap: 32 }}>
            {aboutPage.stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display-lg text-white" style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontWeight: 800 }}>
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <div className="divider" style={{ margin: '12px auto' }} />
                <p className="text-white" style={{ fontSize: 15, opacity: 0.9 }}>{s.label}</p>
              </div>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Team" title="The People Behind the Magic" subtitle="Travel designers, destination specialists and your 24/7 support crew." />
          <StaggerReveal stagger={100} className="grid-4" asList style={{ marginTop: 56 }}>
            {aboutPage.team.map((m) => (
              <Tilt key={m.name} max={6}>
                <div
                  className="card overflow-hidden text-center card-lift"
                  style={{ height: '100%', cursor: 'pointer' }}
                  onClick={() => setTeamMember(m)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTeamMember(m); } }}
                  aria-label={`View details for ${m.name}`}
                >
                  <div className="img-zoom" style={{ height: 280 }}>
                    <Img
                      src={m.image}
                      alt={m.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div className="p-24">
                    <h3 className="font-headline-md">{m.name}</h3>
                    <p className="text-primary" style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{m.role}</p>
                  </div>
                </div>
              </Tilt>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* Team Member Modal */}
      {teamMember && (
        <div
          className="modal-overlay"
          onClick={() => setTeamMember(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}
          role="dialog"
          aria-modal="true"
          aria-label={`Team member: ${teamMember.name}`}
        >
          <div
            className="card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 480, width: '100%', overflow: 'hidden' }}
          >
            <div style={{ height: 300, position: 'relative' }}>
              <Img
                src={teamMember.image}
                alt={teamMember.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                onClick={() => setTeamMember(null)}
                className="btn btn-white"
                style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                aria-label="Close"
              >
                <span className="ms">close</span>
              </button>
            </div>
            <div className="p-32">
              <h2 className="font-headline-lg">{teamMember.name}</h2>
              <p className="text-primary" style={{ fontWeight: 600, marginTop: 4 }}>{teamMember.role}</p>
              {teamMember.bio && (
                <p className="text-muted" style={{ marginTop: 12, lineHeight: 1.7 }}>{teamMember.bio}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============ GALLERY ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <SectionHeading eyebrow="Moments Captured" title="Life at Summer Escape" />
          <Reveal style={{ marginTop: 48 }}>
            <Gallery images={aboutPage.gallery} />
          </Reveal>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <div className="split-faq">
            <Reveal animation="fadeLeft">
              <span className="eyebrow">FAQ</span>
              <h2 className="font-headline-lg" style={{ marginTop: 12, maxWidth: 420 }}>About Summer Escape</h2>
              <p className="text-muted" style={{ marginTop: 16, maxWidth: 380 }}>
                Answers to the questions we hear most often.
              </p>
              <MagneticButton className="btn btn-outline" strength={0.2} style={{ marginTop: 28 }}>
                <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Talk to Us</Link>
              </MagneticButton>
            </Reveal>
            <Reveal animation="fadeRight" delay={120}>
              <FAQ items={aboutPage.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection
        image="/images/img-0094.jpg"
        title="Let's Write Your Story Together"
        text="Join 10,000+ travelers who trusted us with the journey of a lifetime."
        primary={{ label: 'Plan My Trip', to: '/contact' }}
        secondary={{ label: 'Browse Destinations', to: '/destinations' }}
      />
    </>
  );
}
