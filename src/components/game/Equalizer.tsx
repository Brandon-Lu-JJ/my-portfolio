import styles from './Equalizer.module.css';

interface EqualizerProps {
  playing: boolean;
}

/** Animated "now playing" bars. They only move while `playing` is true. */
export function Equalizer({ playing }: EqualizerProps) {
  return (
    <span className={styles.eq} data-playing={playing} aria-hidden>
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
