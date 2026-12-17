import { useCallback, useRef, useState } from 'react';
import { SocialIcon } from '../icons/SocialIcon';
import { Button } from '../ui/Button';
import { game, GAME_MEDIA } from '../../data/game';
import { profile } from '../../data/portfolio';
import { GameHero } from './GameHero';
import { GameProjectPanel, type GameTabId } from './GameProjectPanel';
import { VideoPlayer, type VideoPlayerHandle } from './VideoPlayer';
import styles from './GameShowcase.module.css';

interface GameShowcaseProps {
  githubUrl?: string;
}

/** Album-page style showcase: header and video up front, everything else behind "View Project". */
export function GameShowcase({ githubUrl }: GameShowcaseProps) {
  const playerRef = useRef<VideoPlayerHandle>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [tab, setTab] = useState<GameTabId>('details');

  const openPanel = useCallback((next: GameTabId) => {
    setTab(next);
    setPanelOpen(true);
  }, []);

  return (
    <div className={styles.showcase}>
      <GameHero
        game={game}
        authorName={profile.name}
        authorAvatar={profile.avatar}
        onPlay={() => playerRef.current?.playAndReveal()}
        onViewProject={() => openPanel('details')}
        onDownload={() => openPanel('download')}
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
        onFallbackClick={() => openPanel('download')}
      />

      <GameProjectPanel
        game={game}
        open={panelOpen}
        tab={tab}
        onTabChange={setTab}
        onClose={() => setPanelOpen(false)}
      />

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
