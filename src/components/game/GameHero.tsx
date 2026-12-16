import type { ReactNode } from 'react';
import { Download, Film, Info } from 'lucide-react';
import { PlayButton } from '../ui/PlayButton';
import { Button } from '../ui/Button';
import type { Game } from '../../data/game';
import { GAME_MEDIA } from '../../data/game';
import styles from './GameHero.module.css';

interface GameHeroProps {
  game: Game;
  authorName: string;
  authorAvatar: string;
  onPlay: () => void;
}

interface Shortcut {
  id: string;
  label: string;
  hint: string;
  icon: ReactNode;
  href?: string;
  onClick?: () => void;
}

/** Album-page style header: cover art, title, credits and quick actions. */
export function GameHero({ game, authorName, authorAvatar, onPlay }: GameHeroProps) {
  const shortcuts: Shortcut[] = [
    { id: 'watch', label: 'Watch', hint: `${game.videoDuration} video`, icon: <Film />, onClick: onPlay },
    { id: 'about', label: 'About', hint: 'Story & features', icon: <Info />, href: '#game-about' },
    { id: 'get', label: 'Download', hint: 'Android APK', icon: <Download />, href: '#game-download' },
  ];

  return (
    <div className={styles.wrap}>
      <header className={styles.hero}>
        <div className={styles.cover}>
          <img
            src={GAME_MEDIA.cover}
            alt={`${game.title} cover art`}
            width={640}
            height={640}
            decoding="async"
            fetchPriority="low"
          />
        </div>

        <div className={styles.text}>
          <p className={styles.kind}>{game.kind}</p>
          <h3 className={styles.title}>{game.title}</h3>
          <p className={styles.tagline}>{game.tagline}</p>

          <p className={styles.credits}>
            <img src={authorAvatar} alt="" className={styles.avatar} loading="lazy" />
            <strong>{authorName}</strong>
            <span aria-hidden className={styles.dot}>•</span>
            <span>{game.year}</span>
            <span aria-hidden className={styles.dot}>•</span>
            <span>Android</span>
            <span aria-hidden className={styles.dot}>•</span>
            <span>{game.videoDuration} gameplay</span>
          </p>

          <div className={styles.actions}>
            <PlayButton size="lg" label={`Scroll to the video and watch ${game.title}`} onClick={onPlay} />
            <Button href="#game-download" variant="outline" icon={<Download />}>
              Download APK
            </Button>
          </div>
        </div>
      </header>

      <ul className={styles.shortcuts}>
        {shortcuts.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <a href={item.href} className={styles.shortcut}>
                <ShortcutBody item={item} />
              </a>
            ) : (
              <button type="button" className={styles.shortcut} onClick={item.onClick}>
                <ShortcutBody item={item} />
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ShortcutBody({ item }: { item: Shortcut }) {
  return (
    <>
      <span className={styles.shortcutIcon} aria-hidden>
        {item.icon}
      </span>
      <span className={styles.shortcutText}>
        <span className={styles.shortcutLabel}>{item.label}</span>
        <span className={styles.shortcutHint}>{item.hint}</span>
      </span>
    </>
  );
}
