import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

/**
 * PRIVACY POLICY — Required for GDPR/ePrivacy compliance.
 * Contact form + newsletter both collect personal data.
 */
export default function Privacy() {
  return (
    <>
      <PageHero
        image="/images/img-0158.jpg"
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use and protect your personal information."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="section" style={{ paddingTop: 64 }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <Reveal>
            <p className="text-muted" style={{ marginBottom: 24, fontSize: 14 }}>
              <strong>Last updated:</strong> August 29, 2026
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>1. Information We Collect</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              When you submit a consultation request, booking form, or newsletter subscription through our website, we collect:
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>Full name, email address, and phone number</li>
              <li>Travel preferences (destination, dates, number of travelers)</li>
              <li>Any additional details you provide in your message</li>
              <li>Device and browser information (automatically collected via cookies)</li>
            </ul>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>2. How We Use Your Information</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              We use your personal data to:
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>Respond to your consultation requests and prepare personalised travel quotes</li>
              <li>Process and manage your bookings</li>
              <li>Send travel updates, confirmations, and important trip information</li>
              <li>Send occasional newsletters with travel inspiration (only if you subscribe)</li>
              <li>Improve our website and services</li>
            </ul>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>3. Data Sharing</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              We do not sell or rent your personal information to third parties. We may share your data with trusted partners (such as hotels, airlines, and tour operators) solely to fulfil your booking. These partners are contractually obligated to protect your information.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>4. Data Storage & Security</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              Your data is stored securely and retained only as long as necessary to provide our services or as required by law. We implement industry-standard security measures to protect your information from unauthorised access.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>5. Your Rights</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              Under applicable data protection laws, you have the right to:
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal data</li>
              <li>Opt out of marketing communications at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>6. Cookies</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              We use essential cookies to ensure the website functions correctly. For full details, please see our <Link to="/cookies" className="text-primary" style={{ fontWeight: 600 }}>Cookie Policy</Link>.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>7. Contact Us</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              For any privacy-related questions or requests, contact our Data Protection team at <a href="mailto:privacy@summerescape.com" className="text-primary">privacy@summerescape.com</a> or call us at +213 (0) 550 123 456.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
