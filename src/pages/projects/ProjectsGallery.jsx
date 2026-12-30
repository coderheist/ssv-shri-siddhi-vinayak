import { Link } from 'react-router-dom';
import SEO from '../../components/layout/SEO.jsx';
import Section from '../../components/ui/Section.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';
import { Card } from '../../components/ui/Card.jsx';
import Placeholder from '../../components/ui/Placeholder.jsx';
import Button from '../../components/ui/Button.jsx';
import { projects } from '../../data/projects.js';

export default function ProjectsGallery() {
  const published = projects.filter((p) => p.isPublished);

  return (
    <>
      <SEO title="Projects" description="Waterproofing and construction chemical projects in Mathura." path="/projects" />
      <PageHeader eyebrow="Projects" title="Our work on the ground" />
      <Section>
        {published.length === 0 ? (
          <Card className="text-center py-16">
            <p className="text-secondary mb-6">
              We&rsquo;re putting together our project portfolio &mdash; check back soon, or ask us directly for
              references from recent work.
            </p>
            <Button to="/contact" variant="secondary">Ask About Our Projects</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {published.map((project) => (
              <Link key={project.slug} to={`/projects/${project.slug}`}>
                <Card hoverLift>
                  <Placeholder aspect="aspect-[4/3]" className="mb-4" />
                  <h2 className="text-lg font-semibold text-primary">{project.title}</h2>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
