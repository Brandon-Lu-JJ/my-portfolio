import { useCallback, useRef, useState } from 'react';
import type { Game } from '../../data/game';
import { profile } from '../../data/portfolio';
import { GameHero } from './GameHero';
import { GameProjectPanel, type GameTabId } from './GameProjectPanel';
import { VideoPlayer, type VideoPlayerHandle } from './VideoPlayer';
import styles from './GameShowcase.module.css';

interface GameShowcaseProps {
  game: Game;
}

/**
 * One album-page style slide: header and video up front, everything else behind "View Project".
 * The carousel mounts a fresh instance per project, so the video and panel always start reset.
 */
export function GameShowcase({ game }: GameShowcaseProps) {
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
        src={game.media.video}
        poster={game.media.poster}
        cover={game.media.cover}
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
    </div>
  );
}
