import { useEffect, useRef, useState } from 'react';

const canReveal = () =>
  typeof IntersectionObserver !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Fade a section in the first time it scrolls into view. Returns a ref for the element and its
 * `data-reveal` state; browsers without IntersectionObserver, and reduced-motion users, never
 * hide the content at all.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'pending' | 'shown' | undefined>(() =>
    canReveal() ? 'pending' : undefined,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || state !== 'pending') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('shown');
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [state]);

  return { ref, state };
}
