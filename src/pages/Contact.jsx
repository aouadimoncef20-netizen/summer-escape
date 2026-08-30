import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { contactPage, site } from '../data/site';
import { submitLead } from '../lib/leads';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Img from '../components/Img';
import FAQ from '../components/FAQ';
import JsonLd from '../components/JsonLd';
import CTASection from '../components/CTASection';
import Tilt from '../components/Tilt';
/* ---- Enhanced components ---- */
import MagneticButton from '../components/MagneticButton';
import StaggerReveal from '../components/StaggerReveal';

/**
 * CONTACT PAGE — hero, contact cards, consultation form (with success
 * state), advantage features, flagship office + map placeholder,
 * consultation CTA, FAQ, social & newsletter.
 */
export default function Contact() {
  const [params] = useSearchParams();
  const preselect = params.get('dest') || '';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: contactPage.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <PageHero
        image={contactPage.hero.image}
        eyebrow={contactPage.hero.eyebrow}
        title={contactPage.hero.title}
        subtitle={contactPage.hero.subtitle}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        primary={{ label: 'Start Planning', to: '#form' }}
        secondary={{ label: 'View Destinations', to: '/destinations' }}
      />

      {/* ============ CONTACT CARDS ============ */}
      <section className="section pt-16">
        <div className="container">
          <SectionHeading eyebrow="Get in Touch" title="Let's Talk Adventure" subtitle="Reach us any way you like — we reply fast." />
          <StaggerReveal stagger={80} className="grid-4 mt-14">
            {contactPage.cards.map((c) => (
              <Tilt key={c.title} max={5}>
                <div className="card p-20 text-center card-lift h-full" style={{ boxShadow: 'var(--shadow-sm)' }}>
                  <span className="ms ms-fill text-[36px] text-primary rounded-full p-4" style={{ background: 'var(--surface-low)' }}>{c.icon}</span>
                  <h3 className="font-headline-md mt-4 mb-2.5">{c.title}</h3>
                  {c.lines.map((l) => (
                    <p key={l} className="text-muted text-xs">{l}</p>
                  ))}
                </div>
              </Tilt>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ============ FORM + ADVANTAGE ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }} id="form">
        <div className="container">
          <div className="split-faq grid-cols-1 gap-14">
            <div>
              <Reveal animation="fadeRight">
                <span className="eyebrow">Free Consultation</span>
                <h2 className="font-headline-lg mt-3 max-w-[440px]">
                  Tell Us About Your Dream Trip
                </h2>
                <p className="text-muted mt-[14px] max-w-[460px]">
                  Fill in the details and a travel designer will craft your personalised quote within 24 hours.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <ConsultationForm preselect={preselect} />
              </Reveal>
            </div>
            <div>
              <Reveal animation="fadeLeft" delay={80}>
                <h3 className="font-headline-lg mb-7">The Summer Escape Advantage</h3>
                <div className="flex flex-col gap-4">
                  {contactPage.advantages.map((a, i) => (
                    <Reveal key={a.title} delay={120 + i * 80}>
                      <div className="card p-24 flex items-start gap-16 card-lift">
                        <span className="ms ms-fill text-[30px] shrink-0" style={{ color: 'var(--secondary-dark)' }}>{a.icon}</span>
                        <div>
                          <h4 className="font-headline-md text-[17px] mb-1">{a.title}</h4>
                          <p className="text-muted text-xs">{a.text}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="card p-20 mt-6 border-none" style={{ background: 'linear-gradient(120deg, var(--primary), var(--primary-dark))' }}>
                  <p className="font-headline-md text-white">Prefer to talk it through?</p>
                  <p className="text-white opacity-90 text-xs mt-2">
                    Call or WhatsApp our travel experts — available 24/7.
                  </p>
                  <MagneticButton strength={0.2}>
                    <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="btn btn-white mt-5">
                      <span className="ms">call</span> {site.phone}
                    </a>
                  </MagneticButton>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OFFICE + MAP ============ */}
      <Reveal>
        <section className="section">
          <div className="container">
            <SectionHeading eyebrow="Visit Us" title={contactPage.office.title} subtitle={contactPage.office.text} />
            <div className="split mt-12 items-stretch">
              <Reveal>
                {/* Map placeholder — contact page image from the design */}
                <div className="relative rounded-lg overflow-hidden img-zoom min-h-[400px]" style={{ borderRadius: 'var(--r-lg)', border: '1px solid var(--outline-variant)' }}>
                  <Img
                    src={contactPage.office.image}
                    alt="Map to the Summer Escape Travel flagship office in Algiers"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                  />
                <div className="absolute top-5 left-5">
                  <span className="chip chip-glass text-primary">
                    <span className="ms ms-fill text-error text-base">location_on</span>
                    Algiers, Algeria
                  </span>
                </div>
                <div className="absolute bottom-5 right-5">
                  <span className="chip chip-glass text-primary">
                    <span className="ms text-base" style={{ color: 'var(--secondary-dark)' }}>map</span>
                    Interactive map — placeholder
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="flex flex-col gap-5 h-full">
                <div className="card p-20 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-12">
                    <span className="ms ms-fill text-[34px]" style={{ color: 'var(--secondary-dark)' }}>schedule</span>
                    <div>
                      <p className="font-headline-md text-[17px]">Office Hours</p>
                      {site.hours.map((h) => (
                        <p key={h.days} className="text-muted text-xs">{h.days} · {h.time}</p>
                      ))}
                    </div>
                  </div>
                  <span className="chip" style={{ background: 'rgba(57,197,187,0.14)', color: 'var(--secondary-dark)' }}>
                    <span className="ms text-[15px]">fiber_manual_record</span>
                    {contactPage.office.status}
                  </span>
                </div>
                <div className="grid-2 gap-4 flex-1">
                  {contactPage.office.perks.map((p) => (
                    <div key={p.label} className="card p-24 flex items-center gap-12">
                      <span className="ms ms-fill text-[26px] text-primary">{p.icon}</span>
                      <p className="text-xs font-semibold">{p.label}</p>
                    </div>
                  ))}
                </div>
                <a
                  href="https://maps.google.com/?q=Algiers,+Algeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg btn-block"
                >
                  <span className="ms">directions</span> Get Directions
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      </Reveal>

      {/* ============ CONSULTATION CTA ============ */}
      <CTASection
        image="/images/img-0158.jpg"
        title={contactPage.cta.title}
        text={contactPage.cta.text}
        primary={{ label: 'Schedule a Call', to: '#form' }}
        secondary={{ label: 'WhatsApp Us', to: '#form' }}
      />

      {/* ============ FAQ ============ */}
      <section className="section" style={{ background: 'var(--surface-low)' }}>
        <div className="container">
          <div className="split-faq">
            <Reveal>
              <span className="eyebrow">FAQ</span>
              <h2 className="font-headline-lg mt-3 max-w-[420px]">Contact & Booking Questions</h2>
              <p className="text-muted mt-4 max-w-[380px]">
                Quick answers before you reach out.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <FAQ items={contactPage.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SOCIAL + NEWSLETTER ============ */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 items-center">
            <Reveal>
              <div className="text-center">
                <SectionHeading eyebrow="Follow the Journey" title="Summer Escape, Everywhere" />
                <StaggerReveal stagger={100} className="flex justify-center gap-16 mt-8">
                  {site.social.map((s) => (
                    <a key={s.name} href={s.url || '#/'} className="card p-24 text-center card-lift min-w-[160px]" target="_blank" rel="noopener noreferrer">
                      <span className="ms ms-fill text-[34px] text-primary">{s.icon}</span>
                      <p className="font-bold mt-2.5">{s.name}</p>
                      <p className="text-primary text-[13px]">{s.handle}</p>
                    </a>
                  ))}
                </StaggerReveal>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/* ============ Consultation form ============ */
function ConsultationForm({ preselect }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    destination: preselect || contactPage.form.destinations[0].value,
    date: '',
    travelers: 2,
    message: '',
    privacy: true,
    website: '', // honeypot — bots fill this, humans don't
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [invalidFields, setInvalidFields] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    // Honeypot check — silently reject bot submissions
    if (form.website) return;
    const inv = {};
    if (!form.name.trim()) inv.name = true;
    if (!/.+@.+\..+/.test(form.email)) inv.email = true;
    if (!form.phone.trim()) inv.phone = true;
    if (!form.privacy) inv.privacy = true;
    if (Object.keys(inv).length > 0) {
      setInvalidFields(inv);
      setError(Object.keys(inv).includes('privacy')
        ? 'Please accept the privacy policy to continue.'
        : 'Please fill in your name, a valid email and phone number.');
      return;
    }
    setInvalidFields({});
    setError('');
    setSending(true);
    const destLabel = contactPage.form.destinations.find((d) => d.value === form.destination)?.label;
    try {
      await submitLead({
        type: 'consultation',
        params: {
          subject: `Free consultation — ${destLabel || form.destination}`,
          to_name: 'Summer Escape Team',
          from_name: form.name,
          reply_to: form.email,
          destination: destLabel || form.destination,
          travel_date: form.date || 'Flexible',
          travelers: String(form.travelers),
          message: form.message || '—',
          phone: form.phone,
        },
      });
      setSent(true);
    } catch (err) {
      console.error('Contact form submission failed:', err);
      setError('Something went wrong. Please try again or contact us directly.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="card p-24 text-center" style={{ borderTop: '4px solid var(--secondary)' }}>
        <span className="ms ms-fill text-[56px]" style={{ color: 'var(--secondary-dark)' }}>mark_email_read</span>
        <h3 className="font-headline-lg mt-4">Message Sent!</h3>
        <p className="text-muted mt-3 max-w-[380px] mx-auto">
          Thank you, {form.name.split(' ')[0] || 'traveler'}! Your request for <strong className="text-primary">
            {contactPage.form.destinations.find((d) => d.value === form.destination)?.label}
          </strong> is in our inbox. A travel designer will reach out within 24 hours.
        </p>
        <div className="card p-24 mt-6 text-left text-xs" style={{ background: 'var(--surface-low)' }}>
          <p className="text-muted">We'll contact you at <strong className="text-primary">{form.email}</strong> and <strong className="text-primary">{form.phone}</strong>.</p>
          <p className="text-muted mt-1.5">Meanwhile, explore our <Link to="/destinations" className="text-primary font-semibold underline">destinations</Link>.</p>
        </div>
        <button className="btn btn-outline mt-6" onClick={() => setSent(false)}>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className="card p-20 mt-7" onSubmit={submit} aria-label="Consultation request form">
      {/* Honeypot — hidden from humans, bots fill it */}
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
        <label htmlFor="c-website">Leave this blank</label>
        <input id="c-website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
      </div>
      <div className="grid-2 gap-4">
        <div className="field">
          <label htmlFor="c-name">Your Name *</label>
          <input id="c-name" className="input input-white" placeholder="Jane Doe" value={form.name} onChange={set('name')} required aria-invalid={invalidFields.name || undefined} aria-describedby={invalidFields.name ? 'c-name-error' : undefined} />
          {invalidFields.name && <span id="c-name-error" className="field-error text-xs block mt-1">Please enter your name.</span>}
        </div>
        <div className="field">
          <label htmlFor="c-email">Email *</label>
          <input id="c-email" type="email" className="input input-white" placeholder="jane@example.com" value={form.email} onChange={set('email')} required aria-invalid={invalidFields.email || undefined} aria-describedby={invalidFields.email ? 'c-email-error' : undefined} />
          {invalidFields.email && <span id="c-email-error" className="field-error text-xs block mt-1">Please enter a valid email address.</span>}
        </div>
      </div>
      <div className="grid-2 gap-4">
        <div className="field">
          <label htmlFor="c-phone">Phone *</label>
          <input id="c-phone" type="tel" className="input input-white" placeholder="+213 555 123 456" value={form.phone} onChange={set('phone')} required aria-invalid={invalidFields.phone || undefined} aria-describedby={invalidFields.phone ? 'c-phone-error' : undefined} />
          {invalidFields.phone && <span id="c-phone-error" className="field-error text-xs block mt-1">Please enter a phone number.</span>}
        </div>
        <div className="field">
          <label htmlFor="c-dest">Preferred Destination</label>
          <select id="c-dest" className="input input-white" value={form.destination} onChange={set('destination')}>
            {contactPage.form.destinations.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid-2 gap-4">
        <div className="field">
          <label htmlFor="c-date">Travel Date</label>
          <input id="c-date" type="date" className="input input-white" value={form.date} onChange={set('date')} />
        </div>
        <div className="field">
          <label htmlFor="c-travelers">Number of Travelers</label>
          <input id="c-travelers" type="number" min="1" max="30" className="input input-white" value={form.travelers} onChange={set('travelers')} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-msg">Message</label>
        <textarea
          id="c-msg"
          className="input input-white"
          rows={4}
          placeholder="Tell us about your dream trip — style, budget, special occasions…"
          value={form.message}
          onChange={set('message')}
        />
      </div>
      <label className="flex items-start gap-12 text-xs cursor-pointer mb-6" style={{ color: 'var(--text-variant)' }}>
        <input
          type="checkbox"
          checked={form.privacy}
          onChange={set('privacy')}
          className="mt-0.5"
          style={{ width: 18, height: 18, accentColor: 'var(--primary)' }}
        />
        <span>I agree to the privacy policy and consent to being contacted about my travel plans.</span>
      </label>
      {error && (
        <p role="alert" className="chip text-error mb-4 w-full justify-center" style={{ background: 'rgba(186,26,26,0.1)' }}>
          <span className="ms text-base">error</span> {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={sending} style={{ opacity: sending ? 0.6 : 1 }}>
        {sending
          ? <><span className="ms" style={{ animation: 'loaderSpin 0.8s linear infinite' }}>progress_activity</span> Sending…</>
          : <><span className="ms">send</span> Send Message</>}
      </button>
      <p className="text-outline text-center text-[13px] mt-4">
        Sent securely to our travel team — we never share your details. Average reply time: under 24h.
      </p>
    </form>
  );
}
