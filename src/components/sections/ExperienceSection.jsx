import Section from '../ui/Section.jsx';
import { BUSINESS } from '../../lib/constants.js';
import { PROJECT_TYPES } from '../../lib/constants.js';

export default function ExperienceSection() {
  return (
    <Section dark>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <h2 className="text-3xl md:text-4xl font-bold max-w-md">
          {BUSINESS.yearsExperience}+ years of construction chemicals, not general contracting
        </h2>
        <div>
          <p className="text-dark-text/70 max-w-md mb-6">
            We specialize in one thing: waterproofing and concrete protection systems, applied across every kind
            of structure we work on.
          </p>
          <div className="flex flex-wrap gap-3">
            {PROJECT_TYPES.map((type) => (
              <span key={type.value} className="px-4 py-2 border border-dark-text/20 rounded-full text-sm">
                {type.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
