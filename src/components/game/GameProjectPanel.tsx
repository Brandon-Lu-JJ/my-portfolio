import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
} from 'react';
import { Download, X } from 'lucide-react';
import type { Game } from '../../data/game';
import { GAME_MEDIA } from '../../data/game';
import { DOWNLOAD_TITLE, DownloadSection } from './DownloadSection';
import { DetailBody, getDetailSections, type DetailSectionId } from './GameDetails';
import styles from './GameProjectPanel.module.css';

export type GameTabId = DetailSectionId | 'download';

interface GameProjectPanelProps {
  game: Game;
  open: boolean;
  tab: GameTabId;
  onTabChange: (tab: GameTabId) => void;
  onClose: () => void;
}

const CLOSE_DELAY_MS = 200;
const FOCUSABLE =
  'button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';

/**
 * Slide-over (bottom sheet on phones) that holds everything about the project behind one
 * "View Project" button, split into tabs. Built on a native modal dialog, so Esc closes it,
 * the page behind is inert and focus returns to the button that opened it.
 */
export function GameProjectPanel({ game, open, tab, onTabChange, onClose }: GameProjectPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<GameTabId, HTMLButtonElement>());
  const closeTimer = useRef<number | undefined>(undefined);
  const [closing, setClosing] = useState(false);
  const baseId = useId();

  const tabs = useMemo(
    () => [
      ...getDetailSections(game).map((section) => ({
        id: section.id as GameTabId,
        title: section.title,
        icon: section.icon,
        content: <DetailBody>{section.content}</DetailBody>,
      })),
      {
        id: 'download' as GameTabId,
        title: DOWNLOAD_TITLE,
        icon: <Download />,
        content: <DownloadSection title={game.title} />,
      },
    ],
    [game],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setClosing(false);
    } else if (!open && dialog.open) {
      dialog.close();
      setClosing(false);
    }
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!open) return;
    bodyRef.current?.scrollTo({ top: 0 });
    tabRefs.current.get(tab)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [tab, open]);

  const requestClose = useCallback(() => {
    if (closeTimer.current !== undefined) return;
    setClosing(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimer.current = window.setTimeout(
      () => {
        closeTimer.current = undefined;
        onClose();
      },
      reduced ? 0 : CLOSE_DELAY_MS,
    );
  }, [onClose]);

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) requestClose();
  };

  const trapFocus = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => !el.hasAttribute('disabled') && el.tabIndex >= 0 && el.getClientRects().length > 0,
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;

    event.preventDefault();
    onTabChange(tabs[next].id);
    tabRefs.current.get(tabs[next].id)?.focus();
  };

  const titleId = `${baseId}-title`;
  const active = tabs.find((item) => item.id === tab) ?? tabs[0];

  return (
    <dialog
      ref={dialogRef}
      className={styles.panel}
      data-closing={closing}
      aria-labelledby={titleId}
      onKeyDown={trapFocus}
      onClick={onBackdropClick}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      {open && (
        <>
          <header className={styles.head}>
            <img
              src={GAME_MEDIA.cover}
              alt=""
              className={styles.cover}
              width={96}
              height={96}
              decoding="async"
            />
            <div className={styles.headText}>
              <p className={styles.kind}>{game.kind}</p>
              <h3 id={titleId} className={styles.title}>
                {game.title}
              </h3>
            </div>
            <button type="button" className={styles.close} onClick={requestClose} aria-label="Close">
              <X size={20} aria-hidden />
            </button>
          </header>

          <div className={styles.tabs} role="tablist" aria-label={game.title}>
            {tabs.map((item, index) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    if (node) tabRefs.current.set(item.id, node);
                    else tabRefs.current.delete(item.id);
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={styles.tab}
                  onClick={() => onTabChange(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className={styles.tabIcon} aria-hidden>
                    {item.icon}
                  </span>
                  {item.title}
                </button>
              );
            })}
          </div>

          <div ref={bodyRef} className={styles.body}>
            <div
              key={active.id}
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active.id}`}
              tabIndex={0}
              className={styles.tabPanel}
            >
              {active.content}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
