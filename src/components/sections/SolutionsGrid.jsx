import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import Badge from '../ui/Badge.jsx';
import { Card } from '../ui/Card.jsx';
import { SplitText, Reveal } from '../ui/Reveal.jsx';
import { solutions } from '../../data/solutions.js';

// Bento layout: the first solution (waterproofing, the core service) spans two columns.
const SPAN = ['md:col-span-2 md:row-span-2', '', '', '', '', ''];

export default function SolutionsGrid() {
  return (
    <Section className="bg-card">
      <SplitText as="h2" text="Six ways we make structures last" className="block font-display text-4xl md:text-5xl font-bold max-w-2xl mb-12 text-balance" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-fr">
        {solutions.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.05} className={SPAN[i] || ''}>
            <Link to={`/solutions/${s.slug}`} className="block h-full group">
              <Card hoverLift className={`h-full flex flex-col ${i === 0 ? 'bg-ink text-dark-text border-ink md:p-10' : ''}`}>
                <span className={`font-mono text-xs mb-3 ${i === 0 ? 'text-water-light' : 'text-water'}`}>
                  {s.subTypes.length} services
                </span>
                <h3 className={`font-display font-bold ${i === 0 ? 'text-3xl md:text-5xl' : 'text-2xl'}`}>{s.name}</h3>
                <p className={`mt-2 ${i === 0 ? 'text-dark-text/75 text-lg max-w-md' : 'text-secondary'}`}>{s.tagline}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {s.subTypes.map((t) => (
                    <Badge key={t} className={i === 0 ? '!border-white/25 !text-dark-text/80' : ''}>{t}</Badge>
                  ))}
                </div>
                <span className={`mt-auto pt-6 font-bold inline-flex items-center gap-2 ${i === 0 ? 'text-accent' : 'text-accent'}`}>
                  How we fix it
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
                </span>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
