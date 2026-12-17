import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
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
  const { ref, state } = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      className={styles.section}
      data-reveal={state}
      aria-labelledby={headingId}
    >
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
