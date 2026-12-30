import { useState } from 'react';
import { projects, categories } from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';
export function Projects() {
  const [category, setCategory] = useState('All projects');
  const visible = projects.filter(
    (project) => category === 'All projects' || project.category === category,
  );
  return (
    <section id="projects" className="section shell">
      <SectionHeading number="02" label="Selected work" title="Ideas, put into practice.">
        A collection of implementations and experiments, from learned representations to the systems
        underneath.
      </SectionHeading>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((item) => (
          <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
            {item === 'All projects' && <span>{projects.length.toString().padStart(2, '0')}</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>
      <div className="project-grid">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />
        ))}
      </div>
    </section>
  );
}
