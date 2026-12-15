import { primaryNav } from '../../data/navigation';
import styles from './MobileNav.module.css';

interface MobileNavProps {
  activeSection: string;
}

export function MobileNav({ activeSection }: MobileNavProps) {
  return (
    <nav className={styles.nav} aria-label="Mobile">
      <ul className={styles.list}>
        {primaryNav.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <Icon className={styles.icon} strokeWidth={isActive ? 2.5 : 2} aria-hidden />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
