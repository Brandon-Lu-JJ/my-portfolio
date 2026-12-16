/**
 * Single source of truth for the Achievements section.
 *
 * To add an achievement:
 *   1. Drop the certificate image into  public/images/achievements/
 *   2. Add ONE entry to `entries` below (see the template at the bottom of the list).
 * Cards, the viewer, the collection panel, previous/next and the progress counter all
 * render from this list, sorted by `order`. No UI code needs to change.
 *
 * Image tips: JPG/PNG/WebP, long edge about 1600 to 2200 px, ideally under 500 KB.
 * `thumbnailImage` is optional; when omitted the certificate image is reused.
 * A missing or broken image never breaks the page: a marked placeholder is shown.
 */

import type { Palette } from '../types';

export const ACHIEVEMENT_IMAGE_DIR = '/images/achievements/';

export interface Achievement {
  id: string;
  title: string;
  /** Awarding or hosting organisation. */
  organisation: string;
  /**
   * Display date. Use an ISO date ('2025-11-08', '2025-11') for a formatted result,
   * or any text. Only put the precision you actually know, for example just '2025'.
   */
  date: string;
  year: number;
  category: string;
  description: string;
  contributions?: string[];
  /** File name inside public/images/achievements/, or a full path / URL. */
  certificateImage: string;
  thumbnailImage?: string;
  featured?: boolean;
  order: number;
  /** Optional accent colours, used for the placeholder artwork and the viewer glow. */
  palette?: Palette;
}

/* ------------------------------------------------------------------ */
/* Your achievements                                                   */
/* ------------------------------------------------------------------ */

const entries: Achievement[] = [
  {
    id: 'ach-1',
    title: '1st Place — 29th National SPM Bible Knowledge Quiz',
    organisation: 'Federation of Christian Schools Malaysia',
    date: '12 JULY 2025',
    year: 2025,
    category: 'Competition',
    description: 'Won 1st place in the National SPM Bible Knowledge Quiz.',
    certificateImage: 'spm-bible-quiz-1st-place.jpg',
    featured: true,
    order: 1,
    palette: ['#f7971e', '#ffd200'],
  },
  {
    id: 'ach-2',
    title: '5th UMPSA X HUAWEI GAMECENTER',
    organisation: 'UMPSA Hackathon',
    date: '2026-10-17',
    year: 2026,
    category: 'Hackathon',
    description: 'Participated in the 5th UMPSA X HUAWEI GAMECENTER Hackathon.',
    certificateImage: 'umpsa-huawei-gamecenter-hackathon.jpg',
    order: 2,
    palette: ['#00b4db', '#0083b0'],
  },
  {
    id: 'ach-3',
    title: 'How to Vibe Code like a UI/UX Designer',
    organisation: 'Sunway Tech Club',
    date: '2026-10-30',
    year: 2026,
    category: 'Workshop',
    description:
      'Learned about the basics of UI/UX design and how to vibe code like a UI/UX designer.',
    certificateImage: 'sunway-tech-club-vibe-code-ui-ux.jpg',
    order: 3,
    palette: ['#ff512f', '#dd2476'],
  },
  {
    id: 'ach-4',
    title: '12th IMU Science Discovery Challenge 2026',
    organisation: 'IMU University',
    date: '2026',
    year: 2026,
    category: 'Competition',
    description: 'Participated in National Level, Pre-University Level.',
    certificateImage: 'imu-science-discovery-challenge-2026.jpg',
    order: 4,
    palette: ['#56ab2f', '#a8e063'],
  },

  /* Template: copy, paste above this comment, then edit.
  {
    id: 'ach-5',                              // unique
    title: 'Name of the award or certificate',
    organisation: 'Who awarded it',
    date: '2026-03',                          // '2026-03-14', '2026-03' or '2026'
    year: 2026,
    category: 'Competition',                  // Competition, Hackathon, Workshop, Course ...
    description: 'One or two sentences.',
    contributions: ['What you did', 'Another contribution'],   // optional
    certificateImage: 'my-certificate.jpg',   // file in public/images/achievements/
    thumbnailImage: 'my-certificate-thumb.jpg', // optional
    featured: false,                          // optional
    order: 5,                                 // position in the list
  },
  */
];

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

export interface AchievementIssue {
  id: string;
  level: 'error' | 'warning';
  message: string;
}

export interface ValidationResult {
  achievements: Achievement[];
  issues: AchievementIssue[];
}

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

const isPalette = (value: unknown): value is Palette =>
  Array.isArray(value) && value.length === 2 && value.every(isText);

/** Bare file names live in the achievements image folder; paths and URLs are kept as given. */
export function resolveAchievementImage(path: string): string {
  const value = path.trim();
  if (!value) return '';
  if (/^(https?:)?\/\//.test(value) || value.startsWith('/') || value.startsWith('data:')) {
    return value;
  }
  return ACHIEVEMENT_IMAGE_DIR + value;
}

const REQUIRED_TEXT = ['title', 'organisation', 'date', 'category', 'description'] as const;

/**
 * Checks and normalises raw entries. Invalid entries (missing required fields or duplicate
 * ids) are skipped and reported; recoverable problems become warnings. Output is sorted by
 * `order`, with the original position breaking ties.
 */
export function validateAchievements(input: readonly unknown[]): ValidationResult {
  const issues: AchievementIssue[] = [];
  const seen = new Set<string>();
  const valid: { item: Achievement; index: number }[] = [];

  input.forEach((raw, index) => {
    const label = `entry #${index + 1}`;

    if (typeof raw !== 'object' || raw === null) {
      issues.push({ id: label, level: 'error', message: 'Not an object, skipped.' });
      return;
    }

    const entry = raw as Record<string, unknown>;

    if (!isText(entry.id)) {
      issues.push({ id: label, level: 'error', message: 'Missing "id", skipped.' });
      return;
    }

    const id = entry.id.trim();
    if (seen.has(id)) {
      issues.push({ id, level: 'error', message: `Duplicate id "${id}", skipped.` });
      return;
    }

    const missing = REQUIRED_TEXT.filter((field) => !isText(entry[field]));
    if (missing.length > 0) {
      issues.push({
        id,
        level: 'error',
        message: `Missing required field(s): ${missing.join(', ')}. Skipped.`,
      });
      return;
    }

    const date = (entry.date as string).trim();
    let year = entry.year;
    if (typeof year !== 'number' || !Number.isInteger(year)) {
      const fromDate = /^\d{4}/.exec(date)?.[0];
      if (!fromDate) {
        issues.push({ id, level: 'error', message: 'Invalid "year" and none found in "date". Skipped.' });
        return;
      }
      year = Number(fromDate);
      issues.push({ id, level: 'warning', message: `"year" invalid, using ${year} from "date".` });
    }

    let order = entry.order;
    if (typeof order !== 'number' || !Number.isFinite(order)) {
      order = 1000 + index;
      issues.push({ id, level: 'warning', message: '"order" missing or invalid, placed at the end.' });
    }

    let certificateImage = '';
    if (isText(entry.certificateImage)) {
      certificateImage = resolveAchievementImage(entry.certificateImage);
    } else {
      issues.push({ id, level: 'warning', message: 'No "certificateImage", placeholder shown.' });
    }

    let contributions: string[] | undefined;
    if (entry.contributions !== undefined) {
      if (Array.isArray(entry.contributions)) {
        const cleaned = entry.contributions.filter(isText).map((text) => text.trim());
        contributions = cleaned.length > 0 ? cleaned : undefined;
      } else {
        issues.push({ id, level: 'warning', message: '"contributions" must be a list of text, ignored.' });
      }
    }

    seen.add(id);
    valid.push({
      index,
      item: {
        id,
        title: (entry.title as string).trim(),
        organisation: (entry.organisation as string).trim(),
        date,
        year: year as number,
        category: (entry.category as string).trim(),
        description: (entry.description as string).trim(),
        contributions,
        certificateImage,
        thumbnailImage: isText(entry.thumbnailImage)
          ? resolveAchievementImage(entry.thumbnailImage)
          : undefined,
        featured: entry.featured === true ? true : undefined,
        order: order as number,
        palette: isPalette(entry.palette) ? entry.palette : undefined,
      },
    });
  });

  valid.sort((a, b) => a.item.order - b.item.order || a.index - b.index);
  return { achievements: valid.map(({ item }) => item), issues };
}

const result = validateAchievements(entries);

/** Validated, sorted achievements. Everything in the UI renders from this. */
export const achievements: Achievement[] = result.achievements;
export const achievementIssues: AchievementIssue[] = result.issues;

if (import.meta.env.DEV && achievementIssues.length > 0) {
  for (const issue of achievementIssues) {
    const log = issue.level === 'error' ? console.error : console.warn;
    log(`[achievements] ${issue.id}: ${issue.message}`);
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2025-11-08' becomes '8 Nov 2025', '2025-11' becomes 'Nov 2025'; anything else is shown as written. */
export function formatAchievementDate(date: string): string {
  const full = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (full) return `${Number(full[3])} ${MONTHS[Number(full[2]) - 1] ?? full[2]} ${full[1]}`;

  const month = /^(\d{4})-(\d{2})$/.exec(date);
  if (month) return `${MONTHS[Number(month[2]) - 1] ?? month[2]} ${month[1]}`;

  return date;
}

const FALLBACK_PALETTES: Palette[] = [
  ['#4568dc', '#b06ab3'],
  ['#00b4db', '#0083b0'],
  ['#56ab2f', '#a8e063'],
  ['#ff512f', '#dd2476'],
  ['#8e2de2', '#4a00e0'],
  ['#f7971e', '#ffd200'],
];

/** Stable accent colours for an achievement, from its palette or a hash of its id. */
export function getAchievementPalette(item: Pick<Achievement, 'id' | 'palette'>): Palette {
  if (item.palette) return item.palette;
  let hash = 0;
  for (const char of item.id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return FALLBACK_PALETTES[hash % FALLBACK_PALETTES.length];
}
