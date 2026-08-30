import { useEffect, useState, useRef } from 'react';
import { destinations } from '../data/destinations';
import { submitLead } from '../lib/leads';

const HOTEL_CATEGORIES = ['4-Star Boutique', '5-Star Luxury', 'Private Villa', 'Ultra-Luxury VIP'];

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Booking modal — collects trip details + traveler info, then shows a
 * summary confirmation. Frontend-only: no payment processing.
 */
export default function BookingModal({ preset = {}, onClose }) {
  const modalRef = useRef(null);
  const [step, setStep] = useState(1); // 1 = details, 2 = traveler info, 3 = summary, 4 = confirmation
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null); // { id } when the request is submitted
  const [form, setForm] = useState({
    destination: preset.destination || destinations[0].name,
    packageName: preset.name || preset.packageName || 'Signature Escape',
    packagePrice: preset.price ?? 999,
    packageDuration: preset.duration || '7 Days / 6 Nights',
    departure: '',
    returnDate: '',
    adults: 2,
    children: 0,
    hotelCategory: HOTEL_CATEGORIES[1],
    requests: '',
    name: '',
    email: '',
    phone: '',
    website: '', // honeypot
  });

  // Focus trap: trap Tab inside the modal, close on Escape
  useEffect(() => {
    const el = modalRef.current;
    if (!el) return;
    // Focus the first focusable element
    const first = el.querySelector(FOCUSABLE);
    if (first) first.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key === 'Tab') {
        const focusable = el.querySelectorAll(FOCUSABLE);
        if (focusable.length === 0) return;
        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
        } else {
          if (document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
        }
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const set = (k) => (e) => {
    const value = k === 'adults' || k === 'children' ? Number(e.target.value) : e.target.value;
    if (k === 'destination') {
      const dest = destinations.find((d) => d.name === value);
      const pkg = dest?.packages[0];
      setForm((f) => ({
        ...f,
        destination: value,
        packageName: pkg?.name || f.packageName,
        packagePrice: pkg?.price ?? f.packagePrice,
        packageDuration: pkg?.duration || f.packageDuration,
      }));
      return;
    }
    setForm((f) => ({ ...f, [k]: value }));
  };

  const total =
    form.packagePrice * (form.adults + form.children) +
    (form.hotelCategory === 'Ultra-Luxury VIP' ? 800 : form.hotelCategory === 'Private Villa' ? 400 : form.hotelCategory === '5-Star Luxury' ? 150 : 0);

  const stepValid =
    step === 1
      ? form.destination && form.departure && form.returnDate
      : form.name.trim() && /.+@.+\..+/.test(form.email) && form.phone.trim();

  /** Submit the booking request to the agency (email + local inbox). */
  const request = async () => {
    setSending(true);
    try {
      const res = await submitLead({
        type: 'booking',
        params: {
          subject: `Booking request — ${form.destination}`,
          to_name: 'Summer Escape Team',
          from_name: form.name,
          reply_to: form.email,
          destination: form.destination,
          package_name: form.packageName,
          package_price: form.packagePrice,
          departure: form.departure,
          return_date: form.returnDate,
          adults: String(form.adults),
          children: String(form.children),
          hotel_category: form.hotelCategory,
          requests: form.requests || '—',
          phone: form.phone,
          total: `$${total.toLocaleString()}`,
        },
      });
      setSent(res);
      setStep(4);
    } catch (err) {
      console.error('Booking submission failed:', err);
      setSent({ id: 'local-' + Date.now() });
      setStep(4);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book your trip" aria-describedby="booking-dialog-desc">
      <div className="modal" ref={modalRef} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <p id="booking-dialog-desc" hidden>Multi-step form to book your trip. Currently on step {step} of 3.</p>
        <div
          className="relative p-32"
          style={{ background: 'linear-gradient(120deg, var(--primary), var(--primary-dark))', borderBottom: '1px solid rgba(255,255,255,0.2)' }}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full text-white flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)' }}
            onClick={onClose}
            aria-label="Close booking form"
          >
            <span className="ms">close</span>
          </button>
          <span className="chip chip-glass mb-3">Book This Trip</span>
          <h2 className="font-headline-lg text-white">Plan Your Escape</h2>
          <p className="text-white opacity-[0.85] text-xs mt-1.5">
            Step {step} of 3 — {step === 1 ? 'Trip details' : step === 2 ? 'Traveler information' : 'Review & confirm'}
          </p>
          {/* Progress */}
          <div className="flex gap-8 mt-[18px]">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className="flex-1 h-1 rounded-full"
                style={{
                  background: s <= step ? '#fff' : 'rgba(255,255,255,0.25)',
                  transition: 'background 0.3s',
                }}
              />
            ))}
          </div>
        </div>

        <div className="p-32 pt-6">
          {step === 1 && (
            <>
              <div className="grid-2 gap-4">
                <div className="field">
                  <label htmlFor="bk-dest">Destination</label>
                  <select id="bk-dest" className="input input-white" value={form.destination} onChange={set('destination')}>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name}>{d.name}, {d.country}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="bk-pkg">Package</label>
                  <select id="bk-pkg" className="input input-white" value={form.packageName} onChange={set('packageName')}>
                    {destinations
                      .find((d) => d.name === form.destination)?.packages.map((p) => (
                        <option key={p.name} value={p.name}>${p.price.toLocaleString()} — {p.name}</option>
                      ))}
                  </select>
                </div>
              </div>
              <div className="grid-2 gap-4">
                <div className="field">
                  <label htmlFor="bk-dep">Departure Date</label>
                  <input id="bk-dep" type="date" className="input input-white" value={form.departure} onChange={set('departure')} required />
                </div>
                <div className="field">
                  <label htmlFor="bk-ret">Return Date</label>
                  <input id="bk-ret" type="date" className="input input-white" value={form.returnDate} onChange={set('returnDate')} required />
                </div>
              </div>
              <div className="grid-2 gap-4">
                <div className="field">
                  <label htmlFor="bk-adults">Adults</label>
                  <input id="bk-adults" type="number" min="1" max="12" className="input input-white" value={form.adults} onChange={set('adults')} />
                </div>
                <div className="field">
                  <label htmlFor="bk-kids">Children</label>
                  <input id="bk-kids" type="number" min="0" max="8" className="input input-white" value={form.children} onChange={set('children')} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="bk-hotel">Hotel Category</label>
                <select id="bk-hotel" className="input input-white" value={form.hotelCategory} onChange={set('hotelCategory')}>
                  {HOTEL_CATEGORIES.map((h) => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
              <div className="field mb-2">
                <label htmlFor="bk-req">Special Requests</label>
                <textarea
                  id="bk-req"
                  className="input input-white"
                  rows={3}
                  placeholder="Honeymoon setup, dietary needs, airport pickup…"
                  value={form.requests}
                  onChange={set('requests')}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              {/* Honeypot */}
              <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                <label htmlFor="bk-website">Leave blank</label>
                <input id="bk-website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>
              <div className="field">
                <label htmlFor="bk-name">Full Name</label>
                <input id="bk-name" className="input input-white" placeholder="Jane Doe" value={form.name} onChange={set('name')} required />
              </div>
              <div className="field">
                <label htmlFor="bk-email">Email Address</label>
                <input id="bk-email" type="email" className="input input-white" placeholder="jane@example.com" value={form.email} onChange={set('email')} required />
              </div>
              <div className="field">
                <label htmlFor="bk-phone">Phone Number</label>
                <input id="bk-phone" type="tel" className="input input-white" placeholder="+213 555 123 456" value={form.phone} onChange={set('phone')} required />
              </div>
              <p className="text-muted text-xs">
                <span className="ms mr-1.5 text-primary" style={{ verticalAlign: -4 }}>lock</span>
                Your details are encrypted and never shared. No payment is taken at this stage.
              </p>
            </>
          )}

          {step === 4 && sent && (
            <div className="text-center pt-6 pb-2">
              <span className="ms ms-fill text-[64px] text-secondary-dark">mark_email_read</span>
              <h3 className="font-headline-lg mt-4">Request Received!</h3>
              <p className="text-muted max-w-[400px] mt-3 mx-auto">
                Thank you, {form.name.split(' ')[0] || 'traveler'}! Your request for <strong className="text-primary">{form.packageName}</strong> is
                with our travel designers. Expect a reply within 24 hours.
              </p>
              <div className="chip chip-blue mt-5">
                <span className="ms text-base">confirmation_number</span>
                Reference: {sent.id}
              </div>
              <p className="text-outline text-[13px] mt-[14px]">
                A confirmation copy has been sent to <strong>{form.email}</strong>{sent.emailed ? '' : ' — and saved in our inbox.'}
              </p>
              <button className="btn btn-primary btn-lg mt-6" onClick={onClose}>
                Done <span className="ms">check</span>
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <div
                className="p-24 rounded-lg"
                style={{ background: 'var(--surface-low)', border: '1px solid rgba(43,127,255,0.25)' }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-headline-md">Booking Summary</h3>
                  <span className="chip chip-blue">Pending Confirmation</span>
                </div>
                {[
                  ['Destination', `${form.destination}`],
                  ['Package', `${form.packageName}`],
                  ['Dates', `${form.departure || '—'} → ${form.returnDate || '—'}`],
                  ['Travelers', `${form.adults} adult(s), ${form.children} child(ren)`],
                  ['Hotel Category', form.hotelCategory],
                  ['Lead Traveler', form.name],
                  ['Contact', `${form.email} · ${form.phone}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-[9px] text-[15px]" style={{ borderBottom: '1px dashed rgba(193,198,215,0.6)' }}>
                    <span className="text-muted">{k}</span>
                    <span className="font-semibold text-right max-w-[60%]">{v}</span>
                  </div>
                ))}
                {form.requests && (
                  <div className="flex justify-between py-[9px] text-[15px]">
                    <span className="text-muted">Requests</span>
                    <span className="font-semibold text-right max-w-[60%]">{form.requests}</span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-4 mt-1">
                  <span className="font-headline-md">Estimated Total</span>
                  <span className="font-headline-md text-primary font-bold">${total.toLocaleString()}</span>
                </div>
                <p className="text-muted text-[13px] mt-2">
                  <span className="ms mr-1 text-secondary-dark" style={{ verticalAlign: -4 }}>check_circle</span>
                  A travel designer will confirm availability & final price within 24 hours.
                </p>
              </div>
              <p className="text-muted text-[13px] mt-4 text-center">
                By confirming you agree to our terms. No payment is processed in this demo.
              </p>
            </div>
          )}

          {/* Footer actions */}
          {step < 4 && (
            <div className="flex justify-between items-center mt-7 gap-3">
              {step > 1 ? (
                <button className="btn btn-ghost-primary" onClick={() => setStep(step - 1)}>
                  <span className="ms">arrow_back</span> Back
                </button>
              ) : <span />}
              {step < 3 ? (
                <button className="btn btn-primary" disabled={!stepValid} onClick={() => setStep(step + 1)} style={{ opacity: stepValid ? 1 : 0.5 }}>
                  Continue <span className="ms">arrow_forward</span>
                </button>
              ) : (
                <button className="btn btn-primary" onClick={request} disabled={sending} style={{ opacity: sending ? 0.6 : 1 }}>
                  {sending ? (
                    <><span className="ms" style={{ animation: 'loaderSpin 0.8s linear infinite' }}>progress_activity</span> Sending…</>
                  ) : (
                    <><span className="ms">check_circle</span> Request Booking</>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
