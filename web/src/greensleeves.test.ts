import { describe, expect, it } from "vitest";
import { chordTimeline, initialMeter, parseLine } from "./timeline";
import { GREENSLEEVES_BODY, GREENSLEEVES_BPM, GREENSLEEVES_KEY, GREENSLEEVES_NOTE } from "./greensleeves";

const timeline = chordTimeline(GREENSLEEVES_BODY);
const rows = GREENSLEEVES_BODY.split("\n").filter((line) => line.includes("["));
const starts = (() => {
  let at = 0;
  return timeline.map((event) => { const result = { ...event, at }; at += event.beats; return result; });
})();

describe("Greensleeves historical beginner chart", () => {
  it("counts the actual 6/8 eighth-note grid with its pickup and final partial bar", () => {
    expect(initialMeter(GREENSLEEVES_BODY).label).toBe("6/8");
    expect(GREENSLEEVES_KEY).toBe("Am");
    expect(GREENSLEEVES_BPM).toBe(180);
    expect(GREENSLEEVES_NOTE).toContain("eighth note");
    expect(GREENSLEEVES_NOTE).toContain("Chappell");
    expect(timeline).toHaveLength(39);
    expect(timeline.reduce((sum, event) => sum + event.beats, 0)).toBe(144);
    expect(timeline[0]).toMatchObject({ chord: "Am", beats: 1, barBeat: 5, first: false });
    expect(timeline.at(-1)).toMatchObject({ chord: "Am", beats: 5, barBeat: 0, first: true });
    expect(starts.filter((event) => event.first).map((event) => event.at))
      .toEqual(Array.from({ length: 24 }, (_, bar) => 1 + bar * 6));
  });

  it("keeps the verse and chorus as natural lyric lines without artificial beat words", () => {
    expect(rows).toHaveLength(12);
    expect(rows.slice(0, 8).map((line) => parseLine(line).map((piece) => piece.text).join(""))).toEqual([
      "Alas, my love, you do me wrong,",
      "To cast me off discourteously.",
      "For I have loved you well and long,",
      "Delighting in your company.",
      "Greensleeves was all my joy,",
      "Greensleeves was my delight,",
      "Greensleeves was my heart of gold,",
      "And who but my lady Greensleeves.",
    ]);
    expect(GREENSLEEVES_BODY).not.toMatch(/\(beat|—|\|/);
  });

  it("lands the historical harmony changes on the checked words and carries pickups", () => {
    expect(starts.slice(0, 8).map(({ at, chord, beats }) => [at, chord, beats])).toEqual([
      [0, "Am", 1], [1, "F", 3], [4, "C", 3], [7, "G", 6],
      [13, "Am", 3], [16, "F", 3], [19, "E", 5], [24, "Am", 1],
    ]);
    expect(parseLine(rows[0]).filter((piece) => piece.chord).map(({ chord, text }) => [chord, text])).toEqual([
      ["Am", "A"], ["F", "las, my "], ["C", "love, you "], ["G", "do me wrong,"],
    ]);
    expect(parseLine(rows[1])[0]).toEqual({ chord: "", text: "To " });
    expect(parseLine(rows[2])[0]).toEqual({ chord: "", text: "For " });
    expect(parseLine(rows[7])[0]).toEqual({ chord: "", text: "And " });
    // The chorus's held tonic includes the instrumental pickup; no duplicate
    // unchanged Am box is introduced inside that bar at the section boundary.
    expect(starts.find(({ at }) => at === 91)).toMatchObject({ chord: "Am", beats: 6 });
    expect(starts.find(({ at }) => at === 97)).toMatchObject({ chord: "F", beats: 3, first: true });
  });

  it("repeats a marker at each bar start and splits only actual changes within a bar", () => {
    for (let i = 1; i < starts.length; i++) {
      if (!starts[i].first) expect(starts[i].chord).not.toBe(starts[i - 1].chord);
      expect(starts[i].barBeat! + starts[i].beats).toBeLessThanOrEqual(6);
    }
    expect(timeline.every(({ beats }) => Number.isInteger(beats) && beats >= 1 && beats <= 6)).toBe(true);
  });
});
