import { describe, expect, it } from "vitest";
import { chordTimeline, fromChordPro, initialMeter, parseLine, toChordPro } from "./music";
import { WHEN_THE_SAINTS_BODY, WHEN_THE_SAINTS_NOTE } from "./when-the-saints";

const lines = (name: string) => WHEN_THE_SAINTS_BODY.split(`{section: ${name}}\n`)[1]
  .split("{section:")[0].split("\n").filter((line) => line.includes("["));
const lyrics = (name: string) => lines(name).map((line) => parseLine(line)
  .map(({ text }) => text).join("").trim());

describe("When the Saints traditional beginner chart", () => {
  it("keeps the existing selected verses in four natural lines each", () => {
    expect(lyrics("Verse")).toEqual([
      "Oh, when the saints go marching in,", "Oh, when the saints go marching in,",
      "Oh Lord, I want to be in that number,", "When the saints go marching in.",
    ]);
    expect(lyrics("Verse 2")).toEqual([
      "Oh, when the sun refuses to shine,", "Oh, when the sun refuses to shine,",
      "Oh Lord, I want to be in that number,", "When the sun refuses to shine.",
    ]);
    expect(lines("Instrumental")).toHaveLength(4);
    expect(WHEN_THE_SAINTS_BODY).not.toContain("(beat");
  });

  it("counts a three-quarter pickup and the matching breath while repeating every bar's chord", () => {
    expect(initialMeter(WHEN_THE_SAINTS_BODY).label).toBe("4/4");
    const timeline = chordTimeline(WHEN_THE_SAINTS_BODY);
    expect(timeline).toHaveLength(54);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(192);
    for (let section = 0; section < 3; section++) {
      const events = timeline.slice(section * 18, (section + 1) * 18);
      expect(events.map(({ beats }) => beats)).toEqual([3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 4, 1]);
      expect(events[0]).toMatchObject({ chord: "G", beats: 3, barBeat: 1, first: false });
      expect(events.at(-1)).toMatchObject({ chord: "G", beats: 1, barBeat: 0, first: true });
      expect(events.slice(1, 15).every(({ first }) => first)).toBe(true);
      expect(events[15]).toMatchObject({ chord: "D7", beats: 2, barBeat: 2, first: false });
    }
  });

  it("places the checked downbeat changes on in, want, be and number", () => {
    const events = chordTimeline(WHEN_THE_SAINTS_BODY).slice(0, 18);
    let at = 0;
    const starts = events.map((event) => { const start = at; at += event.beats; return { ...event, start }; });
    expect(starts[7]).toMatchObject({ chord: "D7", beats: 4, start: 27 });
    expect(starts[9]).toMatchObject({ chord: "G", beats: 4, start: 35 });
    expect(starts[10]).toMatchObject({ chord: "G7", beats: 4, start: 39 });
    expect(starts[11]).toMatchObject({ chord: "C", beats: 4, start: 43 });
    expect(starts[14]).toMatchObject({ chord: "C", beats: 2, start: 55 });
    expect(starts[15]).toMatchObject({ chord: "D7", beats: 2, start: 57 });
    expect(lines("Verse")[1]).toContain("[D7]in,");
    expect(lines("Verse")[2]).toContain("[G]want to [G7]be in that [C]number,");
    expect(lines("Verse")[3]).toContain("[C]march[D7]ing [G]in.");
  });

  it("keeps timings portable through ordinary ChordPro and retains provenance", () => {
    const song = { id: "when-the-saints", title: "When the Saints Go Marching In", artist: "Traditional · Public domain", key: "G", capo: 0, bpm: 105, favorite: false, kind: "traditional" as const, body: WHEN_THE_SAINTS_BODY };
    expect(fromChordPro(toChordPro(song)).body).toBe(WHEN_THE_SAINTS_BODY);
    expect(WHEN_THE_SAINTS_NOTE).toContain("carnegiehall.org");
    expect(WHEN_THE_SAINTS_NOTE).toContain("musicaviva.com");
  });
});
