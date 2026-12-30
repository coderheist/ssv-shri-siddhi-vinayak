import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <Section className="pt-36 text-center">
      <SEO title="Page not found" description="This page does not exist." path="/404" noindex />
      <div aria-hidden="true" className="relative w-24 h-16 mx-auto mb-4">
        <span className="absolute inset-x-0 top-0 h-2 rounded bg-ink dark:bg-water" />
        {[15, 45, 75].map((l, i) => (
          <span key={l} className="absolute w-2.5 h-3.5 rounded-full bg-water-light animate-drip" style={{ left: `${l}%`, top: 8, animationDelay: `${i * 0.7}s` }} />
        ))}
      </div>
      <h1 className="font-display text-6xl md:text-8xl font-extrabold">404</h1>
      <p className="text-secondary mt-3 mb-8 text-lg">This page has a leak. We couldn&rsquo;t find what you were looking for.</p>
      <Button to="/">Back to Home</Button>
    </Section>
  );
}
