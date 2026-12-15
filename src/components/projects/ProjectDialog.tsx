import { ExternalLink, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import type { Project } from '../../types';
import { SocialIcon } from '../icons/SocialIcon';
import { Artwork } from '../ui/Artwork';
import { Button } from '../ui/Button';
import { TagList } from '../ui/TagList';
import styles from './ProjectDialog.module.css';

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {project && (
        <div
          className={styles.content}
          style={{ '--dialog-color': project.palette[0] } as CSSProperties}
        >
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden />
          </button>

          <header className={styles.header}>
            <Artwork
              palette={project.palette}
              image={project.image}
              alt={project.image ? `${project.title} screenshot` : undefined}
              label={project.image ? undefined : project.coverLabel}
              className={styles.art}
            />
            <div className={styles.headerText}>
              <p className={styles.eyebrow}>
                Project · {project.year} · {project.category}
              </p>
              <h2 id="project-dialog-title" className={styles.title}>
                {project.title}
              </h2>
              <p className={styles.role}>{project.role}</p>
            </div>
          </header>

          <div className={styles.body}>
            <p className={styles.description}>{project.description}</p>

            <h3 className={styles.subheading}>Built with</h3>
            <TagList tags={project.tech} label={`Technologies used in ${project.title}`} />

            {(project.demo || project.github) && (
              <div className={styles.actions}>
                {project.demo && (
                  <Button
                    href={project.demo}
                    external
                    variant="accent"
                    icon={<ExternalLink aria-hidden />}
                  >
                    Live demo
                  </Button>
                )}
                {project.github && (
                  <Button
                    href={project.github}
                    external
                    variant="outline"
                    icon={<SocialIcon platform="github" size={18} />}
                  >
                    Source code
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
