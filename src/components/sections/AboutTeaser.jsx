import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import { BUSINESS } from '../../lib/constants.js';

export default function AboutTeaser() {
  return (
    <Section className="bg-card">
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
          Diagnosed properly, fixed once
        </h2>
        <p className="text-secondary text-lg leading-relaxed mb-6">
          {BUSINESS.name} is an authorized Fosroc distributor and applicator serving{' '}
          {BUSINESS.serviceAreasText}. We treat waterproofing as an engineering problem, not a paint job.
        </p>
        <Link to="/about" className="text-accent font-semibold inline-flex items-center gap-2 group">
          More about us
          <span aria-hidden="true" className="transition-transform duration-200 ease-smooth group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    </Section>
  );
}
