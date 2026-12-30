import Button from '../ui/Button.jsx';
import { SplitText, Reveal } from '../ui/Reveal.jsx';
import { waLink } from '../../lib/constants.js';
import { track } from '../../lib/analytics.js';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink text-dark-text">
      <div aria-hidden="true" className="hidden md:block absolute -left-20 -bottom-32 w-[28rem] h-[28rem] rounded-full bg-water/30 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-0 hatch opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black)]" />
      <div className="relative max-w-container mx-auto px-4 md:px-12 py-20 md:py-28 text-center">
        <SplitText as="h2" text="Ready to fix it, for good?" className="block font-display text-4xl md:text-6xl font-extrabold text-balance" />
        <Reveal delay={0.2}>
          <p className="text-dark-text/75 max-w-lg mx-auto mt-5 mb-10 text-lg">
            Book a site visit and get a straight answer on what&rsquo;s wrong and how to fix it.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/book-site-inspection" variant="accent">Book a Site Visit</Button>
            <Button
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              onClick={() => track('whatsapp_click', { where: 'cta_band' })}
            >
              Message us on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
