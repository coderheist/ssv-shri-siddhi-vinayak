import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SEO from '../../components/layout/SEO.jsx';
import { SITE_URL } from '../../lib/constants.js';
import Section from '../../components/ui/Section.jsx';
import { Eyebrow } from '../../components/ui/Card.jsx';
import NumberedItem from '../../components/ui/NumberedItem.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { BUSINESS } from '../../lib/constants.js';
import { getSolutionBySlug } from '../../data/solutions.js';
import { useFindMySolution } from '../../context/FindMySolutionContext.jsx';

export default function SolutionDetail() {
  const { slug } = useParams();
  const solution = getSolutionBySlug(slug);
  const { open } = useFindMySolution();

  if (!solution || !solution.isPhase1) return <Navigate to="/solutions" replace />;

  return (
    <>
      <SEO title={`${solution.name} in Mathura`} description={`${solution.intro} Serving ${BUSINESS.serviceAreasText}.`} path={`/solutions/${slug}`} />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: solution.name,
            description: solution.intro,
            serviceType: solution.subTypes.join(', '),
            areaServed: BUSINESS.serviceAreas.map((name) => ({ '@type': 'City', name })),
            provider: { '@id': SITE_URL + '/#business' },
            url: SITE_URL + '/solutions/' + slug,
          })}
        </script>
      </Helmet>
      <Section className="pt-32">
        <Eyebrow>Solutions / {solution.name}</Eyebrow>
        <h1 className="text-4xl font-extrabold text-primary mb-4 max-w-2xl">{solution.tagline}</h1>
        <p className="text-secondary text-lg max-w-2xl mb-6">{solution.intro}</p>
        <div className="flex flex-wrap gap-2 mb-12">
          {solution.subTypes.map((type) => (
            <Badge key={type}>{type}</Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {solution.approach.map((step) => (
            <NumberedItem key={step.step} index={step.step} title={step.title} description={step.description} />
          ))}
        </div>

        <Button variant="accent" onClick={() => open()}>Find My Solution</Button>
      </Section>
    </>
  );
}
