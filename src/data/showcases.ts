import { aiResumeRoaster } from './aiResumeRoaster';
import { docChat } from './docChat';
import { tidalTrashClash, type Game } from './game';
import { newslify } from './newslify';
import { roadToDoomsday, type WebsiteProject } from './roadToDoomsday';

/**
 * The slides of the "Featured Projects" carousel, in display order.
 *
 * Add a project:
 *   1. Describe it like Tidal Trash Clash in ./game.ts (or a new file with the same `Game` shape),
 *      or like Road to Doomsday in ./roadToDoomsday.ts and Newslify in ./newslify.ts for a website.
 *   2. Put its files in /public (video, poster, cover, screenshots) and host the APK, then point `media` at them.
 *   3. Replace a placeholder below with `{ kind: 'game', id: game.id, game }` or
 *      `{ kind: 'website', id: site.id, site }`.
 *
 * Add or remove "Coming soon" slots by adding or deleting `{ kind: 'coming-soon', id }` lines.
 * Ids only need to be unique.
 */
export type Showcase =
  | { kind: 'game'; id: string; game: Game }
  | { kind: 'website'; id: string; site: WebsiteProject }
  | { kind: 'coming-soon'; id: string };

export const showcases: Showcase[] = [
  { kind: 'game', id: tidalTrashClash.id, game: tidalTrashClash },
  { kind: 'website', id: roadToDoomsday.id, site: roadToDoomsday },
  { kind: 'website', id: newslify.id, site: newslify },
  { kind: 'website', id: aiResumeRoaster.id, site: aiResumeRoaster },
  { kind: 'website', id: docChat.id, site: docChat },
];
