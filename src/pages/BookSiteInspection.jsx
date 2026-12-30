import SEO from '../components/layout/SEO.jsx';
import Section from '../components/ui/Section.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';
import NumberedItem from '../components/ui/NumberedItem.jsx';
import SiteInspectionForm from '../components/forms/SiteInspectionForm.jsx';

const STEPS = [
  { title: 'You book a slot', description: 'Share your details and preferred time — no obligation.' },
  { title: 'We visit your site', description: 'A site visit to identify the real cause, not just the visible symptom.' },
  { title: 'You get a straight answer', description: 'What’s wrong, what it takes to fix it, and a quote if you want one.' },
];

export default function BookSiteInspection() {
  return (
    <>
      <SEO
        title="Book a Site Visit"
        description="Book a site visit for waterproofing, concrete repair, or expansion joint repair in Mathura."
        path="/book-site-inspection"
      />
      <PageHeader
        eyebrow="Site visit"
        title="Book your site visit"
        description="Fill in your details and we'll schedule a site visit to diagnose the problem and recommend the right fix."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <SiteInspectionForm />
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
