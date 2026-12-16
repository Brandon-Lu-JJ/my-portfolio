import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import {
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutList,
  Share2,
  X,
} from 'lucide-react';
import {
  formatAchievementDate,
  resolveAchievementImage,
  type Achievement,
} from '../../data/achievements';
import { CertificateStage, type CertificateStageHandle } from './CertificateStage';
import { CollectionSheet } from './CollectionSheet';
import { shareAchievement } from './share';
import styles from './AchievementViewer.module.css';

type ViewMode = 'certificate' | 'detail';

interface AchievementViewerProps {
  items: Achievement[];
  /** The achievement being shown, or null when the viewer is closed. */
  openId: string | null;
  onSelect: (id: string) => void;
  onClose: () => void;
}

const CLOSE_DELAY_MS = 200;
const TOAST_MS = 2400;

const FOCUSABLE =
  'button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Full-screen, Apple Music "Now Playing"-style viewer for one achievement at a time. */
export function AchievementViewer({ items, openId, onSelect, onClose }: AchievementViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<CertificateStageHandle>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const toastTimer = useRef<number | undefined>(undefined);
  const titleId = useId();
  const sheetId = useId();

  const [view, setView] = useState<ViewMode>('certificate');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [closing, setClosing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const index = openId ? items.findIndex((entry) => entry.id === openId) : -1;
  const item = index >= 0 ? items[index] : null;
  const isOpen = item !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      setView('certificate');
      setSheetOpen(false);
      setClosing(false);
    } else if (!isOpen && dialog.open) {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
      dialog.close();
      setClosing(false);
    }
  }, [isOpen]);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  // Warm the cache so the next/previous certificate is ready when the user moves.
  useEffect(() => {
    if (index < 0) return;
    for (const neighbour of [items[index - 1], items[index + 1]]) {
      if (neighbour?.certificateImage) {
        new Image().src = resolveAchievementImage(neighbour.certificateImage);
      }
    }
  }, [index, items]);

  const requestClose = useCallback(() => {
    if (closeTimer.current !== undefined) return;
    setClosing(true);
    closeTimer.current = window.setTimeout(
      () => {
        closeTimer.current = undefined;
        onClose();
      },
      prefersReducedMotion() ? 0 : CLOSE_DELAY_MS,
    );
  }, [onClose]);

  const goTo = useCallback(
    (id: string) => {
      const target = items.findIndex((entry) => entry.id === id);
      if (target < 0 || target === index) return;
      setDirection(target > index ? 1 : -1);
      onSelect(id);
    },
    [index, items, onSelect],
  );

  const step = useCallback(
    (delta: 1 | -1) => {
      const next = items[index + delta];
      if (next) goTo(next.id);
    },
    [goTo, index, items],
  );

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), TOAST_MS);
  };

  const handleShare = async () => {
    if (!item) return;
    const result = await shareAchievement(item);
    if (result === 'copied') showToast('Link copied to clipboard');
    else if (result === 'shared') showToast('Shared');
    else if (result === 'failed') showToast('Could not copy the link');
  };

  const trapFocus = (event: KeyboardEvent) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => !el.hasAttribute('disabled') && !el.closest('[inert]') && el.getClientRects().length > 0,
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    const outside = !active || !dialog.contains(active) || active === dialog;

    if (event.shiftKey && (active === first || outside)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || outside)) {
      event.preventDefault();
      first.focus();
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    switch (event.key) {
      case 'Tab':
        trapFocus(event);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        step(-1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        step(1);
        break;
      case '+':
      case '=':
        stageRef.current?.zoomIn();
        break;
      case '-':
      case '_':
        stageRef.current?.zoomOut();
        break;
      case '0':
        stageRef.current?.reset();
        break;
      case 'f':
      case 'F':
        stageRef.current?.toggleFullscreen();
        break;
    }
  };

  // Listen on the document: when "Next" disables itself at the end of the list the focused
  // element disappears, and keyboard events would otherwise stop reaching the dialog.
  const keyHandler = useRef(onKeyDown);
  useEffect(() => {
    keyHandler.current = onKeyDown;
  });
  useEffect(() => {
    if (!isOpen) return;
    const listener = (event: KeyboardEvent) => keyHandler.current(event);
    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, [isOpen]);

  const total = items.length;
  const position = index + 1;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-closing={closing}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (sheetOpen) setSheetOpen(false);
        else requestClose();
      }}
      onClose={() => {
        if (isOpen) onClose();
      }}
    >
      {item && (
        <>
          <header className={styles.header}>
            <button
              type="button"
              className={styles.iconButton}
              onClick={requestClose}
              aria-label="Close achievement viewer"
            >
              <X size={22} aria-hidden />
            </button>
            <h2 id={titleId} className={styles.headerTitle}>
              {item.title}
            </h2>
            <div className={styles.headerEnd}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={handleShare}
                aria-label="Share this achievement"
              >
                <Share2 size={20} aria-hidden />
              </button>
            </div>
          </header>

          <div className={styles.main}>
            <div className={styles.content} data-view={view}>
              <div className={styles.certColumn}>
                <CertificateStage
                  ref={stageRef}
                  item={item}
                  direction={direction}
                  onSwipe={step}
                />
              </div>

              <article key={item.id} className={styles.info} data-view={view}>
                <p className={styles.eyebrow}>
                  {item.category}
                  {item.featured && <span className={styles.featured}>Featured</span>}
                </p>
                <p className={styles.title}>{item.title}</p>
                <p className={styles.org}>{item.organisation}</p>
                <p className={styles.date}>
                  <CalendarDays size={15} aria-hidden />
                  <span>{formatAchievementDate(item.date)}</span>
                </p>
                <p className={styles.description}>{item.description}</p>

                <div className={styles.extra} data-open={view === 'detail'} inert={view !== 'detail'}>
                  <div className={styles.extraInner}>
                    {item.contributions && item.contributions.length > 0 && (
                      <section className={styles.block}>
                        <h3 className={styles.blockTitle}>Contributions</h3>
                        <ul className={styles.contributions}>
                          {item.contributions.map((entry) => (
                            <li key={entry}>{entry}</li>
                          ))}
                        </ul>
                      </section>
                    )}

                    <section className={styles.block}>
                      <h3 className={styles.blockTitle}>Context</h3>
                      <dl className={styles.facts}>
                        <div>
                          <dt>Awarded by</dt>
                          <dd>{item.organisation}</dd>
                        </div>
                        <div>
                          <dt>Date</dt>
                          <dd>{formatAchievementDate(item.date)}</dd>
                        </div>
                        <div>
                          <dt>Category</dt>
                          <dd>{item.category}</dd>
                        </div>
                        <div>
                          <dt>In collection</dt>
                          <dd>
                            {position} of {total}
                          </dd>
                        </div>
                      </dl>
                    </section>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <div className={styles.controls}>
            <div className={styles.progress}>
              <span className={styles.progressText} aria-live="polite">
                {position} of {total}
              </span>
              <span className={styles.progressTrack} aria-hidden>
                <span
                  className={styles.progressFill}
                  style={{ width: `${(position / total) * 100}%` }}
                />
              </span>
            </div>

            <div className={styles.transport}>
              <button
                type="button"
                className={styles.step}
                onClick={() => step(-1)}
                disabled={index <= 0}
                aria-label="Previous achievement"
              >
                <ChevronLeft size={26} aria-hidden />
              </button>
              <button
                type="button"
                className={styles.centre}
                onClick={() => setView((current) => (current === 'certificate' ? 'detail' : 'certificate'))}
                aria-pressed={view === 'detail'}
                aria-label={view === 'certificate' ? 'Show details' : 'Show certificate'}
                title={view === 'certificate' ? 'Show details' : 'Show certificate'}
              >
                {view === 'certificate' ? <FileText size={26} aria-hidden /> : <Award size={26} aria-hidden />}
              </button>
              <button
                type="button"
                className={styles.step}
                onClick={() => step(1)}
                disabled={index >= total - 1}
                aria-label="Next achievement"
              >
                <ChevronRight size={26} aria-hidden />
              </button>
            </div>

            <div className={styles.controlsEnd}>
              <button
                type="button"
                className={styles.collectionButton}
                onClick={() => setSheetOpen((current) => !current)}
                aria-expanded={sheetOpen}
                aria-controls={sheetId}
                aria-label="Achievement collection"
              >
                <LayoutList size={20} aria-hidden />
                <span>Collection</span>
              </button>
            </div>
          </div>

          <CollectionSheet
            id={sheetId}
            items={items}
            activeId={item.id}
            open={sheetOpen}
            onSelect={goTo}
            onClose={() => setSheetOpen(false)}
          />

          <p className={styles.toast} role="status" data-visible={toast !== null}>
            {toast}
          </p>
        </>
      )}
    </dialog>
  );
}
