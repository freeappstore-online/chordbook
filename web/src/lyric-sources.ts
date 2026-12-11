import { identity } from "./catalog";
import type { Song } from "./music";

// Public lyric pages individually checked on 2026-12-08. These are lookup
// starting points, independent of the chart's musical provenance. The agent
// must still open/read the page and verify the song and artist on each request.
const LYRIC_SOURCES: Readonly<Record<string, readonly string[]>> = {
  "the beatles:let it be": ["https://www.thebeatles.com/let-it-be-1"],
  "the beatles:hey jude": ["https://www.thebeatles.com/hey-jude"],
  "leonard cohen:hallelujah": ["https://tabs.ultimate-guitar.com/tab/leonard-cohen/hallelujah-chords-64977"],
};

export function lyricSourceHints(song: Pick<Song, "title" | "artist">): readonly string[] {
  return LYRIC_SOURCES[identity(song.title, song.artist)] ?? [];
}

// Pages to open in a new tab, copy and paste into Paste with AI (#97). Links
// only: the app fetches nothing from them.
export function lyricSearchLinks(song: Pick<Song, "title" | "artist">): { label: string; url: string }[] {
  const title = song.title.trim();
  if (!title) return [];
  const query = encodeURIComponent(`${title} ${song.artist.trim()}`.trim());
  return [
    ...lyricSourceHints(song).map(url => ({ label: new URL(url).hostname.replace(/^www\./, ""), url })),
    { label: "Musixmatch", url: `https://www.musixmatch.com/search?query=${query}` },
    { label: "Lyrics.com", url: `https://www.lyrics.com/serp.php?st=${query}` },
    { label: "Ultimate Guitar (chords)", url: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${query}` },
    { label: "Chordify", url: `https://chordify.net/search/${query}` },
    { label: "E-Chords", url: `https://www.e-chords.com/search-all/${query}` },
    { label: "Songsterr", url: `https://www.songsterr.com/?pattern=${query}` },
    { label: "Chordie", url: `https://www.chordie.com/results.php?q=${query}` },
    { label: "Web search", url: `https://duckduckgo.com/?q=${encodeURIComponent(`${title} ${song.artist.trim()} lyrics`.trim())}` },
  ];
}
