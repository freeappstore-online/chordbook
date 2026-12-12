import { chordRoot, isChordToken } from "./chords";
import { blankChords, isChordLine } from "./chordpro";

// A chord page already shows the word under every chord. Where its chords match
// the chart's, the positions are read from the page instead of left to the AI,
// whose placement still says which part of the page each section is (#119).

interface PageChord { at: number; chord: string }
const LETTER = /[\p{L}\p{N}'’]/u;

// The source offset each page chord sounds on: the word under it, or the end of
// its lyric line. Pages set chords loosely, so a chord stays inside a word only
// when an earlier one already has its start (Hallelu-[G]u-[C]jah).
export function pageChords(text: string): PageChord[] {
  const out: PageChord[] = [], lines = text.split("\n"), lyrics = blankChords(text).split("\n");
  let start = 0;
  for (let i = 0; i < lines.length; start += lines[i++].length + 1) {
    const line = lines[i], below = lyrics[i + 1] ?? "";
    if (!isChordLine(line)) {
      if (/^\s*\[[^\]]+\]\s*$/.test(line)) continue;
      for (const mark of line.matchAll(/\[([^\]\s]+)\]/g)) if (isChordToken(mark[1])) {
        const after = start + mark.index! + mark[0].length;
        out.push({ chord: mark[1], at: after + (lyrics[i].slice(mark.index! + mark[0].length).match(/^\s+(?=\S)/)?.[0].length ?? 0) });
      }
      continue;
    }
    const lyricStart = start + line.length + 1, end = below.trimEnd().length;
    for (const token of line.matchAll(/\S+/g)) {
      if (!isChordToken(token[0])) continue;
      let at = token.index!;
      if (!end) { out.push({ chord: token[0], at: start + at }); continue; }
      if (at >= end) at = end;
      else if (LETTER.test(below[at])) {
        let first = at;
        while (first > 0 && /\S/.test(below[first - 1])) first--;
        if ((out[out.length - 1]?.at ?? -1) < lyricStart + first) at = first;
      } else {
        while (at < end && !LETTER.test(below[at])) at++;
        while (at < end && at > token.index! && /\S/.test(below[at - 1])) at--;
      }
      out.push({ chord: token[0], at: lyricStart + at });
    }
  }
  return out;
}

export interface PlacedEvent { chord: string; section: number; from: number; to: number }

// The source pieces [from, to) under each event, and the events the page itself
// placed. Events the page does not settle keep the AI's range.
export interface PagePlacement { pieces: [number, number][][]; paged: Set<number> }
export function placeFromPage(events: PlacedEvent[], text: string): PagePlacement {
  const lyrics = blankChords(text), page = pageChords(text);
  const asPlaced = { pieces: events.map(({ from, to }): [number, number][] => [[from, to]]), paged: new Set<number>() };
  if (!page.length) return asPlaced;

  // The AI's ranges in song order are the sung text; repeats read the page again.
  const runs: { from: number; to: number; at: number }[] = [];
  const old: number[] = [];
  let length = 0;
  for (const { from, to } of events) {
    const run = runs[runs.length - 1];
    if (from === to) { old.push(length); continue; }
    if (run && from >= run.to && !lyrics.slice(run.to, from).trim()) { length += from - run.to; old.push(length); length += to - from; run.to = to; }
    else { old.push(length); runs.push({ from, to, at: length }); length += to - from; }
  }
  const chords = runs.flatMap(run => page
    .filter(({ at }) => at >= run.from && (at < run.to || (at === run.to && /\S/.test(lyrics[at - 1] ?? "") && !/\S/.test(lyrics[at] ?? ""))))
    .map(({ chord, at }) => ({ chord: chordRoot(chord), at: run.at + at - run.from })));
  const stream = runs.map(run => lyrics.slice(run.from, run.to)).join("");
  const wordsBefore: number[] = [0];
  for (let i = 0; i < stream.length; i++) wordsBefore.push(wordsBefore[i] + (/\S/.test(stream[i]) && !/\S/.test(stream[i - 1] ?? " ") ? 1 : 0));

  const sung = new Set(events.filter(({ from, to }) => lyrics.slice(from, to).trim()).map(({ section }) => section));
  const roots = events.map(({ chord }) => chordRoot(chord));
  let best = { score: 0, pairs: new Map<number, number>() };
  for (let shift = 0; shift < 12; shift++) {
    // Longest run of equal chords in order; nearer to the AI's placement wins.
    const score = Array.from({ length: events.length + 1 }, () => new Float64Array(chords.length + 1));
    const value = (i: number, j: number) => {
      const a = roots[i], b = chords[j].chord;
      if (!sung.has(events[i].section) || a.minor !== b.minor || a.pitch !== (b.pitch + shift) % 12) return 0;
      const away = Math.abs(wordsBefore[old[i]] - wordsBefore[chords[j].at]);
      return away > 12 ? 0 : 1 - away / 100;
    };
    for (let i = events.length - 1; i >= 0; i--) for (let j = chords.length - 1; j >= 0; j--) {
      const own = value(i, j);
      score[i][j] = Math.max(score[i + 1][j], score[i][j + 1], own ? own + score[i + 1][j + 1] : 0);
    }
    if (score[0][0] <= best.score) continue;
    const pairs = new Map<number, number>();
    for (let i = 0, j = 0; i < events.length && j < chords.length;) {
      const own = value(i, j);
      if (own && score[i][j] === own + score[i + 1][j + 1]) pairs.set(i++, j++);
      else if (score[i][j] === score[i + 1][j]) i++;
      else j++;
    }
    best = { score: score[0][0], pairs };
  }

  // Use a section only when the page really has its chords.
  const { pairs } = best;
  for (const section of sung) {
    const ids = events.flatMap((event, id) => event.section === section ? [id] : []);
    const changes = ids.filter(id => id === ids[0] || events[id].chord !== events[id - 1].chord);
    if (changes.filter(id => pairs.has(id)).length < changes.length * 0.75) for (const id of ids) pairs.delete(id);
  }
  if (!pairs.size) return asPlaced;

  // A chord the page does not show keeps the AI's place between its neighbours.
  const at = [...old];
  let upper = length;
  for (let id = at.length - 1; id >= 0; id--) at[id] = upper = pairs.has(id) ? chords[pairs.get(id)!].at : Math.min(upper, at[id]);
  for (let id = 1; id < at.length; id++) at[id] = Math.max(at[id], at[id - 1]);
  at[0] = 0;
  return { paged: new Set(pairs.keys()), pieces: at.map((from, id) => {
    const to = at[id + 1] ?? length;
    return runs.flatMap((run): [number, number][] => {
      const a = Math.max(from, run.at), b = Math.min(to, run.at + run.to - run.from);
      return a < b ? [[run.from + a - run.at, run.from + b - run.at]] : [];
    });
  }) };
}
