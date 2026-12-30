import { useParams, Navigate } from 'react-router-dom';
import SEO from '../../components/layout/SEO.jsx';
import Section from '../../components/ui/Section.jsx';
import { Eyebrow } from '../../components/ui/Card.jsx';
import Placeholder from '../../components/ui/Placeholder.jsx';
import { getProjectBySlug } from '../../data/projects.js';

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <Navigate to="/projects" replace />;

  return (
    <>
      <SEO title={project.title} description={project.summary || project.title} path={`/projects/${slug}`} noindex={!project.summary} />
      <Section className="pt-32">
        <Eyebrow>Projects / {project.title}</Eyebrow>
        <h1 className="text-4xl font-extrabold text-primary mb-6">{project.title}</h1>
        <Placeholder aspect="aspect-[16/9]" className="mb-8" />
        {project.summary && <p className="text-secondary text-lg max-w-2xl">{project.summary}</p>}
      </Section>
    </>
  );
}
