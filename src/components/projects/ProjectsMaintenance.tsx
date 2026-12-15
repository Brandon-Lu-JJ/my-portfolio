import { Construction } from 'lucide-react';
import { SocialIcon } from '../icons/SocialIcon';
import { Button } from '../ui/Button';
import styles from './ProjectsMaintenance.module.css';

const GHOST_CARDS = 4;

interface ProjectsMaintenanceProps {
  githubUrl?: string;
}

/** Shown in place of the project grid while there are no projects to display. */
export function ProjectsMaintenance({ githubUrl }: ProjectsMaintenanceProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.stripe} aria-hidden />

      <div className={styles.stage}>
        <ul className={styles.ghosts} aria-hidden>
          {Array.from({ length: GHOST_CARDS }, (_, index) => (
            <li key={index} className={styles.ghost}>
              <span className={styles.ghostArt} />
              <span className={styles.ghostLine} />
              <span className={`${styles.ghostLine} ${styles.short}`} />
            </li>
          ))}
        </ul>

        <div className={styles.message}>
          <p className={styles.badge}>
            <Construction size={16} aria-hidden />
            Under maintenance
          </p>
          <h3 className={styles.title}>Projects are on the way</h3>
          <p className={styles.text}>
            I’m currently working on my first projects. Check back soon, or follow along on GitHub
            to see what I’m building.
          </p>
          <div className={styles.actions}>
            {githubUrl && (
              <Button
                href={githubUrl}
                external
                variant="accent"
                icon={<SocialIcon platform="github" size={18} />}
              >
                Follow on GitHub
              </Button>
            )}
            <Button href="#contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
