import { BAR_LINE, bars, chordTimeline, initialMeter } from "./timeline";
import { ArrangementValidationError } from "./ai-validation";

export { chartContext, validChartContext, type ChartContext } from "./chart-context";

const SECTION = /^\s*\{(?:section|start_of_chorus|soc|start_of_verse|sov):?\s*(.*?)\}\s*$/i;
const TIMING = /^\s*\{(?:time|beats|pickup|pulse|tempo|key|capo|title|artist)\s*:/i;
function sections(body: string) {
  let at = 0;
  return body.split("\n").flatMap((line) => {
    const name = line.match(SECTION)?.[1] || (/^\s*\{(?:soc|start_of_chorus)\}/i.test(line) ? "Chorus" : "");
    const section = name ? [{ name, at }] : [];
    if (!line.trim().startsWith("{")) at += [...line.matchAll(/\[([^\]]+)\]/g)].length;
    return section;
  });
}

// Cosmetic heading changes do not change a section's musical identity.
const sectionIdentity = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

// AI supplies lyric placement. Chord identity, ordering and clock remain ours.
// Missing timing is restored deterministically; changed/omitted music is refused.
export function preserveChartTiming(body: string, chart: string): string {
  const expected = chordTimeline(chart), actual = chordTimeline(body);
  const sourceSections = sections(chart), resultSections = sections(body);
  const sameSections = sourceSections.length === resultSections.length && sourceSections.every((section, i) =>
    section.at === resultSections[i].at && sectionIdentity(section.name) === sectionIdentity(resultSections[i].name));
  const message = "The AI changed the arrangement's chords or sections. Your saved song was not changed.";
  if (!expected.length || expected.length !== actual.length)
    throw new ArrangementValidationError("chord_count", message, { expected: expected.length, actual: actual.length });
  const mismatch = expected.findIndex((event, i) => event.chord !== actual[i].chord);
  if (mismatch >= 0) throw new ArrangementValidationError("chord_changed", message, { occurrence: mismatch });
  if (!sameSections) throw new ArrangementValidationError("section_changed", message, { expected: sourceSections.length, actual: resultSections.length });
  let position = 0;
  const events = expected.map((event) => {
    const bar = Number(event.meter.split("/")[0]);
    const at = event.barBeat ?? (event.first ? 0 : position);
    position = (at + event.beats) % bar;
    return { ...event, at };
  });
  let cursor = 0, meter = "", at = 0;
  const out = chart.split("\n").filter((line) => /^\s*\{(?:comment|c)(?::|\s)/i.test(line));
  const pulses = chart.split("\n").filter((line) => /^\s*\{pulse\s*:/i.test(line));
  let pulseWritten = false, sectionIndex = 0;
  for (const line of body.split("\n")) {
    if (TIMING.test(line)) continue;
    if (line.trim().startsWith("{")) {
      // Restore canonical source headings after comparing identity and position.
      const name = line.match(SECTION)?.[1] || (/^\s*\{(?:soc|start_of_chorus)\}/i.test(line) ? "Chorus" : "");
      if (name) out.push(`{section: ${sourceSections[sectionIndex++].name}}`);
      // Preserve the source's explanatory comments exactly once.
      else if (!/^\s*\{(?:comment|c)(?::|\s)/i.test(line)) out.push(line);
      continue;
    }
    const count = [...line.matchAll(/\[([^\]]+)\]/g)].length;
    if (!count) { out.push(line); continue; }
    const row = events.slice(cursor, cursor + count), first = row[0];
    if (row.some((event) => event.meter !== first.meter))
      throw new ArrangementValidationError("meter_boundary", "Keep meter changes on separate lyric lines before merging this arrangement.");
    if (BAR_LINE.test(line)) {
      let i = 0;
      for (const [barIndex, measure] of bars(line).entries()) {
        for (let chordIndex = 0; chordIndex < measure.chords.length; chordIndex++, i++)
          if ((barIndex > 0 && chordIndex === 0 && row[i].at !== 0) ||
              (chordIndex > 0 && row[i].at === 0))
            throw new ArrangementValidationError("printed_bar_boundary", "The AI changed a printed bar boundary. Your saved song was not changed.");
      }
    }
    const bar = Number(first.meter.split("/")[0]);
    if (meter !== first.meter) { meter = first.meter; at = 0; out.push(`{time: ${meter}}`); }
    if (!pulseWritten) { out.push(...pulses); pulseWritten = true; }
    if (at !== first.at) {
      if (first.at === 0) throw new ArrangementValidationError("partial_bar_boundary", "The AI moved a partial-bar boundary. Your saved song was not changed.");
      out.push(`{pickup: ${bar - first.at}}`); at = first.at;
    }
    for (const event of row) {
      if (event.at !== at) throw new ArrangementValidationError("bar_boundary", "The AI moved a bar boundary. Your saved song was not changed.");
      at = (at + event.beats) % bar;
    }
    out.push(`{beats: ${row.map((event) => event.beats).join(",")}}`, line);
    cursor += count;
  }
  const restored = out.join("\n").trim();
  const check = chordTimeline(restored);
  if (check.length !== events.length || check.some((event, i) =>
    event.chord !== events[i].chord || event.beats !== events[i].beats ||
    event.meter !== events[i].meter || event.barBeat !== events[i].at))
    throw new ArrangementValidationError("timing_changed", "The AI result could not preserve this arrangement's timing.");
  return restored;
}

// A saved copy with the checked chart's chords, sections and meter but other
// durations (#114): the same words and chords on the checked clock, or
// undefined when there is nothing to repair or the music differs.
export function checkedTiming(body: string, chart: string): string | undefined {
  if (initialMeter(body).label !== initialMeter(chart).label) return;
  const saved = chordTimeline(body), checked = chordTimeline(chart);
  if (saved.length !== checked.length || saved.every((event, i) => event.beats === checked[i].beats)) return;
  try { return preserveChartTiming(body, chart); }
  catch { return; }
}
