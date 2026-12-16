import { ArrowUpRight, Star } from 'lucide-react';
import type { Achievement } from '../../data/achievements';
import { CertificateImage } from './CertificateImage';
import styles from './AchievementCard.module.css';

interface AchievementCardProps {
  item: Achievement;
  onOpen: (id: string) => void;
}

/** Discovery card: certificate thumbnail, title, organisation and year. Opens the viewer. */
export function AchievementCard({ item, onOpen }: AchievementCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onOpen(item.id)}
      aria-haspopup="dialog"
      aria-label={`Open certificate: ${item.title}, ${item.organisation}, ${item.year}`}
    >
      <span className={styles.thumb}>
        <span className={styles.well}>
          <CertificateImage item={item} variant="thumb" className={styles.cert} />
        </span>
        {item.featured && (
          <span className={styles.featured}>
            <Star size={12} fill="currentColor" aria-hidden />
            Featured
          </span>
        )}
        <span className={styles.open} aria-hidden>
          <ArrowUpRight size={18} />
        </span>
      </span>

      <span className={styles.body}>
        <span className={styles.category}>{item.category}</span>
        <span className={styles.title}>{item.title}</span>
        <span className={styles.meta}>
          {item.organisation} · {item.year}
        </span>
        <span className={styles.description}>{item.description}</span>
      </span>
    </button>
  );
}
