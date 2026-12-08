import { preserveChartTiming } from "./ai-chart";
import { chordTimeline } from "./music";

export interface ReviewOccurrence { id: number; chord: string; text: string; section: string }
export interface LyricReview {
  reference: string;
  leading: string;
  occurrences: ReviewOccurrence[];
  directives: { at: number; line: string }[];
}

// The review edits words, never chord tokens or timing. Keep the initial clock
// as the reference even after a user changes lyric line breaks or boundaries.
export function readLyricReview(body: string): LyricReview {
  if (!chordTimeline(body).length)
    return { reference: body, leading: body, occurrences: [], directives: [] };
  const timed = preserveChartTiming(body, body);
  const reference = preserveChartTiming(timed.split("\n").map(line =>
    line.trim().startsWith("{") ? line : line.replace(/\|/g, "")).join("\n"), body);
  const review: LyricReview = { reference, leading: "", occurrences: [], directives: [] };
  let section = "";
  const append = (text: string) => {
    const current = review.occurrences.at(-1);
    if (current) current.text += text;
    else review.leading += text;
  };
  for (const line of reference.split("\n")) {
    if (line.trim().startsWith("{")) {
      const heading = line.match(/^\s*\{(?:section|start_of_chorus|soc|start_of_verse|sov):?\s*(.*?)\}\s*$/i);
      if (heading) section = heading[1] || "Chorus";
      // Clock directives describe the old physical rows. Recreate them from
      // the reference after editing so Join lines can actually remove a row.
      if (!/^\s*\{(?:time|beats|pickup|pulse|tempo|key|capo|title|artist)\s*:/i.test(line))
        review.directives.push({ at: review.occurrences.length, line });
      continue;
    }
    let at = 0;
    for (const match of line.matchAll(/\[([^\]]+)\]/g)) {
      append(line.slice(at, match.index));
      review.occurrences.push({ id: review.occurrences.length, chord: match[1], text: "", section });
      at = match.index! + match[0].length;
    }
    append(line.slice(at) + "\n");
  }
  // The trailing terminator is formatting, not an extra supplied lyric line.
  const last = review.occurrences.at(-1);
  if (last?.text.endsWith("\n")) last.text = last.text.slice(0, -1);
  return review;
}

export function writeLyricReview(review: LyricReview, texts: readonly string[]): string {
  if (texts.length !== review.occurrences.length || texts.some(text =>
    typeof text !== "string" || /[\[\]{}|<>\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)))
    throw new Error("Edit lyrics only; chord symbols and timing stay in the arrangement.");
  if (!texts.length) return review.reference;
  const byOccurrence = new Map<number, string[]>();
  for (const { at, line } of review.directives)
    byOccurrence.set(at, [...byOccurrence.get(at) ?? [], line]);
  let body = "";
  const events = chordTimeline(review.reference);
  for (let id = 0; id <= texts.length; id++) {
    if (id > 0 && id < texts.length && events[id].meter !== events[id - 1].meter && !body.endsWith("\n")) body += "\n";
    const directives = byOccurrence.get(id);
    if (directives?.length) {
      if (body && !body.endsWith("\n")) body += "\n";
      body += directives.join("\n") + "\n";
    }
    if (id === texts.length) break;
    if (id === 0) body += review.leading;
    body += `[${review.occurrences[id].chord}]${texts[id].replace(/\r\n?/g, "\n")}`;
  }
  return preserveChartTiming(body, review.reference);
}

// Shift a boundary, preserving the concatenated lyric characters and their
// order. Empty held occurrences remain available; nothing is padded/invented.
export function moveReviewBoundary(texts: readonly string[], id: number, direction: -1 | 1, unit: "word" | "line" = "word"): string[] {
  const next = [...texts], target = id + direction;
  if (!Number.isInteger(id) || id < 0 || id >= next.length || target < 0 || target >= next.length) return next;
  const value = next[id];
  let split: number;
  if (direction < 0) {
    const match = unit === "line" ? value.match(/^(?:[ \t]*\n)*[^\n]*(?:\n|$)/) : value.match(/^\s*\S+\s*/);
    split = match?.[0].length ?? 0;
    next[target] += value.slice(0, split);
    next[id] = value.slice(split);
  } else {
    if (unit === "line") {
      // Trailing blank lines belong to the last supplied sung line.
      const end = value.trimEnd().length;
      split = value.lastIndexOf("\n", Math.max(0, end - 1)) + 1;
    } else {
      const match = value.match(/\S+\s*$/);
      split = match?.index ?? value.length;
    }
    next[target] = value.slice(split) + next[target];
    next[id] = value.slice(0, split);
  }
  return next;
}

export function splitReviewLine(texts: readonly string[], id: number, offset: number): string[] {
  const next = [...texts];
  if (!Number.isInteger(id) || id < 0 || id >= next.length) return next;
  const value = next[id], at = Math.max(0, Math.min(value.length, Math.floor(offset)));
  next[id] = value.slice(0, at) + "\n" + value.slice(at);
  return next;
}

export function joinReviewLine(texts: readonly string[], id: number, offset = 0): string[] {
  const next = [...texts];
  if (!Number.isInteger(id) || id < 0 || id >= next.length) return next;
  const value = next[id], at = value.indexOf("\n", Math.max(0, Math.floor(offset)));
  if (at >= 0) next[id] = value.slice(0, at) + " " + value.slice(at + 1);
  return next;
}
