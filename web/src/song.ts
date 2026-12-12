export interface Song {
  id: string;
  title: string;
  artist: string;
  key: string;
  capo: number;
  bpm: number;
  body: string;
  favorite: boolean;
  kind: "original" | "traditional" | "starter" | "chart";
  note?: string;
  // Semitones this song is transposed by when shown.
  shift?: number;
  // Labels used to group and filter songs (genre by default).
  labels?: string[];
}
// A song key such as G, F#m or Bb, and the longest song body.
export const KEY_RE = /^[A-G](?:#|b)?m?$/;
export const MAX_BODY = 199999;
export function newSong(): Song {
  return {
    id: crypto.randomUUID(),
    title: "",
    artist: "",
    key: "C",
    capo: 0,
    bpm: 90,
    body: "{section: Verse 1}\n",
    favorite: false,
    kind: "original",
  };
}
export function validSongs(value: unknown): value is Song[] {
  return (
    Array.isArray(value) &&
    value.length <= 1000 &&
    value.every(
      (s) =>
        s &&
        typeof s.id === "string" &&
        typeof s.title === "string" &&
        typeof s.artist === "string" &&
        typeof s.body === "string" &&
        s.body.length <= MAX_BODY &&
        typeof s.key === "string" &&
        KEY_RE.test(s.key) &&
        Number.isInteger(s.capo) &&
        s.capo >= 0 &&
        s.capo <= 12 &&
        Number.isFinite(s.bpm) &&
        s.bpm >= 30 &&
        s.bpm <= 240 &&
        typeof s.favorite === "boolean" &&
        ["original", "traditional", "starter", "chart"].includes(s.kind) &&
        (s.shift === undefined ||
          (Number.isInteger(s.shift) && Math.abs(s.shift) < 12)) &&
        (s.labels === undefined ||
          (Array.isArray(s.labels) &&
            s.labels.length <= 20 &&
            s.labels.every(
              (l: unknown) => typeof l === "string" && l.length <= 40,
            ))),
    )
  );
}
