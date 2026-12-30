import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useScroll } from 'motion/react';
import Button from '../ui/Button.jsx';
import { usePrefs } from '../../lib/prefs.jsx';
import { waLink } from '../../lib/constants.js';
import { track } from '../../lib/analytics.js';

const LINKS = [
  { to: '/solutions', key: 'solutions' },
  { to: '/products', key: 'products' },
  { to: '/projects', key: 'projects' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
];

function IconButton({ label, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-current/10 transition-colors ${className}`}
    >
      {children}
    </button>
  );
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' };

export default function Header({ onSearch }) {
  const { pathname } = useLocation();
  const { theme, setTheme, lang, setLang, t } = usePrefs();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 240 && y > lastY.current);
      lastY.current = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const overHero = pathname === '/' && !scrolled && !open;
  const tone = overHero ? 'text-white' : 'text-primary';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-transform duration-300 ease-smooth ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${overHero ? 'bg-transparent' : 'bg-bg/95 md:bg-bg/80 md:backdrop-blur-lg border-b border-border'}`}
      >
        <div className={`max-w-container mx-auto px-4 md:px-12 h-16 md:h-20 flex items-center justify-between ${tone}`}>
          <NavLink to="/" className="font-display font-extrabold text-base sm:text-xl tracking-tight flex items-center gap-2 whitespace-nowrap shrink-0">
            <span aria-hidden="true" className="grid grid-rows-3 gap-[3px] w-5">
              <i className="block h-[5px] rounded-[1px] bg-accent" />
              <i className="block h-[5px] rounded-[1px] bg-water-light" />
              <i className="block h-[5px] rounded-[1px] bg-current opacity-60" />
            </span>
            Shri Siddhi Vinayak
          </NavLink>

          <nav className="hidden xl:flex items-center gap-8" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `relative text-sm font-semibold py-2 after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-accent after:transition-all after:duration-300 ${
                    isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  }`
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <IconButton label="Search (Ctrl K)" onClick={onSearch} className="hidden sm:flex">
              <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </IconButton>
            <IconButton label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
              )}
            </IconButton>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              aria-label="Switch language"
              className="min-h-[44px] px-3 text-sm font-bold rounded-full hover:bg-current/10"
            >
              {lang === 'en' ? 'हिं' : 'EN'}
            </button>
            <div className="hidden md:flex items-center gap-2 ml-2">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { where: 'header' })}
                className="min-h-[44px] px-4 inline-flex items-center rounded-sm bg-whatsapp text-ink text-sm font-bold"
              >
                {t('whatsapp')}
              </a>
              <Button to="/get-quote" variant="accent">{t('getQuote')}</Button>
            </div>
            <IconButton label={t('menu')} onClick={() => setOpen((o) => !o)} className="xl:hidden">
              <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </IconButton>
          </div>
        </div>
        <m.div style={{ scaleX: scrollYProgress }} className="h-[3px] origin-left bg-gradient-to-r from-water to-water-light" aria-hidden="true" />
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 bg-ink text-dark-text pt-24 px-6 pb-8 flex flex-col overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <m.div key={l.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <NavLink to={l.to} className="block py-3 font-display text-4xl font-bold border-b border-white/10">
                    {t(l.key)}
                  </NavLink>
                </m.div>
              ))}
            </nav>
            <div className="mt-auto pt-8 grid gap-3">
              <button type="button" onClick={() => { setOpen(false); onSearch(); }} className="min-h-[48px] rounded-sm border border-white/20 font-semibold">
                {t('search')}
              </button>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="min-h-[52px] flex items-center justify-center rounded-sm bg-whatsapp text-ink font-bold">
                {t('whatsapp')}
              </a>
              <Button to="/get-quote" variant="accent">{t('getQuote')}</Button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
