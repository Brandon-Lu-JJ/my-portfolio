import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';

export interface ZoomView {
  scale: number;
  x: number;
  y: number;
}

const IDENTITY: ZoomView = { scale: 1, x: 0, y: 0 };
const MIN_SCALE = 1;
const MAX_SCALE = 5;
const ENLARGE_SCALE = 2.5;
const BUTTON_STEP = 1.5;
const TAP_SLOP = 6;
const SWIPE_DISTANCE = 60;

interface Options {
  stageRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLElement | null>;
  /** Change this to snap back to the unzoomed view, e.g. when the achievement changes. */
  resetKey: string;
  /** Called for a horizontal swipe on a touch screen while not zoomed: 1 = next, -1 = previous. */
  onSwipe?: (direction: 1 | -1) => void;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Click-to-enlarge, drag-to-pan, wheel and pinch zoom for a single element. */
export function useZoomPan({ stageRef, canvasRef, resetKey, onSwipe }: Options) {
  const [view, setView] = useState<ZoomView>(IDENTITY);
  const [dragging, setDragging] = useState(false);
  const viewRef = useRef(view);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({
    startX: 0,
    startY: 0,
    viewX: 0,
    viewY: 0,
    moved: false,
    pinchDistance: 0,
    pinchScale: 1,
  });

  const commit = useCallback(
    (next: ZoomView) => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      const scale = clamp(next.scale, MIN_SCALE, MAX_SCALE);
      let { x, y } = next;

      if (stage && canvas && scale > 1) {
        const maxX = Math.max(0, (canvas.offsetWidth * scale - stage.clientWidth) / 2);
        const maxY = Math.max(0, (canvas.offsetHeight * scale - stage.clientHeight) / 2);
        x = clamp(x, -maxX, maxX);
        y = clamp(y, -maxY, maxY);
      } else {
        x = 0;
        y = 0;
      }

      const clamped = { scale, x, y };
      viewRef.current = clamped;
      setView(clamped);
    },
    [stageRef, canvasRef],
  );

  /** Point is relative to the stage centre, so zooming keeps that point under the cursor. */
  const zoomTo = useCallback(
    (nextScale: number, point = { x: 0, y: 0 }) => {
      const current = viewRef.current;
      const scale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
      const ratio = scale / current.scale;
      commit({
        scale,
        x: point.x - (point.x - current.x) * ratio,
        y: point.y - (point.y - current.y) * ratio,
      });
    },
    [commit],
  );

  const reset = useCallback(() => commit(IDENTITY), [commit]);
  const zoomIn = useCallback(() => zoomTo(viewRef.current.scale * BUTTON_STEP), [zoomTo]);
  const zoomOut = useCallback(() => zoomTo(viewRef.current.scale / BUTTON_STEP), [zoomTo]);
  const panBy = useCallback(
    (dx: number, dy: number) => {
      const current = viewRef.current;
      if (current.scale > 1) commit({ ...current, x: current.x + dx, y: current.y + dy });
    },
    [commit],
  );

  useEffect(() => {
    commit(IDENTITY);
  }, [resetKey, commit]);

  const toStagePoint = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: clientX - rect.left - rect.width / 2, y: clientY - rect.top - rect.height / 2 };
  };

  // React attaches wheel listeners as passive, so preventing page scroll needs a native one.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      const zoomed = viewRef.current.scale > 1;
      if (!zoomed && !event.ctrlKey && !event.metaKey) return;

      event.preventDefault();
      const sensitivity = event.ctrlKey ? 0.01 : 0.002;
      const rect = stage.getBoundingClientRect();
      zoomTo(viewRef.current.scale * Math.exp(-event.deltaY * sensitivity), {
        x: event.clientX - rect.left - rect.width / 2,
        y: event.clientY - rect.top - rect.height / 2,
      });
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [stageRef, zoomTo]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.startX = event.clientX;
      g.startY = event.clientY;
      g.viewX = viewRef.current.x;
      g.viewY = viewRef.current.y;
      g.moved = false;
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      g.pinchScale = viewRef.current.scale;
      g.moved = true;
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const g = gesture.current;

    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.pinchDistance > 0) {
        setDragging(true);
        zoomTo(g.pinchScale * (distance / g.pinchDistance), toStagePoint((a.x + b.x) / 2, (a.y + b.y) / 2));
      }
      return;
    }

    const dx = event.clientX - g.startX;
    const dy = event.clientY - g.startY;
    if (!g.moved && Math.hypot(dx, dy) > TAP_SLOP) g.moved = true;

    if (g.moved && viewRef.current.scale > 1) {
      setDragging(true);
      commit({ scale: viewRef.current.scale, x: g.viewX + dx, y: g.viewY + dy });
    }
  };

  const endPointer = (event: ReactPointerEvent<HTMLElement>, cancelled: boolean) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.delete(event.pointerId);
    setDragging(false);

    if (pointers.current.size > 0 || cancelled) return;

    const g = gesture.current;
    const dx = event.clientX - g.startX;
    const dy = event.clientY - g.startY;
    const zoomed = viewRef.current.scale > 1;

    if (!g.moved) {
      if (zoomed) reset();
      else zoomTo(ENLARGE_SCALE, toStagePoint(event.clientX, event.clientY));
    } else if (
      !zoomed &&
      event.pointerType !== 'mouse' &&
      Math.abs(dx) > SWIPE_DISTANCE &&
      Math.abs(dy) < Math.abs(dx) / 2
    ) {
      onSwipe?.(dx < 0 ? 1 : -1);
    }
  };

  return {
    view,
    dragging,
    zoomed: view.scale > 1,
    zoomIn,
    zoomOut,
    reset,
    panBy,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: (event: ReactPointerEvent<HTMLElement>) => endPointer(event, false),
      onPointerCancel: (event: ReactPointerEvent<HTMLElement>) => endPointer(event, true),
    },
  };
}
