import { Link } from 'react-router-dom';
import { waLink, telLink } from '../../lib/constants.js';
import { usePrefs } from '../../lib/prefs.jsx';
import { track } from '../../lib/analytics.js';

export default function StickyMobileBar() {
  const { t } = usePrefs();
  const base = 'flex items-center justify-center min-h-[56px] text-sm font-bold';
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-30 grid grid-cols-3 border-t border-border bg-bg"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <a href={telLink()} onClick={() => track('call_click', { where: 'sticky' })} className={`${base} bg-ink text-dark-text`}>
        {t('call')}
      </a>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('whatsapp_click', { where: 'sticky' })}
        className={`${base} bg-whatsapp text-ink`}
      >
        {t('whatsapp')}
      </a>
      <Link to="/get-quote" className={`${base} bg-accent text-ink`}>
        {t('getQuote')}
      </Link>
    </div>
  );
}
