import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks, site } from '../data/site';
import Img from './Img';
import ThemeToggle from './ThemeToggle';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Fixed glass navbar with active-page highlight, scroll transition
 * and mobile slide-down menu.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation & lock body scroll while open
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Focus trap for mobile menu
  useEffect(() => {
    if (!open || !menuRef.current) return;
    const el = menuRef.current;
    const first = el.querySelector(FOCUSABLE);
    if (first) first.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'Tab') {
        const focusable = el.querySelectorAll(FOCUSABLE);
        if (focusable.length === 0) return;
        const lastEl = focusable[focusable.length - 1];
        if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          focusable[0].focus();
        } else if (e.shiftKey && document.activeElement === focusable[0]) {
          e.preventDefault();
          lastEl.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="nav-logo" aria-label="Summer Escape Travel — Home">
            <Img src={site.logo} alt="Summer Escape Travel logo" eager />
            <span>Summer Escape</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <ThemeToggle />

          <Link to="/contact" className="btn btn-primary nav-cta">
            <span className="ms">flight_takeoff</span> Plan My Trip
          </Link>

          <button
            className="nav-burger"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className="ms">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" ref={menuRef} role="dialog" aria-label="Mobile navigation">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `mobile-link ${isActive ? 'active' : ''}`}
            >
              {l.label}
              <span className="ms">chevron_right</span>
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary btn-block">
            <span className="ms">flight_takeoff</span> Plan My Trip
          </Link>
        </div>
      )}
    </>
  );
}
