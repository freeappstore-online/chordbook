import { describe, expect, it, vi } from "vitest";
vi.mock("./App", () => ({ fas: {} }));
import { parseCleanup } from "./ai";
import { applyLookup } from "./lookup-state";
import { chartContext, compactChart, preserveChartTiming, validChartContext } from "./ai-chart";
import { chordTimeline, newSong, ticksPerPulse, parseLine, toChordPro, fromChordPro } from "./music";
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

  it("keeps correctly split source phrases and blank held boxes clean through save and import", () => {
    // A fetched page can put both phrases on one line. The chart cues identify
    // the split; its extra timing boxes do not require repeated lyric words.
    const source = "{time: 4/4}\n{section: Verse}\nAlpha…\n| [C] | [G] |\nGamma…\n| [F] | [C] |\n{section: Chorus}\n{beats: 2,2,4}\n| [F] — [G] — | [C] — |";
    const body = "{section: Verse}\n[C]Alpha [G]beta\n[F]gamma [C]delta.\n{section: Chorus}\n[F]Sol[G]ar[C]";
    const song = parseCleanup({ content: [{ type: "text", text: JSON.stringify({ title: "Synthetic", body }) }] }, source);
    const base = { ...newSong(), key: "D", bpm: 84, capo: 3, body: "[D]Personal words" };
    const saved = applyLookup(base, { song, chart: { body: source, key: "C", bpm: 72 }, sources: [] });
    const imported = fromChordPro(toChordPro(saved));
    const lyricRows = imported.body.split("\n").filter(line => line.includes("["));
    expect(lyricRows.map(line => parseLine(line).map(piece => piece.text).join("")))
      .toEqual(["Alpha beta", "gamma delta.", "Solar"]);
    expect(timing(imported.body)).toEqual(timing(source));
    expect(chordTimeline(imported.body).map(event => event.barBeat)).toEqual([0, 0, 0, 0, 0, 2, 0]);
    expect(imported).toMatchObject({ key: "C", bpm: 72, capo: 3 });
    expect(base.body).toBe("[D]Personal words");
    expect(imported.body).not.toMatch(/…|—/);
  });

  it("accepts only cosmetic section case and whitespace changes and restores source headings", () => {
    const source = "{time: 4/4}\n{section: Verse 1}\n| [C] | [G] |\n{section: Chorus}\n| [F] | [C] |";
    const body = "{section: verse   1}\n[C]Alpha [G]beta\n{section: CHORUS }\n[F]gamma [C]delta";
    const restored = preserveChartTiming(body, source);
    expect(restored).toContain("{section: Verse 1}");
    expect(restored).toContain("{section: Chorus}");
    expect(restored).not.toMatch(/verse   1|CHORUS/);
    expect(timing(restored)).toEqual(timing(source));
    for (const changed of [
      body.replace("verse   1", "Verse 2"),
      body.replace("verse   1", "Chorus").replace("CHORUS", "Verse 1"),
      "{section: Verse 1}\n[C]Alpha\n{section: Chorus}\n[G]beta [F]gamma [C]delta",
      body.replace("{section: CHORUS }\n", ""),
      body + "\n{section: Outro}",
    ]) expect(() => preserveChartTiming(changed, source)).toThrow(/chords or sections/);
  });

  it("rejects changed, missing or reordered chords, sections and mixed-meter lines", () => {
    const source = "{time: 3/4}\n{section: Verse}\n[G]one [G]two [C]three";
    for (const body of ["{section: Verse}\n[G]one [C]three", "{section: Verse}\n[G]one [D]two [C]three", "{section: Chorus}\n[G]one [G]two [C]three"])
      expect(() => preserveChartTiming(body, source)).toThrow(/chords or sections/);
    expect(() => preserveChartTiming("[C]one [G]two", "{time: 4/4}\n[C]one\n{time: 3/4}\n[G]two")).toThrow(/meter changes/);
  });

  it("keeps selected custom metadata and removes only explanations from compact requests", () => {
    const song = { ...newSong(), key: "D", bpm: 72, body: "{time: 3/4}\n{comment: details}\n[D]My words" };
    expect(chartContext(song)).toEqual({ body: song.body, key: "D", bpm: 72, lyricFormat: "occurrence-text-v1" });
    expect(chartContext({ ...song, kind: "starter" })).toBeUndefined();
    expect(compactChart(song.body)).toBe("{time: 3/4}\n[D]My words");
    expect(validChartContext({ body: "no music", key: "D", bpm: 72 })).toBe(false);
  });
});
