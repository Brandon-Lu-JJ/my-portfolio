import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type Ref,
} from 'react';
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatTime } from '../../utils/time';
import { Equalizer } from './Equalizer';
import styles from './VideoPlayer.module.css';

type FullscreenElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type FullscreenDocument = Document & {
  webkitExitFullscreen?: () => void;
  webkitFullscreenElement?: Element | null;
};
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export interface VideoPlayerHandle {
  /** Scrolls the player into view and starts playback. Call from a user gesture. */
  playAndReveal: () => void;
}

interface VideoPlayerProps {
  src: string;
  poster: string;
  cover: string;
  title: string;
  subtitle: string;
  /** Shown as the total time until the browser reports the real duration. */
  fallbackDuration: string;
  fallbackHref: string;
  /** When given, the fallback link calls this instead of navigating. */
  onFallbackClick?: () => void;
  ref?: Ref<VideoPlayerHandle>;
}

const SKIP_SECONDS = 10;
const KEY_SEEK_SECONDS = 5;

function getBufferedEnd(video: HTMLVideoElement): number {
  const { buffered, currentTime } = video;
  for (let i = 0; i < buffered.length; i += 1) {
    if (currentTime >= buffered.start(i) && currentTime <= buffered.end(i)) {
      return buffered.end(i);
    }
  }
  return 0;
}

/**
 * Click-to-play video player styled after a streaming app's playback bar.
 * Never autoplays and does not download the video until the visitor presses play.
 */
export function VideoPlayer({
  src,
  poster,
  cover,
  title,
  subtitle,
  fallbackDuration,
  fallbackHref,
  onFallbackClick,
  ref,
}: VideoPlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubbingRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [failed, setFailed] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setStarted(true);
    setFailed(false);
    if (video.readyState < 3) setBuffering(true);
    video.play().catch(() => setBuffering(false));
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      if (video.ended) video.currentTime = 0;
      play();
    } else {
      video.pause();
    }
  }, [play]);

  useImperativeHandle(
    ref,
    () => ({
      playAndReveal: () => {
        play();
        playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    }),
    [play],
  );

  const seekTo = useCallback((seconds: number) => {
    const video = videoRef.current;
    if (!video) return;

    const limit = Number.isFinite(video.duration) ? video.duration : seconds;
    const next = Math.min(Math.max(seconds, 0), limit);
    video.currentTime = next;
    setCurrentTime(next);
  }, []);

  const seekBy = useCallback(
    (delta: number) => {
      const video = videoRef.current;
      if (video && started) seekTo(video.currentTime + delta);
    },
    [seekTo, started],
  );

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 0.5;
    } else {
      video.muted = true;
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    const player = playerRef.current as FullscreenElement | null;
    const video = videoRef.current as FullscreenVideo | null;
    const doc = document as FullscreenDocument;
    if (!player || !video) return;

    const active = doc.fullscreenElement ?? doc.webkitFullscreenElement;
    if (active) {
      (doc.exitFullscreen ?? doc.webkitExitFullscreen)?.call(doc);
    } else if (player.requestFullscreen) {
      player.requestFullscreen().catch(() => undefined);
    } else if (player.webkitRequestFullscreen) {
      player.webkitRequestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }, []);

  useEffect(() => {
    const doc = document as FullscreenDocument;
    const sync = () => {
      const active = doc.fullscreenElement ?? doc.webkitFullscreenElement;
      setFullscreen(active === playerRef.current);
    };

    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLInputElement) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key.toLowerCase();
    if (key === 'arrowleft') seekBy(-KEY_SEEK_SECONDS);
    else if (key === 'arrowright') seekBy(KEY_SEEK_SECONDS);
    else if (key === 'k') togglePlay();
    else if (key === 'm') toggleMute();
    else if (key === 'f') toggleFullscreen();
    else return;

    event.preventDefault();
  };

  const syncVolume = () => {
    const video = videoRef.current;
    if (!video) return;
    setVolume(video.volume);
    setMuted(video.muted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!scrubbingRef.current) setCurrentTime(video.currentTime);
    setBufferedEnd(getBufferedEnd(video));
  };

  const handleDuration = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration)) setDuration(video.duration);
  };

  const effectiveVolume = muted ? 0 : volume;
  const VolumeIcon = effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;
  const showCover = !hasPlayed || ended;
  const showGhostPlay = hasPlayed && !playing && !buffering && !ended;
  const totalLabel = duration > 0 ? formatTime(duration) : fallbackDuration;

  const rangeStyle = {
    '--played': `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
    '--buffered': `${duration > 0 ? (bufferedEnd / duration) * 100 : 0}%`,
  } as CSSProperties;
  const volumeStyle = { '--played': `${effectiveVolume * 100}%`, '--buffered': '0%' } as CSSProperties;

  const stageLabel = ended
    ? `Replay ${title} gameplay video`
    : playing
      ? 'Pause video'
      : hasPlayed
        ? 'Resume video'
        : `Play ${title} gameplay video`;

  const status = failed
    ? 'The video could not be loaded.'
    : buffering
      ? 'Buffering video'
      : playing
        ? 'Playing'
        : hasPlayed
          ? 'Paused'
          : '';

  return (
    <div
      ref={playerRef}
      id="game-player"
      data-video-player
      className={styles.player}
      data-fullscreen={fullscreen}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.stage}>
        <video
          ref={videoRef}
          className={styles.video}
          src={src}
          preload="none"
          playsInline
          aria-label={`${title} gameplay video`}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
          }}
          onPlaying={() => {
            setHasPlayed(true);
            setBuffering(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setEnded(true);
          }}
          onWaiting={() => setBuffering(true)}
          onCanPlay={() => setBuffering(false)}
          onSeeking={() => {
            if ((videoRef.current?.readyState ?? 0) < 3) setBuffering(true);
          }}
          onSeeked={() => setBuffering(false)}
          onLoadedMetadata={handleDuration}
          onDurationChange={handleDuration}
          onTimeUpdate={handleTimeUpdate}
          onProgress={handleTimeUpdate}
          onVolumeChange={syncVolume}
          onError={() => {
            setFailed(true);
            setBuffering(false);
            setPlaying(false);
          }}
        />

        {failed ? (
          <div className={styles.error} role="alert">
            <p className={styles.errorTitle}>The gameplay video isn’t available right now.</p>
            <a
              href={fallbackHref}
              className={styles.errorLink}
              onClick={(event) => {
                if (!onFallbackClick) return;
                event.preventDefault();
                onFallbackClick();
              }}
            >
              Jump to the download instead
            </a>
          </div>
        ) : (
          <button
            type="button"
            className={styles.stageButton}
            onClick={togglePlay}
            aria-label={stageLabel}
          >
            <img
              src={poster}
              alt=""
              className={styles.poster}
              data-visible={showCover}
              loading="lazy"
              decoding="async"
            />
            <span className={styles.shade} data-visible={showCover} aria-hidden />
            <span
              className={styles.bigPlay}
              data-visible={showCover || showGhostPlay}
              data-ghost={!showCover}
              aria-hidden
            >
              {ended ? (
                <RotateCcw className={styles.bigIcon} />
              ) : (
                <Play className={styles.bigIcon} fill="currentColor" strokeWidth={0} />
              )}
            </span>
            <span className={styles.spinner} data-visible={buffering} role="presentation" />
          </button>
        )}

        <div className={styles.nowPlaying} data-visible={playing}>
          <Equalizer playing={playing} />
          Now playing
        </div>
      </div>

      <div className={styles.bar} role="group" aria-label="Video controls">
        <div className={styles.info}>
          <img src={cover} alt="" className={styles.miniCover} loading="lazy" decoding="async" />
          <div className={styles.meta}>
            <p className={styles.trackTitle}>{title}</p>
            <p className={styles.trackSub}>
              {playing && <Equalizer playing />}
              <span>{subtitle}</span>
            </p>
          </div>
        </div>

        <div className={styles.transport}>
          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => seekBy(-SKIP_SECONDS)}
              disabled={!started}
              aria-label={`Back ${SKIP_SECONDS} seconds`}
            >
              <RotateCcw size={18} aria-hidden />
            </button>
            <button
              type="button"
              className={styles.playButton}
              onClick={togglePlay}
              aria-label={playing ? 'Pause' : ended ? 'Replay' : 'Play'}
            >
              {playing ? (
                <Pause size={20} fill="currentColor" strokeWidth={0} aria-hidden />
              ) : (
                <Play size={20} fill="currentColor" strokeWidth={0} aria-hidden />
              )}
            </button>
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => seekBy(SKIP_SECONDS)}
              disabled={!started}
              aria-label={`Forward ${SKIP_SECONDS} seconds`}
            >
              <RotateCw size={18} aria-hidden />
            </button>
          </div>

          <div className={styles.progress}>
            <span className={styles.time}>{formatTime(currentTime)}</span>
            <input
              type="range"
              className={styles.range}
              style={rangeStyle}
              min={0}
              max={duration > 0 ? duration : 1}
              step={0.1}
              value={Math.min(currentTime, duration > 0 ? duration : 1)}
              disabled={!started || duration === 0}
              aria-label="Seek"
              aria-valuetext={`${formatTime(currentTime)} of ${totalLabel}`}
              onPointerDown={() => {
                scrubbingRef.current = true;
              }}
              onPointerUp={() => {
                scrubbingRef.current = false;
              }}
              onPointerCancel={() => {
                scrubbingRef.current = false;
              }}
              onChange={(event) => seekTo(Number(event.target.value))}
            />
            <span className={styles.time}>{totalLabel}</span>
          </div>
        </div>

        <div className={styles.tools}>
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleMute}
            aria-label={effectiveVolume === 0 ? 'Unmute' : 'Mute'}
          >
            <VolumeIcon size={20} aria-hidden />
          </button>
          <input
            type="range"
            className={`${styles.range} ${styles.volume}`}
            style={volumeStyle}
            min={0}
            max={1}
            step={0.01}
            value={effectiveVolume}
            aria-label="Volume"
            onChange={(event) => {
              const video = videoRef.current;
              if (!video) return;
              const next = Number(event.target.value);
              video.volume = next;
              video.muted = next === 0;
            }}
          />
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleFullscreen}
            aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
          >
            {fullscreen ? <Minimize size={20} aria-hidden /> : <Maximize size={20} aria-hidden />}
          </button>
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
