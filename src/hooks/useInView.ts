import { useEffect, useState } from 'react';

/** Tracks whether the element with the given id is visible below the sticky top bar. */
export function useInView(id: string, topOffset = 64): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: `-${topOffset}px 0px 0px 0px`,
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [id, topOffset]);

  return inView;
}
