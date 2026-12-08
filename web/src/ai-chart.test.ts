import { describe, expect, it } from "vitest";
import { chartContext, compactChart, preserveChartTiming, validChartContext } from "./ai-chart";
import { chordTimeline, newSong, ticksPerPulse } from "./music";
import { HALLELUJAH_BODY } from "./hallelujah";
import { AMAZING_GRACE_BODY } from "./library";
import { catalogBySlug, catalogSong } from "./catalog";
import { PREPARED_CHARTS } from "./prepared-charts";

// Synthetic words, never fetched modern lyrics. Chords retain their occurrences
// while row layout loses all clock metadata, as the broken AI response did.
const lyrics = (chart: string) => chart.split("\n").flatMap((line) => {
  if (/^\{section:/.test(line)) return [line];
  if (line.trim().startsWith("{")) return [];
  const chords = [...line.matchAll(/\[[^\]]+\]/g)].map((m) => m[0]);
  return chords.length ? [chords.map((chord) => `${chord}cue`).join(" ")] : [];
}).join("\n");
const timing = (body: string) => chordTimeline(body).map(({ chord, beats, meter }) => ({ chord, beats, meter }));

describe("AI arrangement timing", () => {
  it("restores every checked song's exact chord clock after lyric reflow", () => {
    for (const slug of Object.keys(PREPARED_CHARTS)) {
      const source = catalogSong(catalogBySlug(slug)!).body;
      expect(timing(preserveChartTiming(lyrics(source), source))).toEqual(timing(source));
    }
    const hallelujah = preserveChartTiming(lyrics(HALLELUJAH_BODY), HALLELUJAH_BODY);
    expect(chordTimeline(hallelujah)).toHaveLength(95);
    expect(chordTimeline(hallelujah).reduce((sum, event) => sum + event.beats, 0)).toBe(672);
    expect(ticksPerPulse(hallelujah)).toBe(3);
    const grace = preserveChartTiming(lyrics(AMAZING_GRACE_BODY), AMAZING_GRACE_BODY);
    expect(chordTimeline(grace)[0]).toMatchObject({ beats: 1, barBeat: 2 });
    expect(grace).toContain("[(D7)]");
  });

  it("reattaches unequal durations to new lines instead of copying old line lists", () => {
    const source = "{time: 12/8}\n{pulse: 3}\n{section: Verse}\n{beats: 6,3,3}\n| [C] — [F] — [G] — |";
    const restored = preserveChartTiming("{section: Verse}\n[C]one\n[F]two [G]three", source);
    expect(restored).toContain("{beats: 6}\n[C]one\n{beats: 3,3}\n[F]two [G]three");
    expect(timing(restored)).toEqual(timing(source));
    expect(ticksPerPulse(restored)).toBe(3);
    expect(() => preserveChartTiming("{section: Verse}\n| [C]one | [F]two [G]three |", source)).toThrow(/bar boundary/);
  });

  it("rejects changed, missing or reordered chords, sections and mixed-meter lines", () => {
    const source = "{time: 3/4}\n{section: Verse}\n[G]one [G]two [C]three";
    for (const body of ["{section: Verse}\n[G]one [C]three", "{section: Verse}\n[G]one [D]two [C]three", "{section: Chorus}\n[G]one [G]two [C]three"])
      expect(() => preserveChartTiming(body, source)).toThrow(/chords or sections/);
    expect(() => preserveChartTiming("[C]one [G]two", "{time: 4/4}\n[C]one\n{time: 3/4}\n[G]two")).toThrow(/meter changes/);
  });

  it("keeps selected custom metadata and removes only explanations from compact requests", () => {
    const song = { ...newSong(), key: "D", bpm: 72, body: "{time: 3/4}\n{comment: details}\n[D]My words" };
    expect(chartContext(song)).toEqual({ body: song.body, key: "D", bpm: 72 });
    expect(chartContext({ ...song, kind: "starter" })).toBeUndefined();
    expect(compactChart(song.body)).toBe("{time: 3/4}\n[D]My words");
    expect(validChartContext({ body: "no music", key: "D", bpm: 72 })).toBe(false);
  });
});
