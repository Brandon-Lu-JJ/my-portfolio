import { useCallback, useEffect, useRef, useState, type FocusEvent } from 'react';
import type { Achievement } from '../../data/achievements';
import { AchievementCard } from '../achievements/AchievementCard';
import { AchievementViewer } from '../achievements/AchievementViewer';
import { readAchievementIdFromHash, writeAchievementHash } from '../achievements/share';
import { Section } from '../layout/Section';
import styles from './Achievements.module.css';

interface AchievementsProps {
  achievements: Achievement[];
}

export function Achievements({ achievements }: AchievementsProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRef = useRef<HTMLUListElement>(null);

  const open = useCallback((id: string) => {
    setOpenId(id);
    writeAchievementHash(id);
  }, []);

  const close = useCallback(() => {
    setOpenId(null);
    writeAchievementHash(null);
  }, []);

  // Open a linked achievement (`#achievement=<id>`) on load and when the hash changes.
  useEffect(() => {
    const syncFromHash = () => {
      const id = readAchievementIdFromHash();
      if (id && achievements.some((item) => item.id === id)) setOpenId(id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [achievements]);

  const syncActiveDot = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const items = [...row.children] as HTMLElement[];
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    if (atEnd) return setActiveIndex(items.length - 1);
    const left = row.scrollLeft + row.offsetLeft + parseFloat(getComputedStyle(row).paddingLeft);
    let nearest = 0;
    items.forEach((item, index) => {
      if (Math.abs(item.offsetLeft - left) < Math.abs(items[nearest].offsetLeft - left)) nearest = index;
    });
    setActiveIndex(nearest);
  }, []);

  // Keyboard focus on a card that is only partly inside the swipe row brings it fully into view.
  const revealFocused = useCallback((event: FocusEvent<HTMLUListElement>) => {
    const target = event.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;
    target.closest('li')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, []);

  // On phones the cards sit in a swipeable row; keep it lined up with the achievement being viewed.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !openId || row.scrollWidth <= row.clientWidth) return;
    const item = [...row.children].find((_, i) => achievements[i]?.id === openId) as HTMLElement | undefined;
    if (!item) return;
    row.scrollLeft = item.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft);
  }, [openId, achievements]);

  return (
    <Section id="achievements" title="Achievements">
      <div className={styles.wrap}>
        {achievements.length === 0 ? (
          <p className={styles.empty}>Achievements will appear here soon.</p>
        ) : (
          <>
            <ul ref={rowRef} className={styles.grid}
              onScroll={syncActiveDot}
              onFocus={revealFocused}
            >
              {achievements.map((item) => (
                <li key={item.id}>
                  <AchievementCard item={item} onOpen={open} />
                </li>
              ))}
            </ul>
            {achievements.length > 1 && (
              <div className={styles.dots} aria-hidden>
                {achievements.map((item, index) => (
                  <span key={item.id} className={styles.dot} data-active={index === activeIndex} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <AchievementViewer items={achievements} openId={openId} onSelect={open} onClose={close} />
    </Section>
  );
}
