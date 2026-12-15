import styles from './TagList.module.css';

interface TagListProps {
  tags: string[];
  label: string;
  max?: number;
}

export function TagList({ tags, label, max }: TagListProps) {
  const shown = max ? tags.slice(0, max) : tags;
  const hidden = tags.length - shown.length;

  return (
    <ul className={styles.tags} aria-label={label}>
      {shown.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
      {hidden > 0 && (
        <li className={styles.tag}>
          +{hidden}
          <span className="visually-hidden"> more</span>
        </li>
      )}
    </ul>
  );
}
