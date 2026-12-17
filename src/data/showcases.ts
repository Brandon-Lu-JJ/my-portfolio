import { tidalTrashClash, type Game } from './game';

/**
 * The slides of the "Featured Projects" carousel, in display order.
 *
 * Add a project:
 *   1. Describe it like Tidal Trash Clash in ./game.ts (or a new file with the same `Game` shape).
 *   2. Put its files in /public (video, poster, cover) and host the APK, then point `media` at them.
 *   3. Replace a placeholder below with `{ kind: 'game', id: game.id, game }`.
 *
 * Add or remove "Coming soon" slots by adding or deleting `{ kind: 'coming-soon', id }` lines.
 * Ids only need to be unique.
 */
export type Showcase =
  | { kind: 'game'; id: string; game: Game }
  | { kind: 'coming-soon'; id: string };

export const showcases: Showcase[] = [
  { kind: 'game', id: tidalTrashClash.id, game: tidalTrashClash },
  { kind: 'coming-soon', id: 'coming-soon-1' },
  { kind: 'coming-soon', id: 'coming-soon-2' },
];
