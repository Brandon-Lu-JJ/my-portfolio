/**
 * Site sound effects: a soft click on every click/tap, and a one-off entry sound.
 *
 * - Clicks use the Web Audio API (one decoded buffer, a fresh source node per click) so rapid
 *   clicks overlap instead of cutting each other off.
 * - The entry sound is attempted on load. Browsers block that until the visitor interacts, so
 *   if it is blocked it plays on the first click, tap, key press or scroll instead.
 * - Everything is skipped when the visitor prefers reduced motion, and a mute switch is saved
 *   in localStorage.
 *
 * Sound files and licences: see public/audio/README.md
 */

const MUTE_KEY = 'portfolio-sound-muted';
const ENTRY_KEY = 'portfolio-entry-sound-played';

const CLICK_URL = `${import.meta.env.BASE_URL}audio/click.mp3`;
const ENTRY_URL = `${import.meta.env.BASE_URL}audio/entry.mp3`;

const CLICK_VOLUME = 0.22;
const ENTRY_VOLUME = 0.35;
/** A click this soon after the entry sound starts is the same gesture, so stay quiet. */
const ENTRY_CLICK_GRACE_MS = 500;

export interface SoundState {
  muted: boolean;
  /** False when the visitor prefers reduced motion: sounds are off and the toggle is hidden. */
  available: boolean;
}

const prefersReducedMotion =
  typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

function readStorage(storage: Storage | undefined, key: string): string | null {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function writeStorage(storage: Storage | undefined, key: string, value: string) {
  try {
    storage?.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the setting just won't persist.
  }
}

let state: SoundState = {
  muted: readStorage(localStorage, MUTE_KEY) === '1',
  available: !prefersReducedMotion?.matches,
};
const listeners = new Set<() => void>();

function setState(next: SoundState) {
  if (next.muted === state.muted && next.available === state.available) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export const subscribeSound = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const getSoundState = () => state;

const isEnabled = () => !state.muted && state.available;

/* ---------------------------------------------------------------- clicks */

let context: AudioContext | null = null;
let master: GainNode | null = null;
let clickBuffer: AudioBuffer | null = null;
let clickData: Promise<ArrayBuffer | null> | null = null;
let clickDecoding: Promise<void> | null = null;

function prefetchClick() {
  clickData ??= fetch(CLICK_URL)
    .then((response) => (response.ok ? response.arrayBuffer() : null))
    .catch(() => null);
}

function getContext(): AudioContext | null {
  if (context) return context;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  context = new Ctor();
  master = context.createGain();
  master.gain.value = CLICK_VOLUME;
  master.connect(context.destination);
  return context;
}

async function playClick() {
  const ctx = getContext();
  if (!ctx || !master) return;
  if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined);

  if (!clickBuffer) {
    clickDecoding ??= (async () => {
      prefetchClick();
      const data = await clickData;
      if (data) clickBuffer = await ctx.decodeAudioData(data.slice(0));
    })().catch(() => {
      clickDecoding = null;
    });
    await clickDecoding;
  }
  if (!clickBuffer || !isEnabled()) return;

  const source = ctx.createBufferSource();
  source.buffer = clickBuffer;
  // A touch of pitch variation keeps rapid clicking from sounding mechanical.
  source.playbackRate.value = 0.97 + Math.random() * 0.06;
  source.connect(master);
  source.onended = () => source.disconnect();
  source.start();
}

let entryStartedAt = 0;

function onClick(event: MouseEvent) {
  if (!event.isTrusted || !isEnabled()) return;
  if (event.target instanceof Element && event.target.closest('[data-sound-toggle]')) return;
  if (entryStartedAt && performance.now() - entryStartedAt < ENTRY_CLICK_GRACE_MS) return;
  void playClick();
}

/* ----------------------------------------------------------- entry sound */

const GESTURES = ['pointerdown', 'pointerup', 'keydown', 'touchend', 'wheel', 'scroll'] as const;

let entryDone = readStorage(sessionStorage, ENTRY_KEY) === '1';
let entryAttempting = false;
let entryAudio: HTMLAudioElement | null = null;

function finishEntry(played: boolean) {
  entryDone = true;
  if (played) writeStorage(sessionStorage, ENTRY_KEY, '1');
  for (const type of GESTURES) window.removeEventListener(type, attemptEntry, true);
}

function attemptEntry() {
  if (entryDone || entryAttempting) return;
  if (!isEnabled()) {
    finishEntry(false);
    return;
  }

  entryAttempting = true;
  entryStartedAt = performance.now();
  entryAudio ??= Object.assign(new Audio(ENTRY_URL), { volume: ENTRY_VOLUME, preload: 'auto' });

  entryAudio
    .play()
    .then(() => {
      entryAttempting = false;
      finishEntry(true);
    })
    .catch(() => {
      // Blocked until the visitor interacts: keep listening for the first gesture.
      entryAttempting = false;
      entryStartedAt = 0;
    });
}

/* ------------------------------------------------------------ public API */

export function setMuted(muted: boolean) {
  writeStorage(localStorage, MUTE_KEY, muted ? '1' : '0');
  setState({ ...state, muted });
  if (muted) entryAudio?.pause();
}

export function toggleMuted() {
  setMuted(!state.muted);
  if (!state.muted) void playClick();
}

let initialised = false;

export function initSound() {
  if (initialised) return;
  initialised = true;

  prefersReducedMotion?.addEventListener('change', () => {
    setState({ ...state, available: !prefersReducedMotion.matches });
  });

  document.addEventListener('click', onClick, true);

  if (!entryDone) {
    for (const type of GESTURES) {
      window.addEventListener(type, attemptEntry, { capture: true, passive: true });
    }
  }

  // The files are only a few KB, but still wait until the page has finished loading.
  const start = () => {
    prefetchClick();
    attemptEntry();
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
