# Sound effects: credits and licences

Both sounds are by **Qvantor** on Freesound and are released under
**CC0 1.0 (public domain)**. No attribution is required; they are credited here anyway.
Licence text: https://creativecommons.org/publicdomain/zero/1.0/

| File | Used for | Source | Licence |
|---|---|---|---|
| `click.mp3` | Click/tap sound | "UI Click Soft Tap" by Qvantor, https://freesound.org/people/Qvantor/sounds/878237/ | CC0 1.0 |
| `entry.mp3` | Entry sound (once per visit) | "UI Toast Notification" by Qvantor, https://freesound.org/people/Qvantor/sounds/878254/ | CC0 1.0 |

## Processing

Freesound only serves the original WAVs to signed-in users, so the files were made from the
site's high-quality MP3 previews of the same CC0 sounds
(`https://cdn.freesound.org/previews/878/878237_19512113-hq.mp3` and `.../878254_19512113-hq.mp3`).
They were trimmed of leading silence, given a short fade-out, converted to mono and encoded as
96 kbps MP3 with ffmpeg (`click.mp3` ~3 KB, `entry.mp3` ~8 KB).

## How they are used

See `src/audio/sound.ts`. Sounds are skipped when the visitor prefers reduced motion, and a
mute toggle in the top bar saves its state in `localStorage`.
