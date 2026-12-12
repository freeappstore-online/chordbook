export const SHARPS = [
  "C",
  "C#",
  "D",
  "D#",
  "E",
  "F",
  "F#",
  "G",
  "G#",
  "A",
  "A#",
  "B",
];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const PITCH: Record<string, number> = {
  C: 0,
  "B#": 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  "E#": 5,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  Cb: 11,
};
const CHORD_TOKEN =
  /^[A-G][#b]?(?:maj|min|dim|aug|sus|add|m|M|\+|°)?\d*(?:(?:sus|add|maj|[#b+-])\d+|sus)*(?:\([^)]+\))?(?:\/[A-G][#b]?)?$/;
// Parentheses around an entire valid symbol mark an optional harmony. Inner
// parentheses such as C(add9) are chord extensions, not optional markers.
export function chordSymbol(chord: string) {
  const inner = chord.startsWith("(") && chord.endsWith(")") ? chord.slice(1, -1) : "";
  return inner && CHORD_TOKEN.test(inner)
    ? { name: inner, optional: true }
    : { name: chord, optional: false };
}
export const isChordToken = (chord: string) => CHORD_TOKEN.test(chordSymbol(chord).name);
// The pitch class and minor/major of a chord: what two charts of a song share
// when one writes G7 or G/B and the other G.
export function chordRoot(chord: string) {
  const [, root = "", minor] = chordSymbol(chord).name.match(/^([A-G][#b]?)(m(?!aj))?/) ?? [];
  return { pitch: PITCH[root] ?? -1, minor: !!minor };
}
export function transpose(chord: string, steps: number, flats = false): string {
  // No shift keeps the song's own spelling (Bb stays Bb). Any chord the
  // importer accepts is transposed, extended ones like Dm7b5 included.
  const symbol = chordSymbol(chord);
  if (steps % 12 === 0 || !CHORD_TOKEN.test(symbol.name)) return chord;
  const shown = symbol.name.replace(
    /(^|\/)([A-G](?:#|b)?)/g,
    (_, prefix: string, root: string) =>
      prefix +
      (flats ? FLATS : SHARPS)[(((PITCH[root] + steps) % 12) + 12) % 12],
  );
  return symbol.optional ? `(${shown})` : shown;
}
// Pitch class (0 = C) of a chord's bass note: the slash bass, else the root.
export function bassPitch(chord: string): number | undefined {
  const m = chordSymbol(chord).name.match(/^([A-G][#b]?)(?:[^/]*\/([A-G][#b]?))?/);
  return m ? PITCH[m[2] ?? m[1]] : undefined;
}
export function chordsIn(body: string): string[] {
  return [
    ...new Set(
      [...body.matchAll(/\[([^\]]+)\]/g)]
        .map((m) => chordSymbol(m[1]).name)
        .filter(isChordToken),
    ),
  ];
}
// Open-position guitar voicings, low E → high E. -1 is muted.
export const VOICINGS: Record<string, number[]> = {
  C: [-1, 3, 2, 0, 1, 0],
  D: [-1, -1, 0, 2, 3, 2],
  E: [0, 2, 2, 1, 0, 0],
  F: [1, 3, 3, 2, 1, 1],
  G: [3, 2, 0, 0, 0, 3],
  A: [-1, 0, 2, 2, 2, 0],
  B: [-1, 2, 4, 4, 4, 2],
  Am: [-1, 0, 2, 2, 1, 0],
  Em: [0, 2, 2, 0, 0, 0],
  Dm: [-1, -1, 0, 2, 3, 1],
  Bm: [-1, 2, 4, 4, 3, 2],
  C7: [-1, 3, 2, 3, 1, 0],
  D7: [-1, -1, 0, 2, 1, 2],
  E7: [0, 2, 0, 1, 0, 0],
  G7: [3, 2, 0, 0, 0, 1],
  A7: [-1, 0, 2, 0, 2, 0],
  B7: [-1, 2, 1, 2, 0, 2],
  Dsus4: [-1, -1, 0, 2, 3, 3],
  Cadd9: [-1, 3, 2, 0, 3, 3],
  Fmaj7: [-1, -1, 3, 2, 1, 0],
  "D/F#": [2, 0, 0, 2, 3, 2],
};
