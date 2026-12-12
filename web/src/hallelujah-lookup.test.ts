import { describe, expect, it, vi } from "vitest";
vi.mock("./fas", () => ({ fas: {} }));
import { parseArrangementSong, parseCleanup } from "./ai";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { chartContext, validChartContext } from "./chart-context";
import { HALLELUJAH_BODY } from "./hallelujah";
import { LYRIC_FORMAT } from "./lyric-format";
import { inlineWordCues, startsWithWordCue } from "./lyric-placement";
import { aiReply, positional, savedImport } from "./fixtures/positions";
import { chordTimeline, parseLine, ticksPerPulse } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";

const IDS = [4, 6, 7, 10, 11, 12, 13];
const clock = (body: string) => chordTimeline(body).map(({ chord, beats, meter, barBeat }) => ({ chord, beats, meter, barBeat }));
const lyricText = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).map(line => parseLine(line).map(piece => piece.text).join("")).join("").replace(/\s+/g, " ").trim();
const fragments = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).flatMap(line => parseLine(line).filter(piece => piece.chord));
const fixture = () => {
  // Only the existing short chart cues plus synthetic connecting words. The
  // full modern lyric is neither a fixture nor needed to test these pickups.
  const text = Array<string>(95).fill("");
  text[2] = "heard marker ";
  text[4] = "That David marker ";
  text[6] = "But you marker ";
  text[7] = "care marker ";
  text[10] = "It goes marker the ";
  text[11] = "fourth the ";
  text[12] = "fifth the ";
  text[13] = "minor marker ";
  text[15] = "The tail ";
  return { title: "Synthetic", placements: text.map((text, id) => ({ id, text })) };
};

describe("Hallelujah reviewed lyric onsets", () => {
  it("snaps only checked onsets and carries pickup words under the preceding chord", () => {
    const input = fixture();
    const clean = parseArrangementSong(input, HALLELUJAH_BODY, LYRIC_FORMAT, false, true, IDS);
    const parts = fragments(clean.body);
    const cues = new Map(inlineWordCues(HALLELUJAH_BODY).map(({ id, cue }) => [id, cue]));
    for (const id of IDS) expect(startsWithWordCue(parts[id].text, cues.get(id)!)).toBe(true);
    expect(parts[3].text.trim()).toBe("That");
    expect(parts[5].text.trim()).toBe("But");
    expect(parts[9].text.trim()).toBe("It");
    expect(parts[10].text.trim()).toBe("goes marker the");
    expect(parts[11].text.trim()).toBe("fourth the");
    expect(parts[12].text.trim()).toBe("fifth the");
    expect(lyricText(clean.body)).toBe(input.placements.map(slot => slot.text).join("").trim());
    const timeline = chordTimeline(clean.body);
    expect(timeline).toHaveLength(95);
    expect(timeline.reduce((sum, event) => sum + event.beats, 0)).toBe(672);
    expect(ticksPerPulse(clean.body)).toBe(3);
    expect(timeline.slice(10, 14).map(event => [event.chord, event.beats / 3])).toEqual([["C", 2], ["F", 1], ["G", 1], ["Am", 2]]);
  });

  it("keeps unrelated verses and uncued boundaries instead of spreading words across the chart", () => {
    const input = fixture();
    input.placements[24].text = "Your faith was marker ";
    input.placements[25].text = "held fragment ";
    const clean = parseArrangementSong(input, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS);
    const parts = fragments(clean.body);
    expect(parts[24].text).toBe(input.placements[24].text);
    expect(parts[25].text).toBe(input.placements[25].text);
    expect(parts[94].text).toBe("");
  });

  it("snapshots reviewed IDs and preserves clock, tempo and a personal copy through both AI paths and export", () => {
    const saved = { ...catalogSong(catalogBySlug("leonard-cohen-hallelujah")!), body: "[D]Personal words", key: "D", capo: 2, bpm: 150 };
    const lesson = beatLesson(saved, "leonard-cohen-hallelujah")!;
    expect(lesson.version).toBe("leonard-cohen-hallelujah-bar-changes-3");
    expect(lesson.onsetAnchors).toEqual(IDS);
    const context = chartContext(lesson.song, true, false, true, lesson.onsetAnchors)!;
    expect(validChartContext(context)).toBe(true);
    expect(validChartContext({ ...context, onsetAnchors: [11, 10] })).toBe(false);
    expect(validChartContext({ ...context, onsetAnchors: [95] })).toBe(false);
    const input = fixture();
    const reply = positional(input.placements);
    const clean = parseCleanup(aiReply({ ...input, placements: reply.placements }), reply.source, context.body, context.wordCues, context.cueOnly, context.onsetAnchors);
    const applied = savedImport(saved, clean.body, context);
    const imported = fromChordPro(toChordPro(applied));
    expect(clock(imported.body)).toEqual(clock(applied.body));
    expect(imported).toMatchObject({ key: "D", capo: 2, bpm: 150 });
    expect(ticksPerPulse(imported.body)).toBe(3);
    expect(saved.body).toBe("[D]Personal words");
  });

  it("rejects absent or ambiguous reviewed words instead of inventing them", () => {
    const missing = fixture();
    missing.placements[11].text = "unknown the ";
    expect(() => parseArrangementSong(missing, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS)).toThrow(/reviewed chord onsets/);
    const ambiguous = fixture();
    ambiguous.placements[11].text = "fourth fourth the ";
    expect(() => parseArrangementSong(ambiguous, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS)).toThrow(/reviewed chord onsets/);
  });
});
