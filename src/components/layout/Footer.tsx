import { primaryNav } from '../../data/navigation';
import type { SocialLink } from '../../types';
import { SocialIcon } from '../icons/SocialIcon';
import styles from './Footer.module.css';

interface FooterProps {
  name: string;
  email: string;
  socials: SocialLink[];
}

export function Footer({ name, email, socials }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <nav aria-labelledby="footer-nav-heading">
          <h2 id="footer-nav-heading" className={styles.heading}>
            Navigate
          </h2>
          <ul className={styles.list}>
            {primaryNav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Elsewhere</h2>
          <ul className={styles.list}>
            {socials.map((social) => (
              <li key={social.platform}>
                <a href={social.url} className={styles.link} target="_blank" rel="noopener noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.contact}>
          <h2 className={styles.heading}>Say hello</h2>
          <a href={`mailto:${email}`} className={styles.link}>
            {email}
          </a>
        </div>

        <ul className={styles.socials} aria-label="Social profiles">
          {socials.map((social) => (
            <li key={social.platform}>
              <a
                href={social.url}
                className={styles.socialButton}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <SocialIcon platform={social.platform} size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.bottom}>
        <p>
          © {year} {name}. All rights reserved.
        </p>
        <p>Design inspired by music streaming apps. Not affiliated with Spotify.</p>
      </div>
    </footer>
  );
}
