import { Clock3 } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Palette } from '../../types';
import { Artwork } from './Artwork';
import styles from './TrackList.module.css';

export interface Track {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  trailing: string;
  description?: string;
  palette: Palette;
  icon?: ReactNode;
}

interface TrackListProps {
  tracks: Track[];
  label: string;
  titleHeading: string;
  detailHeading: string;
  trailingHeading: string;
  /** Show a clock icon instead of text in the trailing column header. */
  trailingIsDuration?: boolean;
}

/** Numbered, playlist-style list used for experience and songs. */
export function TrackList({
  tracks,
  label,
  titleHeading,
  detailHeading,
  trailingHeading,
  trailingIsDuration = false,
}: TrackListProps) {
  return (
    <div className={`${styles.wrapper} ${trailingIsDuration ? '' : styles.wide}`}>
      <div className={styles.headerRow} aria-hidden>
        <span className={styles.index}>#</span>
        <span>{titleHeading}</span>
        <span className={styles.detail}>{detailHeading}</span>
        <span className={styles.trailing}>
          {trailingIsDuration ? <Clock3 size={16} /> : trailingHeading}
        </span>
      </div>
      <ol className={styles.list} aria-label={label}>
        {tracks.map((track, index) => (
          <li key={track.id} className={styles.row}>
            <span className={styles.index} aria-hidden>
              {index + 1}
            </span>
            <div className={styles.main}>
              <Artwork palette={track.palette} icon={track.icon} className={styles.thumb} />
              <div className={styles.text}>
                <p className={styles.title}>{track.title}</p>
                <p className={styles.subtitle}>{track.subtitle}</p>
                {track.description && <p className={styles.description}>{track.description}</p>}
              </div>
            </div>
            <span className={styles.detail}>
              <span className="visually-hidden">{detailHeading}: </span>
              {track.detail}
            </span>
            <span className={styles.trailing}>
              <span className="visually-hidden">{trailingHeading}: </span>
              {track.trailing}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
