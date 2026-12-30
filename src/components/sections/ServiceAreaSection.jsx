import Section from '../ui/Section.jsx';
import { SplitText, Reveal } from '../ui/Reveal.jsx';
import { BUSINESS } from '../../lib/constants.js';

// Stylised (not survey-accurate) map: relative positions of the three cities.
const PINS = [
  { name: 'Mathura', x: 44, y: 52 },
  { name: 'Vrindavan', x: 60, y: 30 },
  { name: 'Govardhan', x: 30, y: 74 },
];

export default function ServiceAreaSection() {
  return (
    <Section dark>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <SplitText as="h2" text="Serving Mathura and surrounding areas" className="block font-display text-3xl md:text-5xl font-bold text-balance" />
          <Reveal delay={0.15}>
            <p className="text-dark-text/70 mt-4 max-w-md">Site visits and application crews across the Braj region.</p>
            <ul className="flex flex-wrap gap-3 mt-6">
              {BUSINESS.serviceAreas.map((area) => (
                <li key={area} className="px-5 py-2 border border-white/20 rounded-full text-sm font-semibold">{area}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-white/10 bg-[#0B1F33]">
          <div aria-hidden="true" className="absolute inset-0 hatch" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <path d="M44 52 L60 30 M44 52 L30 74" stroke="#38B6D8" strokeOpacity=".5" strokeWidth=".5" strokeDasharray="1.5 1.5" fill="none" />
          </svg>
          {PINS.map((p, i) => (
            <div key={p.name} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <span className="relative block w-4 h-4 mx-auto">
                <span className="absolute inset-0 rounded-full bg-accent animate-pulse-ring" style={{ animationDelay: `${i * 0.5}s` }} />
                <span className="relative block w-4 h-4 rounded-full bg-accent border-2 border-white" />
              </span>
              <span className="block mt-1 text-xs font-bold">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
