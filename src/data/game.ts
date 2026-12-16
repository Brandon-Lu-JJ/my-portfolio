/**
 * Everything the game showcase in "Featured Projects" displays lives in this file.
 *
 * Files you can swap (keep the same path, or edit the paths below):
 *   public/media/game-gameplay.mp4        gameplay / trailer video (H.264 + AAC, 720p recommended)
 *   GAME_MEDIA.apk                         Android installer, hosted as a GitHub Release asset
 *   public/images/game/*.jpg               cover and video poster
 *
 * Fields marked CONFIRM are draft wording inferred from the promo video and the APK.
 * Replace them with your own details.
 */

export const GAME_MEDIA = {
  /** Gameplay video. Served from /public, so the URL starts at the site root. */
  video: '/media/game-gameplay.mp4',
  /** Shown before the video is played. */
  poster: '/images/game/poster.jpg',
  /** Square album-style cover art. */
  cover: '/images/game/cover.jpg',
  /**
   * Direct download URL of the APK attached to the GitHub Release (tag v1.0.0).
   * GitHub serves release assets with Content-Disposition: attachment, so the browser
   * downloads the file even though cross-origin links ignore the `download` attribute.
   * The saved file name is the asset's name, so upload it as GAME_DOWNLOAD.fileName.
   */
  apk: 'https://github.com/Brandon-Lu-JJ/my-portfolio/releases/download/v1.0.0/Tidal.Trash.Clash.BETA.apk',
} as const;

export const GAME_DOWNLOAD = {
  /** Name of the release asset, which is also the name the browser saves it as. */
  fileName: 'Tidal.Trash.Clash.BETA.apk',
  /** 38,118,640 bytes. Update when you upload a different APK. */
  fileSize: '38.1 MB',
  version: '1.0.0 (beta)',
  /** Android 7.0 = API level 24 (minSdkVersion in the APK). */
  minAndroid: 'Android 7.0 or newer',
  architecture: '64-bit ARM (arm64-v8a)',
  orientation: 'Landscape',
} as const;

export interface GameFeature {
  title: string;
  text: string;
}

export interface GameDetail {
  label: string;
  value: string;
}

export interface Game {
  title: string;
  tagline: string;
  /** Small label above the title, e.g. "Mobile game". */
  kind: string;
  year: number;
  /** Length of the gameplay video, shown until the browser reports the real duration. */
  videoDuration: string;
  summary: string;
  story: string[];
  details: GameDetail[];
  features: GameFeature[];
  tools: string[];
  role: string;
  contributions: string[];
}

export const game: Game = {
  title: 'Tidal Trash Clash',
  tagline: 'Clean up the tide before the trash takes over.',
  kind: 'Mobile game',
  year: 2026,
  videoDuration: '2:59',

  // CONFIRM: short description
  summary:
    'A 2D action game for Android where you fight back against mutated marine creatures: dodge hazards, battle mutated sea creatures and collect coins to keep the water clean.',

  // CONFIRM: storyline
  story: [
    'The ocean is drowning in rubbish, and the creatures living in it are turning hostile. As the protagonist you set out to clear the waves, one piece of trash at a time.',
    'Each run throws more enemies and hazards at you, so staying alive means timing your attacks, using your items wisely and keeping an eye on your health.',
  ],

  // CONFIRM: development details
  details: [
    { label: 'Genre', value: '2D action' },
    { label: 'Platform', value: 'Android' },
    { label: 'Engine', value: 'Godot' },
    { label: 'Version', value: GAME_DOWNLOAD.version },
    { label: 'Origin', value: '5TH UMPSA × HUAWEI GameCenter Hackathon' },
    { label: 'Status', value: 'Playable prototype' },
  ],

  // CONFIRM: gameplay mechanics and features
  features: [
    { title: 'Touch controls', text: 'Move the joystick and SLAM that ATTACK button!!!' },
    { title: 'Collect coins', text: 'Pick up coins as you clear the waves and buy upgrades.' },
    { title: 'Enemies', text: 'Crabble, Mutated Turtles & Crabs.' },
    { title: 'Health', text: 'Watch your health bar. Lose it all and you\'ll be eaten by the mutated sea creatures.' },
  ],

  // CONFIRM: tools and technologies
  tools: ['Godot Engine', 'GDScript', 'Android export', 'Git & GitHub', 'CapCut'],

  // CONFIRM: role and contributions
  role: 'Developer',
  contributions: [
    'Gameplay programming in GDScript',
    'Game design and level balancing',
    'Android build, testing and APK release',
    'Promotional video and portfolio showcase',
  ],
};
