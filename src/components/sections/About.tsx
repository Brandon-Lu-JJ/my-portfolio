import type { Profile } from '../../types';
import { Section } from '../layout/Section';
import styles from './About.module.css';

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <Section id="about" title="About Me">
      <div className={styles.layout}>
        <article className={styles.card}>
          <div className={styles.cover}>
            <img src={profile.avatar} alt="" className={styles.coverImage} loading="lazy" />
          </div>
          <div className={styles.cardBody}>
            <p className={styles.highlight}>
              <strong>{profile.stats[0].value}</strong> {profile.stats[0].label.toLowerCase()}
            </p>
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        <div className={styles.aside}>
          <dl className={styles.stats}>
            {profile.stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.currently}>
            <h3 className={styles.currentlyHeading}>Currently</h3>
            <ul className={styles.currentlyList}>
              {profile.currently.map((item) => (
                <li key={item.label} className={styles.currentlyItem}>
                  <span className={styles.currentlyLabel}>{item.label}</span>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
