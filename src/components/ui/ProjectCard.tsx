import { ArrowUpRight, Github } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../../types/content';
import { ProjectDiagram } from './ProjectDiagram';
import { ExternalLink } from './ExternalLink';
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className="project-card">
      <a
        className="project-visual"
        tabIndex={-1}
        aria-hidden="true"
        href={`${import.meta.env.BASE_URL}projects/${project.slug}/`}
      >
        {project.image && !imageFailed ? (
          <img
            src={`${import.meta.env.BASE_URL}${project.image.src}`}
            alt={project.image.alt}
            width="500"
            height="220"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <ProjectDiagram type={project.diagram} />
        )}
        <span className="project-index">0{index + 1}</span>
      </a>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3>
          <a href={`${import.meta.env.BASE_URL}projects/${project.slug}/`}>
            {project.name}
            <ArrowUpRight size={21} />
          </a>
        </h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <p className="project-challenge">
          <strong>Engineering focus</strong>
          {project.challenge}
        </p>
        <p className="project-outcome">{project.outcome}</p>
        <div className="project-links">
          <a href={`${import.meta.env.BASE_URL}projects/${project.slug}/`}>
            Read case study <ArrowUpRight size={15} />
          </a>
          <div>
            {project.repository && (
              <ExternalLink href={project.repository} aria-label={`${project.name} repository`}>
                <Github size={17} />
              </ExternalLink>
            )}
            {project.demo && (
              <ExternalLink href={project.demo}>
                Demo <ArrowUpRight size={14} />
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
