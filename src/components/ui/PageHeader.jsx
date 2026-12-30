import { SplitText, Reveal } from './Reveal.jsx';

// Shared header for inner pages. Layered stripes echo the substrate / membrane /
// coating motif used on the home hero.
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden bg-ink text-dark-text pt-32 pb-14 md:pt-44 md:pb-20">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/3 hidden md:block hatch [mask-image:linear-gradient(to_left,black,transparent)]" />
      <div aria-hidden="true" className="hidden md:block absolute -right-24 -top-24 w-96 h-96 rounded-full bg-water/25 blur-3xl" />
      <div className="relative max-w-container mx-auto px-4 md:px-12">
        {eyebrow && <span className="block font-mono text-xs text-water-light mb-4">{eyebrow}</span>}
        <SplitText as="h1" text={title} className="block font-display text-4xl md:text-6xl font-extrabold max-w-3xl leading-[1.05] text-balance" />
        {description && (
          <Reveal delay={0.2}>
            <p className="text-dark-text/75 text-lg max-w-xl mt-5 leading-relaxed">{description}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
