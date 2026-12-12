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
