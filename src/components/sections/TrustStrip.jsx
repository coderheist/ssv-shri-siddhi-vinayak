import Section from '../ui/Section.jsx';
import CountUp from '../ui/CountUp.jsx';
import { BUSINESS } from '../../lib/constants.js';
import { projects } from '../../data/projects.js';

const STATS = [
  { end: BUSINESS.yearsExperience, suffix: '+', label: 'Years in Construction Chemicals' },
  { end: projects.length, suffix: '+', label: 'Projects Delivered' },
  { end: BUSINESS.serviceAreas.length, suffix: '', label: `Service Areas: ${BUSINESS.serviceAreas.join(', ')}` },
];

export default function TrustStrip() {
  return (
    <Section className="border-b border-border">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <div className="text-4xl md:text-5xl font-extrabold text-primary mb-2">
              <CountUp end={stat.end} suffix={stat.suffix} />
            </div>
            <p className="text-sm text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
