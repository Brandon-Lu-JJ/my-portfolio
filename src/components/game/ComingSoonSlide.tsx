import { Hourglass } from 'lucide-react';
import styles from './ComingSoonSlide.module.css';

/** Muted stand-in with the same footprint as a real showcase: no video, no download, no details. */
export function ComingSoonSlide() {
  return (
    <div className={styles.soon}>
      <div className={styles.hero}>
        <div className={styles.cover} aria-hidden>
          <Hourglass />
        </div>
        <h3 className={styles.title}>Coming soon</h3>
      </div>
      <div className={styles.stage} aria-hidden>
        <Hourglass />
      </div>
    </div>
  );
}
