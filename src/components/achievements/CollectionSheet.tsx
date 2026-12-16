import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Achievement } from '../../data/achievements';
import { CertificateImage } from './CertificateImage';
import styles from './CollectionSheet.module.css';

interface CollectionSheetProps {
  id: string;
  items: Achievement[];
  activeId: string;
  open: boolean;
  onSelect: (id: string) => void;
  onClose: () => void;
}

/** "My Achievement Collection": slides up beneath the viewer and stays in sync with it. */
export function CollectionSheet({ id, items, activeId, open, onSelect, onClose }: CollectionSheetProps) {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      activeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, activeId]);

  return (
    <section
      id={id}
      className={styles.sheet}
      data-open={open}
      aria-label="My Achievement Collection"
      aria-hidden={!open}
      inert={!open}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <h3 className={styles.heading}>My Achievement Collection</h3>
            <p className={styles.count}>
              {items.length} {items.length === 1 ? 'achievement' : 'achievements'}
            </p>
          </div>
          <button type="button" className={styles.hide} onClick={onClose} aria-label="Hide collection">
            <ChevronDown size={20} aria-hidden />
          </button>
        </header>

        <ul className={styles.list}>
          {items.map((item, index) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <button
                  ref={active ? activeRef : undefined}
                  type="button"
                  className={styles.row}
                  data-active={active}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => onSelect(item.id)}
                >
                  <span className={styles.index} aria-hidden>
                    {index + 1}
                  </span>
                  <span className={styles.thumb}>
                    <CertificateImage item={item} variant="thumb" className={styles.cert} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.title}>{item.title}</span>
                    <span className={styles.org}>
                      {item.organisation} · {item.year}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
