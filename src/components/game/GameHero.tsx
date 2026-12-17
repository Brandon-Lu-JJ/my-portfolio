import { Download, PanelRightOpen } from 'lucide-react';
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
  onViewProject: () => void;
  onDownload: () => void;
}

/** Album-page style header: cover art, title, credits and quick actions. */
export function GameHero({
  game,
  authorName,
  authorAvatar,
  onPlay,
  onViewProject,
  onDownload,
}: GameHeroProps) {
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
            <Button
              variant="primary"
              icon={<PanelRightOpen />}
              onClick={onViewProject}
              aria-haspopup="dialog"
            >
              View Project
            </Button>
            <Button variant="outline" icon={<Download />} onClick={onDownload} aria-haspopup="dialog">
              Download APK
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
