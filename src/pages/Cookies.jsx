import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

/**
 * COOKIE POLICY — Explains cookies used and provides consent management.
 */
export default function Cookies() {
  return (
    <>
      <PageHero
        image="/images/img-0158.jpg"
        eyebrow="Legal"
        title="Cookie Policy"
        subtitle="How we use cookies to improve your browsing experience."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Cookie Policy' }]}
      />

      <section className="section" style={{ paddingTop: 64 }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <Reveal>
            <p className="text-muted" style={{ marginBottom: 24, fontSize: 14 }}>
              <strong>Last updated:</strong> August 29, 2026
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>What Are Cookies?</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              Cookies are small text files placed on your device when you visit a website. They help us understand how you use our site and improve your experience.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>Cookies We Use</h2>

            <div className="card p-24" style={{ marginBottom: 16 }}>
              <h3 className="font-headline-md" style={{ fontSize: 16, marginBottom: 8 }}>Essential Cookies</h3>
              <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7 }}>
                These are necessary for the website to function. They enable core features like navigation, form submission, and session management. You cannot opt out of these as the site will not work without them.
              </p>
            </div>

            <div className="card p-24" style={{ marginBottom: 16 }}>
              <h3 className="font-headline-md" style={{ fontSize: 16, marginBottom: 8 }}>Preference Cookies</h3>
              <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7 }}>
                These remember your choices (such as theme preference or language) so you don't have to set them every time you visit. They expire after 12 months.
              </p>
            </div>

            <div className="card p-24" style={{ marginBottom: 16 }}>
              <h3 className="font-headline-md" style={{ fontSize: 16, marginBottom: 8 }}>Analytics Cookies</h3>
              <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.7 }}>
                These help us understand how visitors interact with our website — which pages are visited most, where users come from, and how they navigate. All data is anonymised.
              </p>
            </div>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>Third-Party Cookies</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              We may use third-party services (such as Google Analytics) that set their own cookies. These services have their own privacy policies governing how they use your data.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>Managing Cookies</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              You can control cookies through your browser settings. Most browsers allow you to:
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>View which cookies are set and delete them individually</li>
              <li>Block all or certain cookies</li>
              <li>Set preferences for specific websites</li>
            </ul>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              Note: blocking essential cookies may prevent the website from functioning correctly.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>Changes to This Policy</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>

            <p className="text-muted" style={{ marginTop: 32, lineHeight: 1.8 }}>
              For questions about our cookie practices, contact us at <a href="mailto:privacy@summerescape.com" className="text-primary">privacy@summerescape.com</a> or see our <Link to="/privacy" className="text-primary" style={{ fontWeight: 600 }}>Privacy Policy</Link>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
