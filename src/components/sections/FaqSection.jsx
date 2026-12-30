import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { FAQS, faqSchema } from '../../data/seo.js';
import Section from '../ui/Section.jsx';
import { SplitText } from '../ui/Reveal.jsx';

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  const schema = faqSchema(FAQS);

  return (
    <Section className="bg-card">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <SplitText as="h2" text="Questions we hear most" className="block font-display text-4xl md:text-5xl font-bold text-balance" />
        <div className="divide-y divide-border border-y border-border">
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="w-full flex items-center justify-between gap-6 py-5 text-left font-display font-bold text-lg md:text-xl"
                  >
                    {f.q}
                    <span aria-hidden="true" className={`shrink-0 w-8 h-8 rounded-full border border-border grid place-items-center transition-transform duration-300 ${on ? 'rotate-45 bg-accent text-ink border-accent' : ''}`}>+</span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" className={`grid transition-all duration-300 ease-smooth ${on ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-secondary leading-relaxed max-w-xl">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
