import { ExternalLink } from 'lucide-react';
import type { Project } from '../../types';
import { SocialIcon } from '../icons/SocialIcon';
import { Artwork } from '../ui/Artwork';
import { PlayButton } from '../ui/PlayButton';
import { TagList } from '../ui/TagList';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.artWrap}>
        <Artwork
          palette={project.palette}
          image={project.image}
          label={project.image ? undefined : project.coverLabel}
        />
        <PlayButton decorative className={styles.play} />
      </div>

      <h3 className={styles.title}>
        {/* Stretched over the whole card so the card itself is clickable. */}
        <button
          type="button"
          className={styles.open}
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
        >
          {project.title}
        </button>
      </h3>
      <p className={styles.meta}>
        {project.year} · {project.category}
      </p>
      <p className={styles.summary}>{project.summary}</p>

      <div className={styles.footer}>
        <TagList tags={project.tech} label={`Technologies used in ${project.title}`} max={3} />
        <div className={styles.links}>
          {project.github && (
            <a
              href={project.github}
              className={styles.iconLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              title="Source code"
            >
              <SocialIcon platform="github" size={18} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              className={styles.iconLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              title="Live demo"
            >
              <ExternalLink size={18} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
