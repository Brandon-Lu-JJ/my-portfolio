import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type Ref,
} from 'react';
import { Maximize, Minimize, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { Achievement } from '../../data/achievements';
import { CertificateImage } from './CertificateImage';
import { useZoomPan } from './useZoomPan';
import styles from './CertificateStage.module.css';

export interface CertificateStageHandle {
  zoomIn: () => void;
  zoomOut: () => void;
  reset: () => void;
  panBy: (dx: number, dy: number) => void;
  toggleFullscreen: () => void;
  readonly zoomed: boolean;
}

interface CertificateStageProps {
  item: Achievement;
  direction: 1 | -1;
  onSwipe: (direction: 1 | -1) => void;
  ref?: Ref<CertificateStageHandle>;
}

type FullscreenElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type FullscreenDocument = Document & {
  webkitExitFullscreen?: () => void;
  webkitFullscreenElement?: Element | null;
};

/** The centrepiece: the certificate with click-to-enlarge, zoom, pan and fullscreen. */
export function CertificateStage({ item, direction, onSwipe, ref }: CertificateStageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const zoom = useZoomPan({ stageRef, canvasRef, resetKey: item.id, onSwipe });

  const toggleFullscreen = useCallback(() => {
    const wrap = wrapRef.current as FullscreenElement | null;
    const doc = document as FullscreenDocument;
    if (!wrap) return;

    if (doc.fullscreenElement ?? doc.webkitFullscreenElement) {
      (doc.exitFullscreen ?? doc.webkitExitFullscreen)?.call(doc);
    } else if (wrap.requestFullscreen) {
      wrap.requestFullscreen().catch(() => undefined);
    } else {
      wrap.webkitRequestFullscreen?.();
    }
  }, []);

  useEffect(() => {
    const doc = document as FullscreenDocument;
    const sync = () => {
      setFullscreen((doc.fullscreenElement ?? doc.webkitFullscreenElement) === wrapRef.current);
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('webkitfullscreenchange', sync);
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      zoomIn: zoom.zoomIn,
      zoomOut: zoom.zoomOut,
      reset: zoom.reset,
      panBy: zoom.panBy,
      toggleFullscreen,
      get zoomed() {
        return zoom.zoomed;
      },
    }),
    [zoom.zoomIn, zoom.zoomOut, zoom.reset, zoom.panBy, zoom.zoomed, toggleFullscreen],
  );

  const canvasStyle = {
    transform: `translate3d(${zoom.view.x}px, ${zoom.view.y}px, 0) scale(${zoom.view.scale})`,
  } as CSSProperties;

  return (
    <div ref={wrapRef} className={styles.wrap} data-fullscreen={fullscreen}>
      <div
        ref={stageRef}
        className={styles.stage}
        data-zoomed={zoom.zoomed}
        data-dragging={zoom.dragging}
        role="group"
        aria-label="Certificate. Click to enlarge, then drag to pan."
        {...zoom.handlers}
      >
        <div
          ref={canvasRef}
          className={styles.canvas}
          style={canvasStyle}
          data-dragging={zoom.dragging}
        >
          <div key={item.id} className={styles.enter} data-direction={direction}>
            <CertificateImage item={item} variant="full" priority className={styles.cert} />
          </div>
        </div>
      </div>

      <div className={styles.toolbar} role="toolbar" aria-label="Certificate zoom controls">
        <button
          type="button"
          className={styles.tool}
          onClick={zoom.zoomOut}
          disabled={zoom.view.scale <= 1}
          aria-label="Zoom out"
        >
          <ZoomOut size={18} aria-hidden />
        </button>
        <span className={styles.level} aria-live="polite">
          {Math.round(zoom.view.scale * 100)}%
        </span>
        <button
          type="button"
          className={styles.tool}
          onClick={zoom.zoomIn}
          disabled={zoom.view.scale >= 5}
          aria-label="Zoom in"
        >
          <ZoomIn size={18} aria-hidden />
        </button>
        <button
          type="button"
          className={styles.tool}
          onClick={zoom.reset}
          disabled={!zoom.zoomed}
          aria-label="Reset zoom"
        >
          <RotateCcw size={18} aria-hidden />
        </button>
        <span className={styles.divider} aria-hidden />
        <button
          type="button"
          className={styles.tool}
          onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Exit full screen' : 'View certificate full screen'}
        >
          {fullscreen ? <Minimize size={18} aria-hidden /> : <Maximize size={18} aria-hidden />}
        </button>
      </div>
    </div>
  );
}
