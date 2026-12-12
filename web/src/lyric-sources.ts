import { identity } from "./catalog";
import type { Song } from "./song";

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

// Words of a title or name, accents and apostrophes dropped (AC/DC → AC DC).
const words = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’′`]/g, "")
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const lower = (text: string) => words(text).map(word => word.toLowerCase());

// Lyric pages to open directly, best first (#101). Checked 2026-12-11 against
// the agent's lookup history and direct requests for five songs: AZLyrics song
// pages load (its search redirect is what blocks), Songfacts pages load and
// are licensed, Musixmatch loads in a real browser. The address rules are the
// sites' own: AZLyrics drops a leading "The".
export function lyricPages(song: Pick<Song, "title" | "artist">): { label: string; url: string }[] {
  const title = lower(song.title), artist = lower(song.artist);
  if (!title.length || !artist.length) return [];
  const azArtist = artist[0] === "the" && artist.length > 1 ? artist.slice(1) : artist;
  return [
    ...lyricSourceHints(song).map(url => ({ label: new URL(url).hostname.replace(/^www\./, ""), url })),
    { label: "AZLyrics", url: `https://www.azlyrics.com/lyrics/${azArtist.join("")}/${title.join("")}.html` },
    { label: "Songfacts", url: `https://www.songfacts.com/lyrics/${artist.join("-")}/${title.join("-")}` },
    { label: "Musixmatch", url: `https://www.musixmatch.com/lyrics/${words(song.artist).join("-")}/${words(song.title).join("-")}` },
  ];
}

// Searches whose result pages show chords above the lyrics, best first (#112).
// Checked 2026-12-12: both load for an automated visitor and keep the layout.
export function chordSearches(song: Pick<Song, "title" | "artist">): string[] {
  const title = encodeURIComponent(song.title.trim());
  return [
    `https://www.ultimate-guitar.com/search.php?search_type=title&value=${title}`,
    `https://www.guitaretab.com/fetch/?type=tab&query=${title}`,
  ];
}
// Chord sites that refused every automated visit.
export const AVOID_CHORD_SITES = ["chordify.net", "songsterr.com", "cifraclub.com", "azchords.com", "e-chords.com"];

// Sites that answered every agent visit with a bot check, or no longer exist.
export const AVOID_LYRIC_SITES = ["genius.com", "songlyrics.com", "letras.com", "lyricstranslate.com", "e-chords.com", "lyrics.fandom.com"];

// Pages to open in a new tab, copy and paste into Paste with AI (#97). Links
// only: the app fetches nothing from them.
export function lyricSearchLinks(song: Pick<Song, "title" | "artist">): { label: string; url: string }[] {
  const title = song.title.trim();
  if (!title) return [];
  const query = encodeURIComponent(`${title} ${song.artist.trim()}`.trim());
  return [
    ...(lyricPages(song).length ? lyricPages(song) : lyricSourceHints(song).map(url => ({ label: new URL(url).hostname.replace(/^www\./, ""), url }))),
    { label: "Lyrics.com", url: `https://www.lyrics.com/serp.php?st=${query}` },
    { label: "Ultimate Guitar (chords)", url: `https://www.ultimate-guitar.com/search.php?search_type=title&value=${query}` },
    { label: "Chordify", url: `https://chordify.net/search/${query}` },
    { label: "E-Chords", url: `https://www.e-chords.com/search-all/${query}` },
    { label: "Songsterr", url: `https://www.songsterr.com/?pattern=${query}` },
    { label: "Chordie", url: `https://www.chordie.com/results.php?q=${query}` },
    { label: "Web search", url: `https://duckduckgo.com/?q=${encodeURIComponent(`${title} ${song.artist.trim()} lyrics`.trim())}` },
  ];
}
