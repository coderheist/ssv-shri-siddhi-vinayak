import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import Button from '../components/ui/Button.jsx';
import { Card } from '../components/ui/Card.jsx';
import { BUSINESS, telLink, waLink } from '../lib/constants.js';

export default function Contact() {
  return (
    <>
      <SEO title="Contact Us" description={`Get in touch with ${BUSINESS.name} in Mathura.`} path="/contact" />
      <PageHeader eyebrow="Contact" title="Let’s talk about your project" />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-secondary mb-6">Reach us directly</h2>
            <ul className="space-y-3 text-secondary text-lg">
              <li><a href={telLink()} className="hover:text-primary">{BUSINESS.phoneDisplay}</a></li>
              <li><a href={`mailto:${BUSINESS.email}`} className="hover:text-primary">{BUSINESS.email}</a></li>
              <li>{BUSINESS.address}</li>
              <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Chat on WhatsApp</a></li>
            </ul>
          </div>
          <Card className="border-t-2 border-t-accent">
            <h2 className="text-xl font-semibold text-primary mb-2">Send your query on WhatsApp</h2>
            <p className="text-secondary mb-6">
              Tell us what you need and we&rsquo;ll reply on WhatsApp at {BUSINESS.phoneDisplay}.
            </p>
            <Button
              href={waLink(`Hi ${BUSINESS.name}, I have a query about `)}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
            >
              Chat on WhatsApp
            </Button>
          </Card>
        </div>
        <iframe
          title={`${BUSINESS.name} service area map, Mathura`}
          src="https://www.google.com/maps?q=Mathura%2C+Uttar+Pradesh&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-72 md:h-96 mt-12 border border-border rounded-sm"
        />
      </Section>
    </>
  );
}
