import { Trophy } from 'lucide-react';
import type { Achievement } from '../../types';
import { Section } from '../layout/Section';
import { Artwork } from '../ui/Artwork';
import styles from './Achievements.module.css';

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  return (
    <Section id="achievements" title="Achievements">
      <ul className={styles.grid}>
        {achievements.map((item) => (
          <li key={item.id} className={styles.card}>
            <Artwork palette={item.palette} icon={<Trophy />} shape="circle" className={styles.art} />
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.meta}>
              {item.issuer} · {item.year}
            </p>
            <p className={styles.description}>{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
