import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import ExperienceSection from '../components/sections/ExperienceSection.jsx';
import ServiceAreaSection from '../components/sections/ServiceAreaSection.jsx';
import CTASection from '../components/sections/CTASection.jsx';
import { BUSINESS } from '../lib/constants.js';

const VALUES = [
  {
    title: 'Diagnosis before product',
    description: 'We inspect the actual cause first — a site visit, not a guess from a product catalog.',
  },
  {
    title: 'Genuine systems only',
    description: 'Every product we supply is genuine, never a lookalike. Fosroc products come through our authorized distributorship; other brands are supplied, not authorized.',
  },
  {
    title: 'Applied, not just sold',
    description: 'Our own trained crew installs what we supply, to the manufacturer’s specification.',
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${BUSINESS.name}, an authorized Fosroc distributor and applicator in Mathura.`}
        path="/about"
      />
      <PageHeader
        eyebrow="About"
        title={`${BUSINESS.yearsExperience}+ years fixing what others patch over`}
        description={`${BUSINESS.name} is an authorized Fosroc distributor and applicator, and we also supply Dr. Fixit, Sika, MYK Laticrete, Atul, Corsa, and Bondone. We serve ${BUSINESS.serviceAreasText}. We believe waterproofing and concrete repair should be diagnosed and solved properly, not covered up with a quick coat.`}
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map((value) => (
            <Card key={value.title} className="border-t-2 border-t-accent">
              <h2 className="text-lg font-semibold text-primary mb-2">{value.title}</h2>
              <p className="text-secondary leading-relaxed">{value.description}</p>
            </Card>
          ))}
        </div>
      </Section>
      <ExperienceSection />
      <ServiceAreaSection />
      <CTASection />
    </>
  );
}
