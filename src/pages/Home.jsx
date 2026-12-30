import { lazy, Suspense } from 'react';
import { BUSINESS } from '../lib/constants.js';
import SEO from '../components/layout/SEO.jsx';
import Hero from '../components/sections/Hero.jsx';
import TrustStrip from '../components/sections/TrustStrip.jsx';
import BrandMarquee from '../components/sections/BrandMarquee.jsx';
import ProblemGrid from '../components/sections/ProblemGrid.jsx';

// Everything below the first two screens loads as separate chunks after the hero
// paints, and `cv-auto` lets the browser skip layout/paint for far-away sections.
const ProcessScroll = lazy(() => import('../components/sections/ProcessScroll.jsx'));
const SolutionsGrid = lazy(() => import('../components/sections/SolutionsGrid.jsx'));
const TechnicalApproach = lazy(() => import('../components/sections/TechnicalApproach.jsx'));
const PhotoGallery = lazy(() => import('../components/sections/PhotoGallery.jsx'));
const ProductCarousel = lazy(() => import('../components/sections/ProductCarousel.jsx'));
const BrandSection = lazy(() => import('../components/sections/BrandSection.jsx'));
const ExperienceSection = lazy(() => import('../components/sections/ExperienceSection.jsx'));
const ProjectShowcase = lazy(() => import('../components/sections/ProjectShowcase.jsx'));
const Testimonials = lazy(() => import('../components/sections/Testimonials.jsx'));
const FaqSection = lazy(() => import('../components/sections/FaqSection.jsx'));
const ServiceAreaSection = lazy(() => import('../components/sections/ServiceAreaSection.jsx'));
const CTASection = lazy(() => import('../components/sections/CTASection.jsx'));

function Later({ children }) {
  return <div className="cv-auto">{children}</div>;
}

export default function Home() {
  return (
    <>
      <SEO
        title={`${BUSINESS.legalName} | Waterproofing in Mathura`}
        description="Waterproofing, concrete repair and expansion joint repair in Mathura, Vrindavan and Govardhan. Authorized Fosroc distributor: consult, supply, apply."
        path="/"
      />
      <Hero />
      <BrandMarquee />
      <TrustStrip />
      <ProblemGrid />
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <ProcessScroll />
        <Later><SolutionsGrid /></Later>
        <Later><TechnicalApproach /></Later>
        <Later><PhotoGallery /></Later>
        <Later><ProductCarousel /></Later>
        <Later><BrandSection /></Later>
        <Later><ExperienceSection /></Later>
        <Later><ProjectShowcase /></Later>
        <Later><Testimonials /></Later>
        <Later><FaqSection /></Later>
        <Later><ServiceAreaSection /></Later>
        <CTASection />
      </Suspense>
    </>
  );
}
