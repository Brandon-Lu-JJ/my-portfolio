import type { ReactNode } from 'react';
import type { Palette } from '../../types';
import { getGreeting } from '../../utils/greeting';
import { Artwork } from '../ui/Artwork';
import { PlayButton } from '../ui/PlayButton';
import { MaskedText } from '../ui/MaskedText';
import styles from './QuickLinks.module.css';

export interface QuickLink {
  id: string;
  title: string;
  palette: Palette;
  icon?: ReactNode;
  image?: string;
}

interface QuickLinksProps {
  links: QuickLink[];
}

/** "Recently played"-style shortcut tiles that jump to sections of the page. */
export function QuickLinks({ links }: QuickLinksProps) {
  return (
    <section className={styles.quickLinks} aria-labelledby="quick-links-heading">
      <h2 id="quick-links-heading" className={styles.heading}>
        <MaskedText text={getGreeting()} delay={900} stagger={30} />
      </h2>
      <ul className={styles.grid}>
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} className={styles.tile}>
              <Artwork
                palette={link.palette}
                icon={link.icon}
                image={link.image}
                className={styles.thumb}
              />
              <span className={styles.title}>{link.title}</span>
              <PlayButton decorative size="sm" className={styles.play} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
