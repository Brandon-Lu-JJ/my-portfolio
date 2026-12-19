import { ExternalLink } from 'lucide-react';
import type { WebsiteProject } from '../../data/roadToDoomsday';
import { profile } from '../../data/portfolio';
import { Button } from '../ui/Button';
import styles from './WebsiteShowcase.module.css';

interface WebsiteShowcaseProps {
  site: WebsiteProject;
}

/** Album-page style slide for a website: cover, title, blurb and a link that opens the site. */
export function WebsiteShowcase({ site }: WebsiteShowcaseProps) {
  return (
    <div className={styles.showcase}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.cover}>
            <img
              src={site.media.cover}
              alt={`${site.title} key art`}
              width={800}
              height={800}
              decoding="async"
              fetchPriority="low"
            />
          </div>

          <div className={styles.text}>
            <p className={styles.kind}>{site.kind}</p>
            <h3 className={styles.title}>{site.title}</h3>
            <p className={styles.tagline}>{site.tagline}</p>
            <p className={styles.description}>{site.description}</p>

            <p className={styles.credits}>
              <img src={profile.avatar} alt="" className={styles.avatar} loading="lazy" />
              <span>{site.credit}</span>
            </p>

            <div className={styles.actions}>
              <Button
                variant="primary"
                icon={<ExternalLink />}
                href={site.url}
                external
              >
                Visit site
              </Button>
            </div>
          </div>
        </header>
      </div>

      <a
        className={styles.preview}
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit site: ${site.title} (opens in a new tab)`}
      >
        <img src={site.media.preview} alt="" width={1440} height={810} loading="lazy" decoding="async" />
      </a>

      <div className={styles.about}>
        <ul className={styles.sections}>
          {site.sections.map((section) => (
            <li key={section.title} className={styles.section}>
              <p className={styles.sectionMeta}>{section.meta}</p>
              <h4 className={styles.sectionTitle}>{section.title}</h4>
              <p className={styles.sectionText}>{section.description}</p>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{site.note}</p>
      </div>
    </div>
  );
}
