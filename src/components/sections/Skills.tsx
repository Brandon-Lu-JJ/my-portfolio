import type { CSSProperties } from 'react';
import type { SkillCategory } from '../../types';
import { Section } from '../layout/Section';
import styles from './Skills.module.css';

interface SkillsProps {
  categories: SkillCategory[];
}

/** Skills grouped into colourful "genre" tiles. */
export function Skills({ categories }: SkillsProps) {
  return (
    <Section id="skills" title="Technical Skills" subtitle="Browse by category">
      <ul className={styles.grid}>
        {categories.map(({ id, name, color, icon: Icon, skills }) => (
          <li
            key={id}
            className={styles.tile}
            style={{ '--tile-color': color } as CSSProperties}
          >
            <h3 className={styles.name}>{name}</h3>
            <ul className={styles.skills} aria-label={`${name} skills`}>
              {skills.map((skill) => (
                <li key={skill} className={styles.skill}>
                  {skill}
                </li>
              ))}
            </ul>
            <span className={styles.badge} aria-hidden>
              <Icon />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
