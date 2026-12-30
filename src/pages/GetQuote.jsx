import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import NumberedItem from '../components/ui/NumberedItem.jsx';
import QuoteRequestForm from '../components/forms/QuoteRequestForm.jsx';

const STEPS = [
  { title: 'You share the details', description: 'Product or solution, quantity estimate, and your site location.' },
  { title: 'We review your site', description: 'We match the right system to your substrate and exposure — no fixed price list, no guesswork.' },
  { title: 'You get a quote', description: 'A quote tailored to your actual site, by phone or WhatsApp.' },
];

export default function GetQuote() {
  return (
    <>
      <SEO
        title="Get a Quote"
        description="Request a quote for waterproofing, concrete repair, or expansion joint repair in Mathura."
        path="/get-quote"
      />
      <PageHeader
        eyebrow="Get a quote"
        title="Tell us about your project"
        description="Share a few details and we'll get back to you with a quote tailored to your site."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <QuoteRequestForm />
          <div className="space-y-10">
            {STEPS.map((step, i) => (
              <NumberedItem key={step.title} index={i + 1} title={step.title} description={step.description} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
