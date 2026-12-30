import { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import { FindMySolutionProvider } from './context/FindMySolutionContext.jsx';
import Home from './pages/Home.jsx';

// Everything except Home is code-split: Home is the near-guaranteed first
// paint, the rest only cost a network round trip once actually navigated to.
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const BookSiteInspection = lazy(() => import('./pages/BookSiteInspection.jsx'));
const GetQuote = lazy(() => import('./pages/GetQuote.jsx'));
const SolutionsHub = lazy(() => import('./pages/solutions/SolutionsHub.jsx'));
const SolutionDetail = lazy(() => import('./pages/solutions/SolutionDetail.jsx'));
const ProductsHub = lazy(() => import('./pages/products/ProductsHub.jsx'));
const ProjectsGallery = lazy(() => import('./pages/projects/ProjectsGallery.jsx'));
const ProjectCaseStudy = lazy(() => import('./pages/projects/ProjectCaseStudy.jsx'));
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

// A single, functional fade tied to navigation — not a decorative
// scroll-reveal repeated across the page. Routes render at `displayLocation`
// so the outgoing page finishes fading before the new one swaps in.
function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) return;
    window.scrollTo(0, 0);
    setIsVisible(false);
    const timeout = setTimeout(() => {
      setDisplayLocation(location);
      setIsVisible(true);
    }, 120);
    return () => clearTimeout(timeout);
  }, [location, displayLocation]);

  return (
    <div className={`transition-opacity duration-150 ease-smooth ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <Suspense fallback={null}>
        <Routes location={displayLocation}>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<SolutionsHub />} />
          <Route path="/solutions/:slug" element={<SolutionDetail />} />
          <Route path="/products" element={<ProductsHub />} />
          <Route path="/projects" element={<ProjectsGallery />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-site-inspection" element={<BookSiteInspection />} />
          <Route path="/get-quote" element={<GetQuote />} />
          <Route path="/services/:slug" element={<LandingPage />} />
          <Route path="/locations/:slug" element={<LandingPage />} />
          <Route path="/brands" element={<LandingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <FindMySolutionProvider>
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </FindMySolutionProvider>
  );
}
