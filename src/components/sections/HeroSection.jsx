import { useState } from 'react';
import { Link } from 'react-router-dom';
import { home } from '../../data/site';
import { toWebp } from '../Img';
import useParallax from '../../hooks/useParallax';
import { useBooking } from '../BookingContext';
import Reveal from '../Reveal';
import MagneticButton from '../MagneticButton';
import TextReveal from '../TextReveal';
import Counter from '../Counter';

export default function HeroSection() {
  const { openBooking } = useBooking();
  const heroBgRef = useParallax(0.3);
  const [search, setSearch] = useState({
    destination: home.hero.booking.destinations[0],
    date: '',
    travelers: 2,
    budget: home.hero.booking.budgets[0],
  });

  const submitSearch = (e) => {
    e.preventDefault();
    openBooking({ destination: search.destination.split(',')[0], budget: search.budget });
  };

  return (
    <section className="hero min-h-screen" style={{ paddingTop: 'var(--nav-h)' }}>
      <div
        ref={heroBgRef}
        className="hero-bg parallax-layer"
        style={{ backgroundImage: `url(${toWebp(home.hero.image)})`, inset: '-60px 0 0 0' }}
        aria-hidden="true"
      />
      <div className="hero-overlay" style={{ background: 'linear-gradient(90deg, rgba(31,45,61,0.85) 0%, rgba(31,45,61,0.4) 60%, rgba(43,127,255,0.15) 100%)' }} />

      <div className="container hero-content pt-16 pb-24">
        <div className="max-w-[620px]">
          <Reveal animation="fadeUp" delay={0}>
            <span className="chip chip-glass mb-6">
              <span className="ms text-sm">workspace_premium</span>
              {home.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal animation="fadeUp" delay={100}>
            <h1 className="font-display-lg text-white" style={{ fontSize: 'clamp(38px, 6vw, 88px)' }}>
              <TextReveal text={home.hero.title} mode="words" stagger={60} />
            </h1>
          </Reveal>
          <Reveal animation="fadeUp" delay={200}>
            <p className="text-white mt-5 text-lg opacity-[0.92] max-w-[520px]">
              {home.hero.subtitle}
            </p>
          </Reveal>
          <Reveal animation="fadeUp" delay={300}>
            <div className="flex flex-wrap gap-16 mt-9">
              <MagneticButton className="btn btn-primary btn-lg" strength={0.2}>
                <Link to={home.hero.ctaPrimary.to} className="no-underline" style={{ color: 'inherit' }}>
                  {home.hero.ctaPrimary.label} <span className="ms">arrow_forward</span>
                </Link>
              </MagneticButton>
              <Link to={home.hero.ctaSecondary.to} className="btn btn-glass btn-lg">
                {home.hero.ctaSecondary.label}
              </Link>
            </div>
          </Reveal>
          <Reveal animation="fadeUp" delay={420}>
            <div className="flex flex-wrap gap-40 mt-14">
              {home.hero.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display-lg text-white text-[30px] font-extrabold">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-white text-[13px] opacity-80 tracking-[0.04em]">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Booking card */}
        <Reveal animation="fadeRight" delay={250}>
          <form
            onSubmit={submitSearch}
            className="glass-card hero-card glow-pulse"
            style={{ borderRadius: 'var(--r-lg)', padding: '28px 28px 32px' }}
            aria-label="Plan your trip"
          >
            <div className="flex items-center gap-12 mb-5">
              <span className="ms text-primary text-[26px]">flight_takeoff</span>
              <h2 className="font-headline-md">{home.hero.booking.title}</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-4">
                <div className="grid-2 gap-4">
                  <div className="field m-0">
                    <label htmlFor="h-dest">Destination</label>
                    <select
                      id="h-dest"
                      className="input input-white input-pill"
                      value={search.destination}
                      onChange={(e) => setSearch({ ...search, destination: e.target.value })}
                    >
                      {home.hero.booking.destinations.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="field m-0">
                    <label htmlFor="h-date">Travel Date</label>
                    <input
                      id="h-date"
                      type="date"
                      className="input input-white input-pill"
                      value={search.date}
                      onChange={(e) => setSearch({ ...search, date: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid-2 gap-4">
                  <div className="field m-0">
                    <label htmlFor="h-travelers">Travelers</label>
                    <input
                      id="h-travelers"
                      type="number"
                      min="1"
                      max="20"
                      className="input input-white input-pill"
                      value={search.travelers}
                      onChange={(e) => setSearch({ ...search, travelers: Number(e.target.value) })}
                    />
                  </div>
                  <div className="field m-0">
                    <label htmlFor="h-budget">Budget</label>
                    <select
                      id="h-budget"
                      className="input input-white input-pill"
                      value={search.budget}
                      onChange={(e) => setSearch({ ...search, budget: e.target.value })}
                    >
                      {home.hero.booking.budgets.map((b) => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <MagneticButton className="btn btn-primary btn-lg btn-block min-h-[56px]" strength={0.15} type="submit">
                <span className="ms">search</span> Search & Plan
              </MagneticButton>
            </div>
          </form>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] text-center">
        <div className="w-7 h-11 rounded-[14px] relative" style={{ border: '2px solid rgba(255,255,255,0.5)', margin: '0 auto 8px' }}>
          <div className="w-1 h-[10px] rounded-sm bg-white absolute top-2 left-1/2 -translate-x-1/2" style={{ animation: 'scrollBounce 2s ease-in-out infinite' }} />
        </div>
        <p className="text-[11px] tracking-[0.12em] uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Scroll
        </p>
      </div>
    </section>
  );
}
