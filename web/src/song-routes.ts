import { catalogBySlug, catalogSong, identity, songSlug } from "./catalog";
import type { Song } from "./song";

// Each song has its own address, so a reload or a home-screen link opens it.
export const songRoute = (path: string) => path.match(/^\/song\/([^/?#]+)/)?.[1] ?? null;
// The library song or catalog preview a song address points at.
export function resolveSong(path: string, songs: Song[]) {
  const slug = songRoute(path);
  if (!slug) return null;
  const entry = catalogBySlug(slug);
  const saved = songs.find((s) => songSlug(s) === slug)
    ?? (entry && songs.find((s) => identity(s.title, s.artist) === identity(entry.title, entry.artist)));
  if (saved) return { saved, preview: null };
  return entry ? { saved: null, preview: catalogSong(entry) } : null;
}
// The SDK's Settings page lives at /settings; /profile is the old address.
export const isSettings = (href: string) => /^\/(settings|profile)(?:[?#]|$)/.test(href);
