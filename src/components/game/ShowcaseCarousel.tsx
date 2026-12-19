import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { showcases, type Showcase } from '../../data/showcases';
import { ComingSoonSlide } from './ComingSoonSlide';
import { GameShowcase } from './GameShowcase';
import { WebsiteShowcase } from './WebsiteShowcase';
import styles from './ShowcaseCarousel.module.css';

const DRAG_START = 6;
const SWIPE_DISTANCE = 56;
const WHEEL_DISTANCE = 50;
const WHEEL_QUIET_MS = 160;
const COMING_SOON = 'Coming soon';

/** Pointer presses that start on these keep their normal behaviour instead of dragging the carousel. */
const NO_DRAG =
  'button, a, input, select, textarea, summary, label, [role="slider"], [role="tab"], dialog';
const TYPING = 'input, textarea, select, [contenteditable=""], [contenteditable="true"]';

const labelOf = (item: Showcase) =>
  item.kind === 'game' ? item.game.title : item.kind === 'website' ? item.site.title : COMING_SOON;

interface Drag {
  id: number;
  x: number;
  y: number;
  active: boolean;
}

/**
 * Cover-flow style 3D carousel: the active card sits flat at the front and its neighbours
 * angle back on each side. Non-active cards are inert, and a card is remounted whenever it
 * gains or loses the front spot, so switching always resets its video and closes its panel.
 *
 * Moves by arrows, dots, mouse drag, touch swipe, horizontal wheel / trackpad and the
 * Left / Right arrow keys.
 */
export function ShowcaseCarousel() {
  const [index, setIndex] = useState(0);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const drag = useRef<Drag | null>(null);
  const justDragged = useRef(false);
  const indexRef = useRef(index);
  const inView = useRef(false);

  const count = showcases.length;
  const current = showcases[index];
  const half = Math.floor((count - 1) / 2);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const goTo = useCallback(
    (target: number) => setIndex(((target % count) + count) % count),
    [count],
  );
  const step = useCallback((delta: number) => goTo(indexRef.current + delta), [goTo]);

  /** Signed distance around the ring: 0 is the front card, negative is left, positive is right. */
  const offsetOf = (i: number) => ((i - index + count + half) % count) - half;

  const onDotKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    let target = index;
    if (event.key === 'ArrowRight') target = index + 1;
    else if (event.key === 'ArrowLeft') target = index - 1;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = count - 1;
    else return;

    event.preventDefault();
    const next = (target + count) % count;
    goTo(next);
    dotRefs.current[next]?.focus();
  };

  /* ---------- Mouse drag and touch swipe ---------- */

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>, commit: boolean) => {
    const current = drag.current;
    drag.current = null;
    const stage = stageRef.current;
    stage?.removeAttribute('data-dragging');
    ringRef.current?.style.removeProperty('--drag');
    if (!current?.active) return;

    if (stage?.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    justDragged.current = true;
    window.setTimeout(() => (justDragged.current = false), 350);

    const dx = event.clientX - current.x;
    if (commit && Math.abs(dx) >= SWIPE_DISTANCE) step(dx < 0 ? 1 : -1);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    const isPrimary = event.pointerType !== 'mouse' || event.button === 0;
    if (!isPrimary || !event.isPrimary || target.closest(NO_DRAG)) {
      drag.current = null;
      return;
    }
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dx = event.clientX - current.x;
    const dy = event.clientY - current.y;

    if (!current.active) {
      if (Math.hypot(dx, dy) < DRAG_START) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      current.active = true;
      stageRef.current?.setPointerCapture(event.pointerId);
      stageRef.current?.setAttribute('data-dragging', 'true');
      window.getSelection()?.removeAllRanges();
    }

    const pull = Math.max(-140, Math.min(140, dx * 0.35));
    ringRef.current?.style.setProperty('--drag', `${pull}px`);
  };

  /* ---------- Mouse wheel / trackpad and keyboard ---------- */

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const wheel = { sum: 0, last: 0, locked: false };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || (event.target as HTMLElement).closest('dialog')) return;
      if (Math.abs(event.deltaX) < 1 || Math.abs(event.deltaX) < Math.abs(event.deltaY) * 1.2) return;

      event.preventDefault();
      const now = performance.now();
      if (now - wheel.last > WHEEL_QUIET_MS) {
        wheel.sum = 0;
        wheel.locked = false;
      }
      wheel.last = now;
      if (wheel.locked) return;

      wheel.sum += event.deltaX;
      if (Math.abs(wheel.sum) >= WHEEL_DISTANCE) {
        step(wheel.sum > 0 ? 1 : -1);
        wheel.locked = true;
        wheel.sum = 0;
      }
    };

    root.addEventListener('wheel', onWheel, { passive: false });
    return () => root.removeEventListener('wheel', onWheel);
  }, [step]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    observer.observe(root);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (document.querySelector('dialog[open]')) return;

      const target = event.target as HTMLElement;
      if (target.closest(TYPING) || target.closest('[data-video-player]')) return;

      const section = root.closest('section');
      const inSection = !!section && section.contains(target);
      const idle = target === document.body || target.tabIndex < 0;
      if (!inSection && !(idle && inView.current)) return;

      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      const cardFocused = !!target.closest('[data-pos]');
      const next = (indexRef.current + delta + count) % count;
      step(delta);
      if (cardFocused) requestAnimationFrame(() => dotRefs.current[next]?.focus());
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [count, step]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const blockSelection = (event: Event) => {
      if (drag.current?.active) event.preventDefault();
    };
    stage.addEventListener('selectstart', blockSelection);
    return () => stage.removeEventListener('selectstart', blockSelection);
  }, []);

  const swallowClickAfterDrag = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!justDragged.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div
      ref={rootRef}
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Projects"
    >
      {count > 1 && (
        <div className={styles.controls}>
          <div className={styles.dots} role="tablist" aria-label="Featured Projects">
            {showcases.map((item, i) => (
              <button
                key={item.id}
                ref={(node) => {
                  dotRefs.current[i] = node;
                }}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls={`${baseId}-slide-${index}`}
                aria-label={labelOf(item)}
                title={labelOf(item)}
                tabIndex={i === index ? 0 : -1}
                className={styles.dot}
                data-soon={item.kind === 'coming-soon'}
                onClick={() => goTo(i)}
                onKeyDown={onDotKeyDown}
              />
            ))}
          </div>
          <div className={styles.arrows}>
            <button type="button" className={styles.arrow} aria-label="Previous project" onClick={() => goTo(index - 1)}>
              <ChevronLeft aria-hidden />
            </button>
            <button type="button" className={styles.arrow} aria-label="Next project" onClick={() => goTo(index + 1)}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      )}

      <div
        ref={stageRef}
        className={styles.stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event, true)}
        onPointerCancel={(event) => endDrag(event, false)}
        onClickCapture={swallowClickAfterDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        <div ref={ringRef} className={styles.ring}>
          {showcases.map((item, i) => {
            const offset = offsetOf(i);
            const active = offset === 0;
            const pos = active
              ? 'active'
              : Math.abs(offset) === 1
                ? offset < 0
                  ? 'prev'
                  : 'next'
                : offset < 0
                  ? 'far-prev'
                  : 'far-next';
            return (
              <div
                key={item.id}
                id={`${baseId}-slide-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${count}`}
                aria-hidden={!active}
                className={styles.card}
                data-pos={pos}
                onClick={() => {
                  if (!active && !justDragged.current) goTo(i);
                }}
              >
                <div className={styles.cardBody} inert={!active}>
                  {item.kind === 'game' ? (
                    <GameShowcase key={`${item.id}:${active}`} game={item.game} />
                  ) : item.kind === 'website' ? (
                    <WebsiteShowcase site={item.site} />
                  ) : (
                    <ComingSoonSlide />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {labelOf(current)}, {index + 1} / {count}
      </p>
    </div>
  );
}
