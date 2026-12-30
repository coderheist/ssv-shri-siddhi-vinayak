import { useEffect, useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import StickyMobileBar from './StickyMobileBar.jsx';
import FloatingWhatsApp from './FloatingWhatsApp.jsx';
import BackToTop from './BackToTop.jsx';
import CommandPalette from './CommandPalette.jsx';
import FindMySolutionModal from '../forms/FindMySolutionModal.jsx';

export default function Layout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-accent focus:text-ink focus:px-4 focus:py-2 focus:rounded-sm font-bold"
      >
        Skip to content
      </a>
      <Header onSearch={() => setSearchOpen(true)} />
      <main id="main" className="flex-1 pb-16 md:pb-0">{children}</main>
      <Footer />
      <StickyMobileBar />
      <FloatingWhatsApp />
      <BackToTop />
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      <FindMySolutionModal />
    </div>
  );
}
