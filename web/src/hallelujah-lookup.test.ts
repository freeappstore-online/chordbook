import { describe, expect, it, vi } from "vitest";
vi.mock("./fas", () => ({ fas: {} }));
import { parseArrangementSong, parseCleanup } from "./ai";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { chartContext, validChartContext } from "./chart-context";
import { HALLELUJAH_ANCHORS, HALLELUJAH_BODY } from "./hallelujah";
import { LYRIC_FORMAT } from "./lyric-format";
import { inlineWordCues, startsWithWordCue } from "./lyric-placement";
import { aiReply, positional, savedImport } from "./fixtures/positions";
import { chordTimeline, parseLine, ticksPerPulse } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";

const IDS = [...HALLELUJAH_ANCHORS];
const CUES = new Map(inlineWordCues(HALLELUJAH_BODY).map(({ id, cue }) => [id, cue]));
const clock = (body: string) => chordTimeline(body).map(({ chord, beats, meter, barBeat }) => ({ chord, beats, meter, barBeat }));
const lyricText = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).map(line => parseLine(line).map(piece => piece.text).join("")).join("").replace(/\s+/g, " ").trim();
const fragments = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).flatMap(line => parseLine(line).filter(piece => piece.chord));
const fixture = () => {
  // Only the chart's own cue words plus synthetic connecting words. The full
  // modern lyric is neither a fixture nor needed to test these pickups.
  const text = Array.from({ length: 95 }, (_, id) => IDS.includes(id) ? `${CUES.get(id)} marker ` : "");
  // Pickups the AI wrongly puts under the chord that follows them.
  text[4] = "\nThat David marker ";
  text[6] = "\nBut you marker ";
  text[10] = "\nIt goes marker the ";
  text[17] = "tail ";
  // Verses start on a phrase cue, not a checked word.
  text[24] = "Your faith was marker "; text[46] = "You say I marker "; text[48] = "I don't marker "; text[68] = "I did my marker ";
  return { title: "Synthetic", placements: text.map((text, id) => ({ id, text })) };
};

describe("Hallelujah reviewed lyric onsets", () => {
  it("puts every checked chord on its word and carries pickups under the preceding chord", () => {
    const input = fixture();
    const clean = parseArrangementSong(input, HALLELUJAH_BODY, LYRIC_FORMAT, false, true, IDS);
    const parts = fragments(clean.body);
    for (const id of IDS) expect(startsWithWordCue(parts[id].text, CUES.get(id)!)).toBe(true);
    expect(lyricText(clean.body)).toContain("pleased marker But you marker");
    expect(parts[10].text.trim()).toBe("goes marker the");
    const timeline = chordTimeline(clean.body);
    expect(timeline).toHaveLength(95);
    expect(timeline.reduce((sum, event) => sum + event.beats, 0)).toBe(672);
    expect(ticksPerPulse(clean.body)).toBe(3);
    expect(timeline.slice(10, 14).map(event => [event.chord, event.beats / 3])).toEqual([["C", 2], ["F", 1], ["G", 1], ["Am", 2]]);
    expect(clean.check).toBeUndefined();
  });

  it("cues all four sung refrain words and keeps a chord inside the last one", () => {
    for (const start of [18, 40, 62, 84]) expect([0, 1, 2, 3].map(i => CUES.get(start + i))).toEqual(Array(4).fill("Hallelujah"));
    const input = fixture();
    input.placements[21].text = "Hallelu-u-"; input.placements[22].text = "jah ";
    const parts = fragments(parseArrangementSong(input, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS).body);
    expect(parts.slice(21, 23).map(part => part.text.trim())).toEqual(["Hallelu-u-", "jah"]);
  });

  it("keeps the intro pickup once when the AI repeats it in verse 1", () => {
    const input = fixture();
    input.placements[1].text = "Now I've "; input.placements[2].text = "Now I've heard marker ";
    const clean = parseArrangementSong(input, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS);
    expect(lyricText(clean.body).match(/Now I've/g)).toHaveLength(1);
    expect(fragments(clean.body)[2].text.trim()).toBe("heard marker");
  });

  it("snapshots reviewed IDs and preserves clock, tempo and a personal copy through both AI paths and export", () => {
    const saved = { ...catalogSong(catalogBySlug("leonard-cohen-hallelujah")!), body: "[D]Personal words", key: "D", capo: 2, bpm: 150 };
    const lesson = beatLesson(saved, "leonard-cohen-hallelujah")!;
    expect(lesson.version).toBe("leonard-cohen-hallelujah-bar-changes-4");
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

  it("lists absent or ambiguous checked words for review instead of inventing them", () => {
    const missing = fixture();
    missing.placements[11].text = "unknown the ";
    const clean = parseArrangementSong(missing, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS);
    expect(clean.check).toEqual([11]);
    expect(lyricText(clean.body)).toContain("unknown the");
    const short = fixture(); // A page with three refrain words instead of four.
    short.placements[19].text = "";
    expect(parseArrangementSong(short, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS).check).toEqual([19, 20, 21]);
    const other = { title: "Other", placements: Array.from({ length: 95 }, (_, id) => ({ id, text: "different " })) };
    expect(() => parseArrangementSong(other, HALLELUJAH_BODY, LYRIC_FORMAT, false, false, IDS)).toThrow(/None of this chart's checked words/);
  });
});
