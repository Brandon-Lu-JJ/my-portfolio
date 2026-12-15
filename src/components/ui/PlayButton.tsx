import { Play } from 'lucide-react';
import styles from './PlayButton.module.css';

type Size = 'sm' | 'md' | 'lg';

type PlayButtonProps =
  | { label: string; href: string; size?: Size; className?: string }
  | { label: string; onClick: () => void; size?: Size; className?: string }
  /** Purely visual affordance inside an element that is already interactive. */
  | { decorative: true; size?: Size; className?: string };

export function PlayButton(props: PlayButtonProps) {
  const size = props.size ?? 'md';
  const className = [styles.play, styles[size], props.className].filter(Boolean).join(' ');
  const icon = <Play className={styles.icon} fill="currentColor" strokeWidth={0} aria-hidden />;

  if ('decorative' in props) {
    return (
      <span className={className} aria-hidden>
        {icon}
      </span>
    );
  }

  if ('href' in props) {
    return (
      <a href={props.href} className={className} aria-label={props.label}>
        {icon}
      </a>
    );
  }

  return (
    <button type="button" onClick={props.onClick} className={className} aria-label={props.label}>
      {icon}
    </button>
  );
}
