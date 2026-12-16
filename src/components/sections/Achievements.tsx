import { useCallback, useEffect, useState } from 'react';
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

  return (
    <Section id="achievements" title="Achievements">
      {achievements.length === 0 ? (
        <p className={styles.empty}>Achievements will appear here soon.</p>
      ) : (
        <ul className={styles.grid}>
          {achievements.map((item) => (
            <li key={item.id}>
              <AchievementCard item={item} onOpen={open} />
            </li>
          ))}
        </ul>
      )}

      <AchievementViewer items={achievements} openId={openId} onSelect={open} onClose={close} />
    </Section>
  );
}
