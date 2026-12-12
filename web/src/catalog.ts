import { CHARTS, type Chart } from "./charts";
import { CHORD_STARTERS } from "./chord-starters";
import { CATALOG_DATA } from "./catalog-data";
import { sheetGenre } from "./catalog-genres";
import { LIBRARY, POPULAR, popularStarter, type PopularSong } from "./library";
import { CONTRIBUTED } from "./contributed";
import { newSong, type Song } from "./song";
import { normalizeSearch, searchText } from "./song-names";
export type CatalogKind = "sheet" | "chart" | "starter" | "reference";
export interface CatalogEntry {
  id: string;
  title: string;
  artist: string;
  genre: string;
  kind: CatalogKind;
  song?: Song;
  starter?: PopularSong;
  chart?: Chart;
}
export function identity(title: string, artist: string) {
  return `${normalizeSearch(artist)}:${normalizeSearch(title)}`;
}
const palettes = CHORD_STARTERS.trim()
  .split("\n")
  .map((line) => {
    const [artist, title, key, chords] = line.split("|");
    return { artist, title, key, chords: chords.split(" "), capo: 0 };
  });
const modern: CatalogEntry[] = [];
const seen = new Set<string>();
for (const line of CATALOG_DATA.trim().split("\n")) {
  const [genre, artist, ...titles] = line.split("|");
  for (const title of titles) {
    const id = identity(title, artist);
    if (seen.has(id)) continue;
    seen.add(id);
    const starter =
      POPULAR.find((s) => identity(s.title, s.artist) === id) ??
      palettes.find((s) => identity(s.title, s.artist) === id);
    modern.push({
      id,
      title,
      artist,
      genre,
      kind: starter ? "starter" : "reference",
      starter,
    });
  }
}
for (const starter of POPULAR) {
  const id = identity(starter.title, starter.artist);
  if (!seen.has(id)) {
    seen.add(id);
    modern.unshift({
      id,
      title: starter.title,
      artist: starter.artist,
      genre: "Folk & acoustic",
      kind: "starter",
      starter,
    });
  }
}
// Charts people contributed for songs not listed above.
for (const { title, artist, genre } of CONTRIBUTED) {
  const id = identity(title, artist);
  if (seen.has(id)) continue;
  seen.add(id);
  modern.push({ id, title, artist, genre, kind: "reference" });
}
export const CHART_BY_ID = new Map(
  [...CONTRIBUTED, ...CHARTS].map((c) => [identity(c.title, c.artist), c]),
);
for (const entry of modern) {
  const chart = CHART_BY_ID.get(entry.id);
  if (chart) Object.assign(entry, { kind: "chart", chart });
}
export const CATALOG: CatalogEntry[] = [
  ...LIBRARY.map((song) => ({
    id: song.id,
    title: song.title,
    artist: song.artist,
    genre: sheetGenre(song.id),
    kind: "sheet" as const,
    song,
  })),
  ...modern,
];
export const GENRES = [...new Set(CATALOG.map((s) => s.genre))].sort();
const urlSlug = (id: string) =>
  id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const BY_ID = new Map(CATALOG.map((e) => [e.id, e]));
// A song's address (/song/<slug>): its catalog entry's, so a catalog song keeps
// its address once added to the library; otherwise its own id.
export function songSlug(song: Song) {
  const entry =
    BY_ID.get(song.id) ?? BY_ID.get(identity(song.title, song.artist));
  return urlSlug(entry?.id ?? song.id);
}
export function catalogBySlug(slug: string) {
  return CATALOG.find((e) => urlSlug(e.id) === slug);
}
const featured = new Set(POPULAR.map((s) => identity(s.title, s.artist)));
export function filterCatalog(
  query: string,
  genre: string,
  kind: CatalogKind | "all",
  sort: string,
): CatalogEntry[] {
  const terms = searchText(query).split(" ").filter(Boolean);
  const entries = CATALOG.filter(
    (s) =>
      (genre === "all" || s.genre === genre) &&
      (kind === "all" || s.kind === kind) &&
      terms.every((t) =>
        searchText(`${s.title} ${s.artist} ${s.genre}`).includes(t),
      ),
  );
  if (sort === "featured") {
    const order: CatalogKind[] = ["chart", "starter", "sheet", "reference"];
    const rank = (entry: CatalogEntry) =>
      featured.has(entry.id) ? 0 : 1 + order.indexOf(entry.kind);
    entries.sort((a, b) => rank(a) - rank(b));
  }
  if (sort === "title") entries.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "artist")
    entries.sort(
      (a, b) =>
        a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title),
    );
  return entries;
}
export function catalogSong(entry: CatalogEntry): Song {
  const labels = [entry.genre];
  if (entry.song) return { ...entry.song, labels };
  if (entry.chart)
    return {
      ...newSong(),
      title: entry.title,
      artist: entry.artist,
      key: entry.chart.key,
      capo: entry.chart.capo,
      bpm: entry.chart.bpm,
      body: entry.chart.body,
      kind: "chart",
      labels,
      note: entry.chart.note ?? "Practice chart: the song's sections and chords, bar by bar, with the first word of each lyric line as a cue (up to three for a section's first line), and in some charts the word each chord lands on. Key, capo and chords are practice settings and may differ from the recording. Paste or type the lyrics to sing along.",
    };
  if (entry.starter) return { ...popularStarter(entry.starter), labels };
  return {
    ...newSong(),
    title: entry.title,
    artist: entry.artist,
    kind: "original",
    labels,
    note: "Personal arrangement created from a song reference. The initial key is an editable starting point, not the recorded key.",
  };
}
// The practice chart for a song: its own body, or the catalog chart with the
// same title and artist (also after an AI merge made it a plain sheet).
export function songChart(song: Song) {
  return song.kind === "chart"
    ? song.body
    : CHART_BY_ID.get(identity(song.title, song.artist))?.body;
}
// Songs saved before labels existed get their catalog genre as a label.
export function withDefaultLabels(song: Song): Song {
  if (song.labels) return song;
  const id = identity(song.title, song.artist);
  const entry = BY_ID.get(song.id) ?? BY_ID.get(id);
  return { ...song, labels: entry ? [entry.genre] : [] };
}
