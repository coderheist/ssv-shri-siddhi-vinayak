import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const PrefsContext = createContext(null);

const DICT = {
  en: {
    solutions: 'Solutions', products: 'Products', projects: 'Projects', about: 'About', contact: 'Contact',
    getQuote: 'Get Quote', whatsapp: 'WhatsApp', call: 'Call Now',
    heroTitle: 'Waterproofing that actually stops the leak.',
    findSolution: 'Find My Solution', bookInspection: 'Book a Site Visit',
    search: 'Search products, solutions…', menu: 'Menu',
  },
  hi: {
    solutions: 'समाधान', products: 'उत्पाद', projects: 'प्रोजेक्ट', about: 'हमारे बारे में', contact: 'संपर्क',
    getQuote: 'कोटेशन पाएं', whatsapp: 'व्हाट्सएप', call: 'अभी कॉल करें',
    heroTitle: 'वॉटरप्रूफिंग जो लीकेज को सच में रोके।',
    findSolution: 'मेरा समाधान खोजें', bookInspection: 'साइट विज़िट बुक करें',
    search: 'उत्पाद, समाधान खोजें…', menu: 'मेनू',
  },
};

const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };

export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(() => read('ssv-theme', 'light'));
  const [lang, setLang] = useState(() => read('ssv-lang', 'en'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('ssv-theme', theme); } catch { /* private mode */ }
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en-IN';
    try { localStorage.setItem('ssv-lang', lang); } catch { /* private mode */ }
  }, [lang]);

  const t = useCallback((key) => DICT[lang][key] ?? DICT.en[key] ?? key, [lang]);
  return (
    <PrefsContext.Provider value={{ theme, setTheme, lang, setLang, t }}>{children}</PrefsContext.Provider>
  );
}

export const usePrefs = () => useContext(PrefsContext);
