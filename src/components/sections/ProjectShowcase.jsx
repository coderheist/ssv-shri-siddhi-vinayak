import { Link } from 'react-router-dom';
import Section from '../ui/Section.jsx';
import { Card } from '../ui/Card.jsx';
import Placeholder from '../ui/Placeholder.jsx';
import Button from '../ui/Button.jsx';
import { getFeaturedProjects } from '../../data/projects.js';

export default function ProjectShowcase() {
  const projects = getFeaturedProjects();

  return (
    <Section className="bg-card">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-12 max-w-xl">Projects on the ground</h2>

      {projects.length === 0 ? (
        <Card className="text-center py-16">
          <p className="text-secondary mb-6">
            We&rsquo;re putting together our project portfolio &mdash; check back soon, or ask us directly for
            references from recent work.
          </p>
          <Button href="/contact" variant="secondary">Ask About Our Projects</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`}>
              <Card hoverLift>
                <Placeholder aspect="aspect-[16/10]" className="mb-4" />
                <h3 className="text-lg font-semibold text-primary">{project.title}</h3>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
