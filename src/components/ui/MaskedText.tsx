import type { CSSProperties } from 'react';
import styles from './MaskedText.module.css';

interface MaskedTextProps {
  text: string;
  /** Milliseconds before the first letter starts moving. */
  delay?: number;
  /** Milliseconds between consecutive letters. */
  stagger?: number;
  className?: string;
  /** Hold the letters below their masks until this turns true. */
  play?: boolean;
}

/**
 * Splits a line into letters, each clipped by its own mask, so they can lift into view one
 * after another. The full text stays available to assistive tech; the letters are decorative.
 * Spaces are kept outside the masks so the line still wraps like ordinary text.
 */
export function MaskedText({
  text,
  delay = 0,
  stagger = 35,
  className,
  play = true,
}: MaskedTextProps) {
  let order = 0;
  return (
    <span data-play={play}
      className={[styles.text, className].filter(Boolean).join(' ')}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden>
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className={styles.word}>
              {[...word].map((char, c) => {
                const style = { '--delay': `${delay + order * stagger}ms` } as CSSProperties;
                order += 1;
                return (
                  <span key={c} className={styles.mask}>
                    <span className={styles.letter} style={style}>
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
