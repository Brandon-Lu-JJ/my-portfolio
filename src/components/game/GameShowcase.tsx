import { useRef } from 'react';
import { SocialIcon } from '../icons/SocialIcon';
import { Button } from '../ui/Button';
import { game, GAME_MEDIA } from '../../data/game';
import { profile } from '../../data/portfolio';
import { DownloadSection } from './DownloadSection';
import { GameDetails } from './GameDetails';
import { GameHero } from './GameHero';
import { VideoPlayer, type VideoPlayerHandle } from './VideoPlayer';
import styles from './GameShowcase.module.css';

interface GameShowcaseProps {
  githubUrl?: string;
}

/** Album-page style showcase for the game: header, video player, info cards and download. */
export function GameShowcase({ githubUrl }: GameShowcaseProps) {
  const playerRef = useRef<VideoPlayerHandle>(null);

  return (
    <div className={styles.showcase}>
      <GameHero
        game={game}
        authorName={profile.name}
        authorAvatar={profile.avatar}
        onPlay={() => playerRef.current?.playAndReveal()}
      />

      <VideoPlayer
        ref={playerRef}
        src={GAME_MEDIA.video}
        poster={GAME_MEDIA.poster}
        cover={GAME_MEDIA.cover}
        title={game.title}
        subtitle={`${profile.name} · Gameplay`}
        fallbackDuration={game.videoDuration}
        fallbackHref="#game-download"
      />

      <div className={styles.deferred}>
        <GameDetails game={game} />
      </div>

      <div className={styles.deferred}>
        <DownloadSection title={game.title} />
      </div>

      {githubUrl && (
        <p className={styles.more}>
          More projects are on the way. Follow along on GitHub.
          <Button
            href={githubUrl}
            external
            variant="outline"
            size="sm"
            icon={<SocialIcon platform="github" size={16} />}
          >
            Follow on GitHub
          </Button>
        </p>
      )}
    </div>
  );
}
