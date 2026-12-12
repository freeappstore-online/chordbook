import { identity, normalizeSearch, songSlug } from "./catalog";
import type { Song } from "./music";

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
export function collectionChange(songs: Song[], candidate: Song, action: "library" | "setlist" | "remove-setlist") {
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
