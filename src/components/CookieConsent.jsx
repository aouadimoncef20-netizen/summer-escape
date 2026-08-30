import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * CookieConsent — GDPR cookie consent banner.
 * Shows once until user accepts; stored in localStorage.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem('cookieConsent')) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try { localStorage.setItem('cookieConsent', 'accepted'); } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="alert"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[8000] bg-surface border-t border-[var(--outline-variant)] py-4 px-6 flex items-center justify-center gap-4 flex-wrap"
      style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.1)' }}
    >
      <p className="flex-1 min-w-[280px] text-xs text-[var(--text-variant)] m-0">
        🍪 We use essential cookies to make this site work. Optional analytics cookies help us improve.
        By continuing, you accept our{' '}
        <Link to="/cookies" className="text-primary font-semibold">Cookie Policy</Link>.
      </p>
      <button className="btn btn-primary whitespace-nowrap" onClick={accept}>
        <span className="ms">check</span> Accept All
      </button>
    </div>
  );
}
