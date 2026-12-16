import { useState, type CSSProperties, type Ref } from 'react';
import { Award, ImageOff } from 'lucide-react';
import type { Achievement } from '../../data/achievements';
import { getAchievementPalette } from '../../data/achievements';
import styles from './CertificateImage.module.css';

interface CertificateImageProps {
  item: Achievement;
  /** `thumb` prefers the thumbnail image; `full` always uses the certificate image. */
  variant: 'thumb' | 'full';
  className?: string;
  imgRef?: Ref<HTMLImageElement>;
  priority?: boolean;
  onLoad?: () => void;
}

/**
 * Renders a certificate without ever cropping or stretching it. When the image is missing
 * or fails to load, a clearly marked placeholder takes its place.
 */
export function CertificateImage({
  item,
  variant,
  className,
  imgRef,
  priority,
  onLoad,
}: CertificateImageProps) {
  const src = variant === 'thumb' ? item.thumbnailImage || item.certificateImage : item.certificateImage;
  return (
    <CertificateImageInner
      key={src}
      item={item}
      src={src}
      variant={variant}
      className={className}
      imgRef={imgRef}
      priority={priority}
      onLoad={onLoad}
    />
  );
}

function CertificateImageInner({
  item,
  src,
  variant,
  className,
  imgRef,
  priority,
  onLoad,
}: CertificateImageProps & { src: string }) {
  const [failed, setFailed] = useState(false);
  const [from, to] = getAchievementPalette(item);
  const style = { '--cert-from': from, '--cert-to': to } as CSSProperties;

  if (!src || failed) {
    const fileName = src ? src.split('/').pop() : null;
    return (
      <div
        className={`${styles.placeholder} ${styles[variant]} ${className ?? ''}`}
        style={style}
        role="img"
        aria-label={`Certificate image not added yet for ${item.title}`}
      >
        <span className={styles.badge}>Placeholder</span>
        <Award className={styles.icon} aria-hidden />
        {variant === 'full' ? (
          <>
            <p className={styles.heading}>Certificate not added yet</p>
            <p className={styles.hint}>
              {fileName ? (
                <>
                  Add <code>{fileName}</code> to <code>public/images/achievements/</code>
                </>
              ) : (
                <>Set a certificate image for this achievement in the data file</>
              )}
            </p>
          </>
        ) : (
          <ImageOff className={styles.small} aria-hidden />
        )}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={`Certificate: ${item.title}`}
      className={`${styles.image} ${styles[variant]} ${className ?? ''}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      onLoad={onLoad}
    />
  );
}
