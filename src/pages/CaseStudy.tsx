import { lazy, Suspense } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { ProjectDiagram } from '../components/ui/ProjectDiagram';
import { ExternalLink } from '../components/ui/ExternalLink';
const Markdown = lazy(() => import('../components/ui/Markdown'));
export default function CaseStudy({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project)
    return (
      <section className="shell not-found">
        <p className="eyebrow">404 / Project not found</p>
        <h1>That page isn’t here.</h1>
        <a className="button primary" href={`${import.meta.env.BASE_URL}#projects`}>
          Explore the projects <ArrowUpRight size={18} />
        </a>
      </section>
    );
  return (
    <article className="shell case-study">
      <a className="back-link" href={`${import.meta.env.BASE_URL}#projects`}>
        <ArrowLeft size={16} /> All projects
      </a>
      <div className="case-header">
        <p className="eyebrow">
          {project.category} / {project.status}
        </p>
        <h1>{project.name}</h1>
        <p className="lead">{project.description}</p>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="case-links">
          {project.repository && (
            <ExternalLink className="button secondary" href={project.repository}>
              View repository <ArrowUpRight size={17} />
            </ExternalLink>
          )}
          {project.demo && (
            <ExternalLink className="button primary" href={project.demo}>
              Open demo <ArrowUpRight size={17} />
            </ExternalLink>
          )}
        </div>
      </div>
      <div className="case-diagram">
        <ProjectDiagram type={project.diagram} />
        <p className="mono">Conceptual illustration · {project.category}</p>
      </div>
      <Suspense fallback={<p role="status">Loading project notes…</p>}>
        <Markdown slug={slug} />
      </Suspense>
      <a className="back-link" href={`${import.meta.env.BASE_URL}#projects`}>
        <ArrowLeft size={16} /> Back to all projects
      </a>
    </article>
  );
}
