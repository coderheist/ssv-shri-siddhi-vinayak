import { Link } from 'react-router-dom';
import SEO from '../../components/layout/SEO.jsx';
import Section from '../../components/ui/Section.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import { Card } from '../../components/ui/Card.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { solutions } from '../../data/solutions.js';

export default function SolutionsHub() {
  return (
    <>
      <SEO
        title="Solutions"
        description="Waterproofing, concrete repair, grouting, and sealant solutions in Mathura."
        path="/solutions"
      />
      <PageHeader
        eyebrow="Solutions"
        title="Every solution starts with the right diagnosis"
        description="Consult, supply, apply — the same three-step system behind every category below, matched to your structure's actual failure point."
      />
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {solutions.map((solution) =>
            solution.isPhase1 ? (
              <Link key={solution.slug} to={`/solutions/${solution.slug}`}>
                <Card hoverLift className="h-full border-t-2 border-t-accent">
                  <h2 className="text-xl font-semibold text-primary mb-2">{solution.name}</h2>
                  <p className="text-secondary mb-4">{solution.tagline}</p>
                  <div className="flex flex-wrap gap-2">
                    {solution.subTypes.map((type) => (
                      <Badge key={type}>{type}</Badge>
                    ))}
                  </div>
                </Card>
              </Link>
            ) : (
              <Card key={solution.slug} className="h-full opacity-50">
                <h2 className="text-xl font-semibold text-primary mb-2">{solution.name}</h2>
                <p className="text-secondary">{solution.tagline}</p>
              </Card>
            )
          )}
        </div>
      </Section>
    </>
  );
}
