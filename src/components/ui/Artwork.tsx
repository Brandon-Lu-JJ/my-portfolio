import type { CSSProperties, ReactNode } from 'react';
import type { Palette } from '../../types';
import styles from './Artwork.module.css';

interface ArtworkProps {
  palette: Palette;
  image?: string;
  /** Alt text for `image`. Omit to mark the artwork as decorative. */
  alt?: string;
  /** Large text printed on generated covers, e.g. a project name. */
  label?: string;
  icon?: ReactNode;
  shape?: 'square' | 'circle';
  className?: string;
}

/** Square cover art: an image when provided, otherwise a gradient "playlist cover". */
export function Artwork({
  palette,
  image,
  alt,
  label,
  icon,
  shape = 'square',
  className,
}: ArtworkProps) {
  const style = {
    '--art-from': palette[0],
    '--art-to': palette[1],
  } as CSSProperties;

  const classes = [styles.artwork, shape === 'circle' && styles.circle, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style} aria-hidden={alt ? undefined : true}>
      {image ? (
        <img src={image} alt={alt ?? ''} loading="lazy" decoding="async" className={styles.image} />
      ) : (
        <>
          {icon && <span className={styles.icon}>{icon}</span>}
          {label && <span className={styles.label}>{label}</span>}
        </>
      )}
    </div>
  );
}
