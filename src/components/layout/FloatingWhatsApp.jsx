import { useLocation } from 'react-router-dom';
import { waLink } from '../../lib/constants.js';
import { track } from '../../lib/analytics.js';

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const page = pathname === '/' ? 'your services' : pathname.slice(1).replace(/[-/]/g, ' ');
  return (
    <a
      href={waLink(`Hi, I have a query about ${page}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={() => track('whatsapp_click', { where: 'floating', page: pathname })}
      className="hidden md:flex fixed bottom-6 right-6 z-30 w-14 h-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-lg hover:scale-105 transition-transform"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring" />
      <svg className="relative" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm-3 5.5c.3-.6.6-.6 1-.6h.4c.2 0 .4.1.5.5l.8 2c.1.2 0 .4-.1.6l-.5.6c.6 1.200 1.600 2.200 3 2.900l.7-.8c.2-.2.4-.2.6-.1l1.900.9c.3.1.4.3.4.6-.1 1-.9 1.800-2 2-1.100.2-3.100-.3-5-2.100C7.700 13.400 7 11.200 7.300 9.900c.1-.9.900-1.900 1.700-2.400Z" />
      </svg>
    </a>
  );
}
