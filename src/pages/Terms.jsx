import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

/**
 * TERMS & CONDITIONS — Governs use of the website and booking services.
 */
export default function Terms() {
  return (
    <>
      <PageHero
        image="/images/img-0158.jpg"
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="The terms governing your use of our website and travel booking services."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
      />

      <section className="section" style={{ paddingTop: 64 }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <Reveal>
            <p className="text-muted" style={{ marginBottom: 24, fontSize: 14 }}>
              <strong>Last updated:</strong> August 29, 2026
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>1. Acceptance of Terms</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              By accessing or using the Summer Escape Travel website and services, you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use our website or services.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>2. Booking &amp; Payments</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              All bookings are subject to availability. A deposit is required to confirm your reservation, with the remaining balance due before the departure date. Prices shown on our website are indicative and may vary based on travel dates, availability, and exchange rates.
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>Deposits are non-refundable unless stated otherwise in your booking confirmation</li>
              <li>Full payment must be received at least 30 days before departure</li>
              <li>Prices are quoted in USD unless otherwise specified</li>
              <li>We reserve the right to correct pricing errors before payment is confirmed</li>
            </ul>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>3. Cancellation &amp; Refunds</h2>
            <p className="text-muted" style={{ marginBottom: 16, lineHeight: 1.8 }}>
              Cancellation policies vary by package and are detailed in your booking confirmation. Generally:
            </p>
            <ul className="text-muted" style={{ marginBottom: 24, paddingLeft: 24, lineHeight: 2 }}>
              <li>Cancellations 60+ days before departure: full refund minus deposit</li>
              <li>Cancellations 30–59 days: 50% refund</li>
              <li>Cancellations fewer than 30 days: no refund</li>
            </ul>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>4. Travel Documents &amp; Visas</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              It is the traveller's responsibility to ensure they have valid passports, visas, and any other travel documents required for their destination. Summer Escape Travel can assist with visa applications but does not guarantee approval.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>5. Travel Insurance</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              Comprehensive travel insurance is strongly recommended for all bookings. We can arrange coverage through our trusted insurance partners. Summer Escape Travel is not liable for any losses not covered by insurance.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>6. Liability</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              While we take every care to ensure the quality of our services, Summer Escape Travel acts as an intermediary between you and third-party providers (hotels, airlines, tour operators). We are not liable for the acts, omissions, or defaults of these providers.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>7. Changes to Your Itinerary</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              We reserve the right to make reasonable changes to itineraries due to weather, local conditions, or safety concerns. Alternative arrangements of comparable standard will be provided where possible.
            </p>

            <h2 className="font-headline-md" style={{ marginBottom: 16 }}>8. Governing Law</h2>
            <p className="text-muted" style={{ marginBottom: 24, lineHeight: 1.8 }}>
              These terms are governed by the laws of Algeria. Any disputes shall be subject to the exclusive jurisdiction of the courts of Algiers.
            </p>

            <p className="text-muted" style={{ marginTop: 32, lineHeight: 1.8 }}>
              For questions about these terms, contact us at <a href="mailto:legal@summerescape.com" className="text-primary">legal@summerescape.com</a> or see our <Link to="/contact" className="text-primary" style={{ fontWeight: 600 }}>Contact page</Link>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
