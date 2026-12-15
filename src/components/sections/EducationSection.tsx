import { GraduationCap } from 'lucide-react';
import type { Education } from '../../types';
import { Section } from '../layout/Section';
import { Artwork } from '../ui/Artwork';
import styles from './EducationSection.module.css';

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <Section id="education" title="Education">
      <ul className={styles.grid}>
        {education.map((item) => (
          <li key={item.id} className={styles.card}>
            <Artwork palette={item.palette} icon={<GraduationCap />} className={styles.art} />
            <div className={styles.text}>
              <p className={styles.period}>{item.period}</p>
              <h3 className={styles.qualification}>{item.qualification}</h3>
              <p className={styles.institution}>{item.institution}</p>
              <ul className={styles.details}>
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
