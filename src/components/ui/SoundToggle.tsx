import { useSyncExternalStore } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getSoundState, subscribeSound, toggleMuted } from '../../audio/sound';
import styles from './SoundToggle.module.css';

/** Small mute/unmute switch for the site sound effects. Hidden when sounds are unavailable. */
export function SoundToggle() {
  const { muted, available } = useSyncExternalStore(subscribeSound, getSoundState, getSoundState);
  if (!available) return null;

  const label = muted ? 'Turn sound effects on' : 'Turn sound effects off';

  return (
    <button
      type="button"
      className={styles.toggle}
      data-sound-toggle
      aria-label={label}
      title={label}
      onClick={toggleMuted}
    >
      {muted ? <VolumeX size={18} aria-hidden /> : <Volume2 size={18} aria-hidden />}
    </button>
  );
}
