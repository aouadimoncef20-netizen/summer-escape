import { Link } from 'react-router-dom';
import { footerLinks, navLinks, site } from '../data/site';
import Img from './Img';

/**
 * Site footer — brand column, explore/company links, contact info,
 * newsletter prompt & social handles.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link to="/" className="nav-logo" style={{ marginBottom: 20 }}>
            <Img src={site.logo} alt="Summer Escape Travel logo" />
            <span>Summer Escape</span>
          </Link>
          <p className="text-muted" style={{ marginTop: 20, maxWidth: 300 }}>
            Curating luxury escapes to Bali, Dubai, Spain, Tunisia and Tanzania since 2012.
          </p>
          <div className="flex gap-12" style={{ marginTop: 24 }}>
            {site.social.map((s) => (
              <a key={s.name} href={s.url || '#/'} className="social-btn" aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer">
                <span className="ms">{s.icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            {footerLinks.explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            {footerLinks.company.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Resources</h4>
          <ul>
            {footerLinks.resources.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <ul>
            <li>
              <Link to="/contact">
                <span className="ms" style={{ verticalAlign: -4, marginRight: 6 }}>location_on</span>
                {site.address}
              </Link>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>
                <span className="ms" style={{ verticalAlign: -4, marginRight: 6 }}>call</span>
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <span className="ms" style={{ verticalAlign: -4, marginRight: 6 }}>mail</span>
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Summer Escape Travel. All rights reserved.</p>
        <p>
          {footerLinks.legal?.map((l, i) => (
            <span key={l.to}>
              <Link to={l.to} style={{ color: 'inherit' }}>{l.label}</Link>
              {i < (footerLinks.legal?.length || 0) - 1 && <span style={{ margin: '0 10px' }}>·</span>}
            </span>
          ))}
          {footerLinks.legal && footerLinks.legal.length > 0 && navLinks.length > 0 && <span style={{ margin: '0 10px' }}>·</span>}
          {navLinks.map((l, i) => (
            <span key={l.to}>
              <Link to={l.to} style={{ color: 'inherit' }}>{l.label}</Link>
              {i < navLinks.length - 1 && <span style={{ margin: '0 10px' }}>·</span>}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
