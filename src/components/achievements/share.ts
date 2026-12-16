import type { Achievement } from '../../data/achievements';

export const ACHIEVEMENT_HASH_KEY = 'achievement';

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export function achievementUrl(id: string): string {
  const url = new URL(window.location.href);
  url.hash = `${ACHIEVEMENT_HASH_KEY}=${encodeURIComponent(id)}`;
  return url.toString();
}

export function readAchievementIdFromHash(): string | null {
  const match = window.location.hash.match(new RegExp(`^#${ACHIEVEMENT_HASH_KEY}=(.+)$`));
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

/** Keeps the address bar in sync so any open achievement can be linked to directly. */
export function writeAchievementHash(id: string | null): void {
  const url = new URL(window.location.href);
  url.hash = id ? `${ACHIEVEMENT_HASH_KEY}=${encodeURIComponent(id)}` : '';
  window.history.replaceState(window.history.state, '', url);
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path (e.g. insecure context or denied permission).
  }

  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  (document.querySelector('dialog[open]') ?? document.body).appendChild(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

/** Uses the native share sheet when available, otherwise copies the link. */
export async function shareAchievement(item: Achievement): Promise<ShareResult> {
  const data: ShareData = {
    title: item.title,
    text: `${item.title} — ${item.organisation} (${item.year})`,
    url: achievementUrl(item.id),
  };

  if (typeof navigator.share === 'function' && (!navigator.canShare || navigator.canShare(data))) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }

  return (await copyToClipboard(data.url!)) ? 'copied' : 'failed';
}
