import { Camera } from 'lucide-react';
import type { Photo } from '../../types';
import { Section } from '../layout/Section';
import { Artwork } from '../ui/Artwork';
import styles from './PhotoDump.module.css';

interface PhotoDumpProps {
  photos: Photo[];
}

export function PhotoDump({ photos }: PhotoDumpProps) {
  return (
    <Section id="photo-dump" title="Photo Dump" subtitle="Life outside the editor">
      <ul className={styles.grid}>
        {photos.map((photo) => (
          <li key={photo.id} className={`${styles.item} ${styles[photo.shape]}`}>
            <figure className={styles.figure}>
              <Artwork
                palette={photo.palette}
                image={photo.image}
                alt={photo.image ? photo.caption : undefined}
                icon={<Camera />}
                className={styles.art}
              />
              <figcaption className={styles.caption}>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
