import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Reveal from '../components/Reveal';
import MagneticButton from '../components/MagneticButton';

/**
 * 404 page — immersive, branded, with clear recovery paths.
 * Enhanced with search, entrance animations, and magnetic CTAs.
 */
export default function NotFound() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/destinations?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <main
      className="relative overflow-hidden flex items-center min-h-screen text-center"
      style={{ paddingTop: 'var(--nav-h)' }}
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/img-0189.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.1)',
          animation: 'float 20s ease-in-out infinite',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(31,45,61,0.92), rgba(43,127,255,0.6))' }} />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="animate-float"
            style={{
              position: 'absolute',
              width: 6 + i * 3,
              height: 6 + i * 3,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${4 + i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="container relative z-[2] pt-10 pb-16">
        <Reveal animation="fadeUp">
          <span className="chip chip-glass mb-6 inline-flex">Error 404</span>
        </Reveal>

        <Reveal animation="scaleIn" delay={100}>
          <p
            className="font-display-lg text-white font-extrabold leading-none tracking-[-0.03em]"
            style={{
              fontSize: 'clamp(90px, 18vw, 180px)',
              textShadow: '0 4px 40px rgba(43,127,255,0.3)',
            }}
          >
            404
          </p>
        </Reveal>

        <Reveal animation="fadeUp" delay={200}>
          <h1 className="font-headline-lg text-white mt-2">
            This Escape Doesn't Exist... Yet
          </h1>
        </Reveal>

        <Reveal animation="fadeUp" delay={300}>
          <p className="text-white max-w-[480px] mx-auto mt-4 opacity-[0.92] text-[17px]">
            The page you're looking for has drifted off the map. Let's get you back to paradise.
          </p>
        </Reveal>

        {/* Search bar */}
        <Reveal animation="fadeUp" delay={350}>
          <form onSubmit={onSearch} className="max-w-[420px] mx-auto mt-7">
            <div
              className="flex gap-2 backdrop-blur-md rounded-full p-1.5"
              style={{
                background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            >
              <span className="ms flex items-center pl-3.5 text-[20px]" style={{ color: 'rgba(255,255,255,0.7)' }}>search</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, packages..."
                aria-label="Search the site"
                className="flex-1 border-none outline-none bg-transparent text-white text-[15px] py-2.5 px-2"
              />
              <button type="submit" className="btn btn-white rounded-full py-2.5 px-5 text-xs">
                Search
              </button>
            </div>
          </form>
        </Reveal>

        <Reveal animation="fadeUp" delay={400}>
          <div className="flex flex-wrap justify-center gap-16 mt-9">
            <MagneticButton strength={0.3}>
              <Link to="/" className="btn btn-white btn-lg">
                <span className="ms">home</span> Back Home
              </Link>
            </MagneticButton>
            <MagneticButton strength={0.3}>
              <Link to="/destinations" className="btn btn-glass btn-lg">
                Explore Destinations <span className="ms">arrow_forward</span>
              </Link>
            </MagneticButton>
          </div>
        </Reveal>

        {/* Popular pages */}
        <Reveal animation="fadeUp" delay={600}>
          <div className="mt-16">
            <p className="text-white opacity-60 text-[13px]">or try one of these popular pages</p>
            <div className="flex justify-center gap-24 mt-4">
              {[
                { label: 'Packages', to: '/packages', icon: 'flight_takeoff' },
                { label: 'About Us', to: '/about', icon: 'groups' },
                { label: 'Contact', to: '/contact', icon: 'support_agent' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-white notfound-link opacity-70 text-xs no-underline flex flex-col items-center gap-1.5"
                  style={{ transition: 'opacity 0.3s' }}
                >
                  <span className="ms text-[22px]">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
