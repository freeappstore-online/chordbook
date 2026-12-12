import { identity, songSlug } from "./catalog";
import { normalizeSearch } from "./song-names";
import type { Song } from "./song";

export type CollectionChange = "library" | "setlist" | "remove-setlist";
export function collectionMember(songs: Song[], candidate: Song): Song | undefined {
  return songs.find((song) => song.id === candidate.id)
    ?? songs.find((song) => songSlug(song) === songSlug(candidate))
    // A new song has no title yet: it is not the same song as any other.
    ?? (normalizeSearch(candidate.title)
      ? songs.find((song) => identity(song.title, song.artist) === identity(candidate.title, candidate.artist))
      : undefined);
}

// Adding a catalog preview must never replace a personal arrangement already
// saved under a different id. Setlist membership remains the existing favorite
// flag, preserving old libraries and their play order.
export function collectionChange(songs: Song[], candidate: Song, action: CollectionChange) {
  const existing = collectionMember(songs, candidate);
  if (action === "remove-setlist" && !existing)
    return { songs, song: candidate, added: false, changed: false };
  const wanted = action === "library" ? existing?.favorite ?? false : action === "setlist";
  const song = existing
    ? existing.favorite === wanted ? existing : { ...existing, favorite: wanted }
    : { ...candidate, favorite: wanted };
  return {
    songs: existing
      ? song === existing ? songs : songs.map((item) => item === existing ? song : item)
      : [...songs, song],
    song,
    added: !existing,
    changed: song !== existing,
  };
}

// What a user is told after a collection change.
export function collectionMessage(action: CollectionChange, { song, added }: { song: Song; added: boolean }) {
  if (action === "remove-setlist") return "Removed from My setlist. The song is still in My library.";
  const content = song.kind === "chart" ? "Chord chart" : song.kind === "starter" ? "Chord starter" : "Song";
  if (action === "setlist")
    return added ? `${content} added to My setlist and saved to My library.` : `${content} added to My setlist. Already saved in My library.`;
  return added ? `${content} saved to My library on this device.` : `${content} is already in My library.`;
}

// Puts a reviewed AI import into the library. baseline is the library copy the
// import started from: if that copy changed since, only "replace" saves over it (#98).
export function mergeImport(songs: Song[], next: Song, baseline: Song | undefined, replace: boolean) {
  const existing = collectionMember(songs, baseline ?? next);
  const changed = baseline
    ? !existing ? ["missing"] : (["id", "body", "key", "bpm"] as const).filter((field) => existing[field] !== baseline[field])
    : existing ? ["added"] : [];
  if (changed.length && !replace) return { changed };
  const song: Song = { ...(existing ?? next), title: next.title.trim(), artist: next.artist.trim(),
    body: next.body, key: next.key, bpm: next.bpm, kind: next.kind, note: next.note };
  return { song, songs: existing ? songs.map((item) => (item.id === existing.id ? song : item)) : [...songs, song] };
}
