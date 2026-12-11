// A deploy replaces the hashed chunks, so a tab opened earlier cannot load a
// lazy screen any more (#99). Reload once to pick up the new build, unless
// unsaved work holds the PWA busy guard; never more than once in 30 s.
const KEY = "chordbook:chunk-reload";
const WINDOW_MS = 30_000;

export function handleChunkError(event: Event, reload: () => boolean, storage: Storage = sessionStorage, now = Date.now()) {
  const last = Number(storage.getItem(KEY) ?? 0);
  if (now - last < WINDOW_MS) return;
  storage.setItem(KEY, String(now));
  if (reload()) event.preventDefault();
  else storage.removeItem(KEY);
}
