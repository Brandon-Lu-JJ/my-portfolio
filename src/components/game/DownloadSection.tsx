import { useState } from 'react';
import {
  Cpu,
  Download,
  HardDrive,
  ShieldAlert,
  Smartphone,
  Tag,
} from 'lucide-react';
import { GAME_DOWNLOAD, GAME_MEDIA } from '../../data/game';
import styles from './DownloadSection.module.css';

export const DOWNLOAD_TITLE = 'Download Game';

interface DownloadSectionProps {
  title: string;
}

const INSTALL_STEPS = [
  'Tap Download Game on your Android phone or tablet and wait for the APK to finish.',
  'Open the file from the download notification or your Downloads folder.',
  'If Android asks, allow your browser or Files app to install unknown apps.',
  'Tap Install, then Open to start playing.',
  'Turn the unknown-apps permission back off once you’re done.',
];

/** Prominent green download call-to-action with install help. The APK is only ever downloaded. */
export function DownloadSection({ title }: DownloadSectionProps) {
  const [isAndroid] = useState(() => /android/i.test(globalThis.navigator?.userAgent ?? ''));

  const specs = [
    { icon: <HardDrive />, label: 'File size', value: GAME_DOWNLOAD.fileSize },
    { icon: <Smartphone />, label: 'Requires', value: GAME_DOWNLOAD.minAndroid },
    { icon: <Cpu />, label: 'Device', value: GAME_DOWNLOAD.architecture },
    { icon: <Tag />, label: 'Version', value: GAME_DOWNLOAD.version },
  ];

  return (
    <section id="game-download" className={styles.download} aria-labelledby="game-download-heading">
      <div className={styles.top}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Free · Android APK</p>
          <h3 id="game-download-heading" className={styles.heading}>
            {DOWNLOAD_TITLE}
          </h3>
          <p className={styles.lead}>
            Play {title} on your own phone. It installs like any other app and plays in{' '}
            {GAME_DOWNLOAD.orientation.toLowerCase()}.
          </p>

          <ul className={styles.specs}>
            {specs.map((spec) => (
              <li key={spec.label} className={styles.spec}>
                <span className={styles.specIcon} aria-hidden>
                  {spec.icon}
                </span>
                <span className={styles.specText}>
                  <span className={styles.specLabel}>{spec.label}</span>
                  <span className={styles.specValue}>{spec.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cta}>
          <a
            href={GAME_MEDIA.apk}
            download={GAME_DOWNLOAD.fileName}
            type="application/vnd.android.package-archive"
            className={styles.button}
          >
            <Download aria-hidden />
            <span className={styles.buttonText}>
              <strong>Download Game</strong>
              <small>
                {GAME_DOWNLOAD.fileName} · {GAME_DOWNLOAD.fileSize}
              </small>
            </span>
          </a>
          <p className={styles.note}>
            {isAndroid
              ? 'Detected an Android device. You’re ready to install.'
              : 'APK files only install on Android. Open this page on your phone, or download here and transfer the file.'}
          </p>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.guide}>
          <h4 className={styles.subheading}>How to install</h4>
          <ol className={styles.steps}>
            {INSTALL_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <aside className={styles.warning} aria-labelledby="game-install-warning">
          <h4 id="game-install-warning" className={styles.warningTitle}>
            <ShieldAlert aria-hidden />
            Unknown sources warning
          </h4>
          <p>
            This game isn’t on Google Play, so Android will ask you to allow installs from unknown
            sources and Play Protect may show a caution. Only install APK files from people you
            trust, and only allow it for the app you’re using to open this file.
          </p>
          <p>
            The APK can’t run in your browser. It has to be installed on an Android device.
          </p>
        </aside>
      </div>
    </section>
  );
}
