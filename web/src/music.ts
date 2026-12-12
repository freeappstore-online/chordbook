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
const SECTION_DIRECTIVE =
  /^\s*\{(section|start_of_chorus|soc|chorus|start_of_verse|sov|start_of_bridge|sob)(?:[:\s]\s*(.*?))?\}\s*$/i;
// The heading a section directive shows: its label, else its own kind.
export function sectionName(line: string): string | undefined {
  const m = line.match(SECTION_DIRECTIVE);
  if (!m) return;
  const kind = m[1].toLowerCase();
  return m[2] || (/verse|sov/.test(kind) ? "Verse" : /bridge|sob/.test(kind) ? "Bridge" : /chorus|soc/.test(kind) ? "Chorus" : "Section");
}
// The text of a {comment: ...} or {c: ...} line.
export const commentText = (line: string) =>
  line.match(/^\s*\{(?:comment|c)(?::|\s)\s*(.*?)\}\s*$/i)?.[1];
export interface Piece {
  chord: string;
  text: string;
}
export function parseLine(line: string): Piece[] {
  const parts: Piece[] = [];
  let cursor = 0;
  let chord = "";
  for (const match of line.matchAll(/\[([^\]]+)\]/g)) {
    parts.push({ chord, text: line.slice(cursor, match.index) });
    chord = match[1];
    cursor = match.index! + match[0].length;
  }
  parts.push({ chord, text: line.slice(cursor) });
  return parts.filter((p) => p.chord || p.text);
}
// A chart bar line: "| [C] [G] | [Am] |". Chords in one bar share its beats.
// Words before the first "|" are a lead-in: what's sung before the first
// chord, "When I | [C] find [G] times |".
export const BAR_LINE = /^[^[|]*\|\s*\[/;
export const leadIn = (line: string) => line.slice(0, line.indexOf("|")).trim();
const TIME_LINE = /^\{time:\s*(\d+)\s*\/\s*(\d+)\s*\}\s*$/i;
// A "{time: n/d}" line: its beats per bar and its label, else undefined.
export function meterOf(line: string) {
  const m = line.trim().match(TIME_LINE);
  const beats = Number(m?.[1]);
  return m && beats >= 2 && beats <= 12
    ? { beats, label: `${m[1]}/${m[2]}` }
    : undefined;
}
// The song's first meter; a later {time:} line changes it from there on.
export function initialMeter(body: string) {
  for (const line of body.split("\n")) {
    const meter = meterOf(line);
    if (meter) return meter;
  }
  return { beats: 4, label: "4/4" };
}
export function beatsPerBar(body: string): number {
  return initialMeter(body).beats;
}
// Optional durations for the chords on the following lyric line. Keeping these
// outside [chord] tokens preserves ordinary ChordPro transpose/import/export.
function lyricBeats(line: string): number[] | undefined {
  const match = line.trim().match(/^\{beats:\s*([\d,\s]+)\}$/i);
  if (!match) return;
  const beats = match[1].trim().split(/[\s,]+/).map(Number);
  return beats.every((n) => Number.isInteger(n) && n >= 1 && n <= 12)
    ? beats : undefined;
}
// Chords in sheet order with how many beats each lasts. Lyric chords last one
// bar unless a matching {beats:} directive supplies durations. Bar charts split
// each bar between its chords. "first" marks a chord that starts a bar.
export function chordTimeline(body: string) {
  let meter = initialMeter(body);
  let position = 0, durations: number[] | undefined;
  const out: { chord: string; beats: number; first: boolean; meter: string; barBeat?: number }[] = [];
  for (const line of body.split("\n")) {
    const nextMeter = meterOf(line);
    if (nextMeter && nextMeter.label !== meter.label) position = 0;
    meter = nextMeter ?? meter;
    const bar = meter.beats;
    const pickup = line.trim().match(/^\{pickup:\s*(\d+)\}$/i);
    if (pickup && +pickup[1] > 0 && +pickup[1] < bar)
      position = bar - +pickup[1];
    if (/^\s*\{beats:/i.test(line)) {
      durations = lyricBeats(line);
      continue;
    }
    if (line.trim().startsWith("{")) continue;
    if (!BAR_LINE.test(line)) {
      const chords = [...line.matchAll(/\[([^\]]+)\]/g)];
      const timing = durations?.length === chords.length ? durations : undefined;
      durations = undefined;
      chords.forEach((m, i) => {
        const beats = timing?.[i] ?? bar;
        out.push({ chord: m[1], beats, first: timing ? position === 0 : true,
          meter: meter.label, ...(timing ? { barBeat: position } : {}) });
        position = (position + beats) % bar;
      });
      continue;
    }
    const row = bars(line);
    const count = row.reduce((n, { chords }) => n + chords.length, 0);
    const timing = durations?.length === count ? durations : undefined;
    durations = undefined;
    let timedIndex = 0;
    for (const { chords } of row) {
      const each = Math.max(1, Math.floor(bar / chords.length));
      chords.forEach((chord, i) => {
        const beats = timing?.[timedIndex++] ?? (i === chords.length - 1
              ? Math.max(1, bar - each * (chords.length - 1))
              : each);
        out.push({ chord, beats, first: timing ? position === 0 : i === 0,
          meter: meter.label, ...(timing ? { barBeat: position } : {}) });
        position = (position + beats) % bar;
      });
      if (!timing) position = 0;
    }
  }
  return out;
}
// A counting group must fit every chord and musical boundary exactly. There is
// no rounding: a passing chord or pickup can prevent a coarser grouping.
export function safePulseGroups(body: string, timeline = chordTimeline(body)): number[] {
  if (!timeline.length) return [1];
  const boundaries = timeline.flatMap(({ beats, meter, barBeat }) =>
    [beats, Number(meter.split("/")[0]), barBeat ?? 0]);
  let meter = initialMeter(body);
  for (const line of body.split("\n")) {
    meter = meterOf(line) ?? meter;
    const pickup = line.trim().match(/^\{pickup:\s*(\d+)\}$/i);
    if (pickup && +pickup[1] > 0 && +pickup[1] < meter.beats)
      boundaries.push(+pickup[1], meter.beats - +pickup[1]);
  }
  return Array.from({ length: 12 }, (_, n) => n + 1).filter((group) =>
    boundaries.every((value) => Number.isInteger(value) && value % group === 0));
}
// Portable display unit; tempo and durations stay in the original tick clock.
export function ticksPerPulse(body: string, timeline = chordTimeline(body)): number {
  const group = Number(body.match(/^\s*\{pulse:\s*(\d+)\s*\}\s*$/im)?.[1]);
  return safePulseGroups(body, timeline).includes(group) ? group : 1;
}
export function countingPulse(body: string, preferred?: number, timeline = chordTimeline(body)): number {
  return preferred !== undefined && safePulseGroups(body, timeline).includes(preferred)
    ? preferred : ticksPerPulse(body, timeline);
}
export function countUnit(body: string, group = ticksPerPulse(body)): string {
  const denominators = new Set(chordTimeline(body).map(({ meter }) => Number(meter.split("/")[1])));
  const denominator = denominators.size === 1 ? [...denominators][0] : Number(initialMeter(body).label.split("/")[1]);
  if (denominators.size > 1) return `${group} clock tick${group === 1 ? "" : "s"}`;
  const units: Record<string, string> = {
    "8:1": "eighth-note", "8:2": "quarter-note", "8:3": "dotted-quarter", "8:4": "half-note", "8:6": "dotted-half", "8:8": "whole-note", "8:12": "dotted-whole",
    "4:1": "quarter-note", "4:2": "half-note", "4:3": "dotted-half", "4:4": "whole-note",
    "2:1": "half-note", "2:2": "whole-note", "2:3": "dotted-whole",
  };
  return units[`${denominator}:${group}`] ?? `${group} clock ticks`;
}
// Only the displayed/exported copy gets this override; personal text is intact.
export function withCountingPulse(body: string, preferred?: number): string {
  const pulse = countingPulse(body, preferred);
  if (pulse === ticksPerPulse(body)) return body;
  return `{pulse: ${pulse}}\n{comment: Counting unit: one dot and metronome click = ${pulse} original ${countUnit(body, 1)} tick${pulse === 1 ? "" : "s"}. Displayed BPM is ChordPro tempo divided by ${pulse}; meter and chord durations are unchanged.}\n${body.replace(/^\s*\{pulse:\s*[^}]*\}\s*\n?/gim, "")}`;
}
// Each non-empty bar on a bar line: its chords, each with the word (if any)
// after it that the chord lands on: "| [C] find [G] times | [Am] |".
export function bars(line: string): { chords: string[]; words: string[] }[] {
  return line
    .split("|")
    .slice(1)
    .map((bar) => {
      const beats = [...bar.matchAll(/\[([^\]]+)\]([^[]*)/g)];
      return {
        chords: beats.map((m) => m[1]),
        words: beats.map((m) => m[2].trim()),
      };
    })
    .filter((bar) => bar.chords.length > 0);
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
// A body with nothing but {directive} lines, such as a new song's empty verse.
export function isEmptyBody(body: string) {
  return !body.replace(/^\s*\{[^}]*\}\s*$/gm, "").trim();
}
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
export function toChordPro(song: Song) {
  return `{title: ${song.title}}\n{artist: ${song.artist}}\n{key: ${song.key}}\n{capo: ${song.capo}}\n{tempo: ${song.bpm}}\n\n${song.body}`;
}
const FILLER = /^(?:\|+|-+|%|\(?x\d+\)?|N\.?C\.?)$/i;
const SECTION =
  /^(?:\[([^\]]+)\]|((?:intro|verse|pre-?chorus|chorus|bridge|outro|solo|instrumental|interlude|refrain)(?: ?\d+)?):?)$/i;
const isChordLine = (line: string) => {
  const tokens = line.trim().split(/\s+/);
  return (
    tokens.some(isChordToken) &&
    tokens.every((t) => isChordToken(t) || FILLER.test(t))
  );
};
// Chord sites put chords on their own line above the lyric. Fold each chord
// line into the lyric below it; text that is already ChordPro passes through.
export function inlineChords(text: string, sections = true): string {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const section = line.trim().match(SECTION);
    const label = section?.[1] ?? section?.[2];
    if (sections && label && !isChordToken(label) && !FILLER.test(label)) {
      out.push(`{section: ${label}}`);
      continue;
    }
    if (!isChordLine(line)) {
      out.push(line);
      continue;
    }
    const next = lines[i + 1];
    if (
      !next?.trim() ||
      /[[{]/.test(next) ||
      isChordLine(next) ||
      SECTION.test(next.trim())
    ) {
      out.push(
        line.replace(/\S+/g, (t) => (isChordToken(t) ? `[${t}]` : t)),
      );
      continue;
    }
    let lyric = next.padEnd(line.length);
    for (const m of [...line.matchAll(/\S+/g)].reverse())
      if (isChordToken(m[0]))
        lyric = `${lyric.slice(0, m.index)}[${m[0]}]${lyric.slice(m.index)}`;
    out.push(lyric.trimEnd());
    i++;
  }
  return out.join("\n");
}
export function fromChordPro(text: string): Song {
  if (text.length > 200000)
    throw new Error("Please use a file smaller than 200 KB.");
  const song = newSong();
  song.title = "Imported song";
  // In a ChordPro file sections are {section} directives, so a lyric line
  // that reads "Intro" or "Chorus" stays a lyric line.
  const chordPro = /^\s*\{[a-z_]+\s*:/im.test(text);
  song.body = inlineChords(chordPro ? text.replace(/^#.*\r?\n?/gm, "") : text, !chordPro)
    .replace(
      /\{(title|t|artist|subtitle|st|key|capo|tempo):\s*([^}]*)\}/gi,
      (_, tag: string, value: string) => {
        const k = tag.toLowerCase();
        value = value.trim();
        if (["title", "t"].includes(k)) song.title = value;
        if (["artist", "subtitle", "st"].includes(k)) song.artist = value;
        if (k === "key" && KEY_RE.test(value)) song.key = value;
        if (k === "capo" && /^\d+$/.test(value) && +value <= 12)
          song.capo = +value;
        // A song exported while slowed down or sped up can be outside the range.
        if (k === "tempo" && +value > 0) song.bpm = Math.min(240, Math.max(30, +value));
        return "";
      },
    )
    .trim();
  return song;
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
