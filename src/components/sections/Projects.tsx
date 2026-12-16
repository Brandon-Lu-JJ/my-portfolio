import { useMemo, useState } from 'react';
import type { Project } from '../../types';
import { Section } from '../layout/Section';
import { ProjectCard } from '../projects/ProjectCard';
import { ProjectDialog } from '../projects/ProjectDialog';
import { GameShowcase } from '../game/GameShowcase';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import styles from './Projects.module.css';

const ALL = 'All';

interface ProjectsProps {
  projects: Project[];
  githubUrl?: string;
}

export function Projects({ projects, githubUrl }: ProjectsProps) {
  const [category, setCategory] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const categories = useMemo(
    () => [ALL, ...new Set(projects.map((project) => project.category))],
    [projects],
  );

  const visible = projects.filter(
    (project) =>
      (showAll || project.featured) && (category === ALL || project.category === category),
  );
  const hasHidden = projects.some((project) => !project.featured);

  if (projects.length === 0) {
    return (
      <Section id="projects" title="Featured Projects">
        <GameShowcase githubUrl={githubUrl} />
      </Section>
    );
  }

  return (
    <Section
      id="projects"
      title={showAll ? 'All Projects' : 'Featured Projects'}
      action={
        hasHidden && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
            aria-controls="project-grid"
          >
            {showAll ? 'Show featured' : 'Show all'}
          </Button>
        )
      }
    >
      <GameShowcase githubUrl={githubUrl} />

      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {categories.map((name) => (
          <Chip
            key={name}
            label={name}
            selected={category === name}
            onSelect={() => setCategory(name)}
          />
        ))}
      </div>

      <p className="visually-hidden" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>

      {visible.length > 0 ? (
        <ul id="project-grid" className={styles.grid}>
          {visible.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} onOpen={setSelected} />
            </li>
          ))}
        </ul>
      ) : (
        <div id="project-grid" className={styles.empty}>
          <p>No featured projects in this category yet.</p>
          <Button variant="outline" size="sm" onClick={() => setShowAll(true)}>
            Show all projects
          </Button>
        </div>
      )}

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
