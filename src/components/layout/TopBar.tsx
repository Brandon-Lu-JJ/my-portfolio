import type { CSSProperties } from 'react';
import { Button } from '../ui/Button';
import { PlayButton } from '../ui/PlayButton';
import { SoundToggle } from '../ui/SoundToggle';
import styles from './TopBar.module.css';

interface TopBarProps {
  name: string;
  avatar: string;
  color: string;
  /** True once the hero has scrolled out of view. */
  condensed: boolean;
}

export function TopBar({ name, avatar, color, condensed }: TopBarProps) {
  return (
    <header
      className={`${styles.topbar} ${condensed ? styles.condensed : ''}`}
      style={{ '--topbar-color': color } as CSSProperties}
    >
      <div className={styles.start}>
        <img src={avatar} alt="" className={styles.avatar} width={32} height={32} />
        <div className={styles.compactTitle}>
          <PlayButton
            href="#projects"
            label="Jump to projects"
            size="sm"
            className={styles.compactPlay}
          />
          <span className={styles.name}>{name}</span>
        </div>
      </div>
      <div className={styles.end}>
        <SoundToggle />
        <Button href="#contact" size="sm">
          Hire me
        </Button>
      </div>
    </header>
  );
}
