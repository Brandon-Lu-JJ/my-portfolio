import { useEffect, useRef, useState } from 'react';

const canReveal = () =>
  typeof IntersectionObserver !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True when the page was opened on this section's anchor, so it must be visible at once. */
const isHashTarget = (id?: string) => !!id && decodeURIComponent(window.location.hash.slice(1)) === id;

/**
 * Reveal a section the first time it scrolls into view. Returns a ref for the element and its
 * `data-reveal` state; browsers without IntersectionObserver, reduced-motion users, and a section
 * opened directly by its anchor never hide the content at all.
 */
export function useReveal<T extends HTMLElement>(id?: string) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'pending' | 'shown' | undefined>(() =>
    canReveal() && !isHashTarget(id) ? 'pending' : undefined,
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

    // Safety net: if the section is on screen but the observer never reported it (some embedded
    // browsers), reveal it anyway rather than leaving its content hidden.
    const fallback = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) setState('shown');
    }, 1500);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [state]);

  return { ref, state };
}
