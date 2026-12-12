import { getPreference, removePreference, setPreference } from "@freeappstore/sdk/persist";
import { CATALOG, catalogSong, identity } from "./catalog";
import { isChordToken, transpose } from "./chords";
import type { Song } from "./song";

// Find and add (#112): a song the user names, copied with its chords from a
// web page by their agent.
export interface SongName { title: string; artist: string }

// "Beatles" and "The Beatles" are one artist.
const nameKey = ({ title, artist }: SongName) => identity(title, artist.trim().replace(/^the\s+(?=\S)/i, ""));
export const sameName = (a: SongName, b: SongName) => nameKey(a) === nameKey(b);

// The song if it is here already: saved, or in the catalog with real content.
// A bare reference or chord palette in the catalog is still worth finding.
export function knownSong(songs: Song[], name: SongName): Song | undefined {
  const saved = songs.find((song) => sameName(song, name));
  if (saved) return saved;
  const entry = CATALOG.find((entry) => (entry.kind === "sheet" || entry.kind === "chart") && sameName(entry, name));
  return entry && catalogSong(entry);
}

// The chords a copied page shows: in brackets, or on a line made of chords.
export function pageChords(text: string): Set<string> {
  const found = new Set([...text.matchAll(/\[([^\]\s]+)\]/g)].map((match) => match[1]).filter(isChordToken));
  for (const line of text.split("\n")) {
    const tokens = line.split(/[\s|()]+/).filter(Boolean);
    const chords = tokens.filter(isChordToken);
    if (chords.length * 2 > tokens.length) chords.forEach((chord) => found.add(chord));
  }
  return found;
}
// Chords come from the page, never from a model's memory: others are dropped.
export function keepPageChords(body: string, page: string): string {
  const chords = pageChords(page);
  return body.replace(/\[([^\]]+)\]/g, (box, chord: string) => (chords.has(chord) ? box : ""));
}
export const bodyChords = (body: string) => new Set([...body.matchAll(/\[([^\]]+)\]/g)].map((match) => match[1]));

// "Capo 4th fret", "Capo: 2"; copied labels can run together ("Key: ECapo: 2").
export function pageCapo(text: string): number {
  const fret = Number(/capo\b[^\d\n]{0,12}\n?[^\d\n]{0,12}(\d{1,2})/i.exec(text)?.[1] ?? 0);
  return fret <= 12 ? fret : 0;
}

// Pages often name the sounding key; Chordbook's key is the one of the chord
// shapes, with the capo counted separately.
export function shapeKey(key: string, capo: number, chords: Set<string>): string {
  const shape = transpose(key, -capo);
  return !chords.has(key) && chords.has(shape) ? shape : key;
}

// The name being looked for, kept over a reload or a trip to connect an account.
const validName = (value: unknown): value is SongName => !!value && typeof value === "object" &&
  typeof (value as SongName).title === "string" && typeof (value as SongName).artist === "string";
export function wantedSong(): SongName | undefined {
  const stored = getPreference("chordbook", "find-song", validName);
  return stored.ok ? stored.value ?? undefined : undefined;
}
export function setWantedSong(name: SongName | null) {
  if (name) setPreference("chordbook", "find-song", name, validName);
  else removePreference("chordbook", "find-song");
}
export const findKey = (name: SongName, accountId?: string) =>
  `${encodeURIComponent(accountId ?? "")}:find:${encodeURIComponent(nameKey(name))}`;
