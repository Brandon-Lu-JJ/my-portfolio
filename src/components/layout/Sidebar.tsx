import { Library } from 'lucide-react';
import type { ReactNode } from 'react';
import { primaryNav } from '../../data/navigation';
import type { Palette } from '../../types';
import { Artwork } from '../ui/Artwork';
import styles from './Sidebar.module.css';

export interface LibraryItem {
  id: string;
  title: string;
  meta: string;
  palette: Palette;
  icon: ReactNode;
}

interface SidebarProps {
  name: string;
  initials: string;
  activeSection: string;
  libraryItems: LibraryItem[];
}

export function Sidebar({ name, initials, activeSection, libraryItems }: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <nav className={styles.panel} aria-label="Primary">
        <a href="#home" className={styles.brand}>
          <span className={styles.logo} aria-hidden>
            {initials}
          </span>
          <span className={styles.label}>{name}</span>
        </a>
        <ul className={styles.navList}>
          {primaryNav.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  title={label}
                >
                  <Icon className={styles.navIcon} strokeWidth={isActive ? 2.5 : 2} aria-hidden />
                  <span className={styles.label}>{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <section className={`${styles.panel} ${styles.library}`} aria-labelledby="library-heading">
        <h2 id="library-heading" className={styles.libraryHeading}>
          <Library className={styles.navIcon} aria-hidden />
          <span className={styles.label}>Your Library</span>
        </h2>
        <ul className={styles.libraryList}>
          {libraryItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`${styles.libraryLink} ${isActive ? styles.libraryActive : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  title={item.title}
                >
                  <Artwork palette={item.palette} icon={item.icon} className={styles.thumb} />
                  <span className={`${styles.libraryText} ${styles.label}`}>
                    <span className={styles.libraryTitle}>{item.title}</span>
                    <span className={styles.libraryMeta}>{item.meta}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </aside>
  );
}
