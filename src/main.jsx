import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion, domAnimation } from 'motion/react';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { PrefsProvider } from './lib/prefs.jsx';
import './styles/tailwind.css';

// index.html carries static description/OG/Twitter tags for crawlers that don't run
// JS. Once JS runs, SEO.jsx (react-helmet-async) owns these per page, so drop the
// static copies to avoid duplicate tags where the homepage text would win.
document
  .querySelectorAll('meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"], script[data-static]')
  .forEach((el) => el.remove());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <PrefsProvider>
            <LazyMotion features={domAnimation} strict>
              <App />
            </LazyMotion>
          </PrefsProvider>
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
