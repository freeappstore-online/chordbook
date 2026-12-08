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
