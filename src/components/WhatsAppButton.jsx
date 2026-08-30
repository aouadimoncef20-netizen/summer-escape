import { site } from '../data/site';

/**
 * WhatsApp floating button — fixed bottom-left, links to WhatsApp chat.
 */
export default function WhatsAppButton() {
  const phone = site.phone?.replace(/[^0-9+]/g, '') || '+213550123456';
  const message = encodeURIComponent('Hi! I\'m interested in planning a luxury vacation with Summer Escape Travel.');

  return (
    <a
      href={`https://wa.me/${phone.replace('+', '')}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="whatsapp-float fixed bottom-[88px] left-5 z-[999] w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center no-underline"
      style={{
        boxShadow: '0 4px 16px rgba(37, 211, 102, 0.4)',
        transition: 'transform 0.3s var(--ease-out)',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
    >
      <span className="ms text-[28px]">chat</span>
    </a>
  );
}
