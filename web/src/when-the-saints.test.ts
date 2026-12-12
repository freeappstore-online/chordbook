import { describe, expect, it } from "vitest";
import { chordTimeline, initialMeter, parseLine } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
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
    expect(timeline).toHaveLength(52);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(192);
    expect(timeline[0]).toMatchObject({ chord: "G", beats: 3, barBeat: 1, first: false });
    expect(timeline.at(-1)).toMatchObject({ chord: "G", beats: 1, barBeat: 0, first: true });
    for (let n = 1; n < timeline.length; n++) {
      // An unchanged chord gets a new box only at the next bar start,
      // including when that bar crosses a verse or instrumental heading.
      if (timeline[n].chord === timeline[n - 1].chord) expect(timeline[n].first).toBe(true);
    }
    const cycleChords = "G G G G G G G D7 D7 G G7 C C G C D7 G G".split(" ");
    const cycleBeats = [3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 2, 2, 4, 1];
    const expandedCycle = cycleChords.flatMap((chord, n) => Array(cycleBeats[n]).fill(chord));
    expect(timeline.flatMap(({ chord, beats }) => Array(beats).fill(chord)))
      .toEqual([...expandedCycle, ...expandedCycle, ...expandedCycle]);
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
    const all = chordTimeline(WHEN_THE_SAINTS_BODY);
    let absolute = 0;
    const allStarts = all.map((event) => { const start = absolute; absolute += event.beats; return { ...event, start }; });
    expect(allStarts[17]).toMatchObject({ chord: "G", beats: 4, start: 63 });
    expect(allStarts[18]).toMatchObject({ chord: "G", beats: 4, start: 67, first: true });
    expect(allStarts[26]).toMatchObject({ chord: "G", start: 99 });
    expect(allStarts[27]).toMatchObject({ chord: "G7", start: 103 });
    expect(allStarts[28]).toMatchObject({ chord: "C", start: 107 });
    expect(allStarts[34]).toMatchObject({ chord: "G", beats: 4, start: 127 });
    expect(allStarts[35]).toMatchObject({ chord: "G", beats: 4, start: 131, first: true });
  });

  it("keeps timings portable through ordinary ChordPro and retains provenance", () => {
    const song = { id: "when-the-saints", title: "When the Saints Go Marching In", artist: "Traditional · Public domain", key: "G", capo: 0, bpm: 105, favorite: false, kind: "traditional" as const, body: WHEN_THE_SAINTS_BODY };
    expect(fromChordPro(toChordPro(song)).body).toBe(WHEN_THE_SAINTS_BODY);
    expect(WHEN_THE_SAINTS_NOTE).toContain("carnegiehall.org");
    expect(WHEN_THE_SAINTS_NOTE).toContain("musicaviva.com");
  });
});
