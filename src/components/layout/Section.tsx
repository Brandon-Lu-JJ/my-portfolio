import type { ReactNode } from 'react';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  /** Optional control rendered beside the heading, e.g. "Show all". */
  action?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, subtitle, action, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className={styles.section} aria-labelledby={headingId}>
      <header className={styles.header}>
        <div>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
