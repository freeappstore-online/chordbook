import { describe, expect, it } from "vitest";
import { chordTimeline, initialMeter, parseLine } from "./timeline";
import { SCARBOROUGH_FAIR_BODY, SCARBOROUGH_FAIR_KEY, SCARBOROUGH_FAIR_BPM, SCARBOROUGH_FAIR_NOTE } from "./scarborough-fair";

const lyricLines = SCARBOROUGH_FAIR_BODY.split("\n").filter((line) => line.includes("["));
const lyrics = lyricLines.map((line) => parseLine(line).map(({ text }) => text).join("").trim());

describe("Scarborough Fair traditional practice chart", () => {
  it("retains natural lyric lines and the existing two-verse selection", () => {
    expect(lyrics.slice(0, 8)).toEqual([
      "Are you going to Scarborough Fair?",
      "Parsley, sage, rosemary and thyme.",
      "Remember me to one who lives there,",
      "She once was a true love of mine.",
      "Tell her to make me a cambric shirt,",
      "Parsley, sage, rosemary and thyme.",
      "Without any seam nor needlework,",
      "Then she'll be a true love of mine.",
    ]);
    expect(lyricLines).toHaveLength(10);
    expect(SCARBOROUGH_FAIR_BODY).not.toMatch(/\(beat|\|/);
  });

  it("counts the source's seventeen complete bars per verse without inventing a pickup", () => {
    const timeline = chordTimeline(SCARBOROUGH_FAIR_BODY);
    expect(initialMeter(SCARBOROUGH_FAIR_BODY).label).toBe("3/4");
    expect(SCARBOROUGH_FAIR_BODY).not.toContain("{pickup:");
    expect(timeline).toHaveLength(42);
    expect(timeline.every(({ beats, first, barBeat, meter }) =>
      beats === 3 && first && barBeat === 0 && meter === "3/4",
    )).toBe(true);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(126);
    // Two 51-beat verses and an eight-bar, 24-beat practice instrumental.
    expect(timeline.slice(0, 17).reduce((sum, { beats }) => sum + beats, 0)).toBe(51);
    expect(timeline.slice(17, 34).reduce((sum, { beats }) => sum + beats, 0)).toBe(51);
    expect(timeline.slice(34).reduce((sum, { beats }) => sum + beats, 0)).toBe(24);
  });

  it("keeps bar-start harmonies above the checked melody cues and carries pickup words", () => {
    const firstVerse = chordTimeline(SCARBOROUGH_FAIR_BODY).slice(0, 17);
    expect(firstVerse.map(({ chord }) => chord)).toEqual([
      "Am", "Am", "G", "Am", "C", "Am", "D", "Am", "Am",
      "Am", "C", "C", "G", "Am", "G", "Em", "Am",
    ]);
    expect(lyricLines[0]).toContain("[G]Scarborough"); // bar 3, beat 6.
    expect(lyricLines[1]).toContain("[D]mary and"); // bar 7, beat 18.
    expect(lyricLines[2]).toContain("[G]there,"); // bar 13, beat 36.
    // Parsley starts after the rest in bar 5; Re- is the last beat of bar 9.
    // Their inherited C/Am boxes stay on the preceding natural lyric line.
    expect(lyricLines[0]).toMatch(/Fair\?\[C\]$/);
    expect(parseLine(lyricLines[1])[0]).toEqual({ chord: "", text: "Parsley, " });
    expect(parseLine(lyricLines[2])[0]).toEqual({ chord: "", text: "Re" });
    expect(parseLine(lyricLines[6])[0]).toEqual({ chord: "", text: "With" });
  });

  it("describes the counted pulse, mode and original practice arrangement honestly", () => {
    expect(SCARBOROUGH_FAIR_KEY).toBe("Am");
    expect(SCARBOROUGH_FAIR_BPM).toBe(90);
    expect(SCARBOROUGH_FAIR_NOTE).toContain("quarter-note pulse");
    expect(SCARBOROUGH_FAIR_NOTE).toContain("Original beginner A-Dorian");
    expect(SCARBOROUGH_FAIR_NOTE).toContain("Oxford");
    expect(SCARBOROUGH_FAIR_NOTE).toContain("not a transcription");
  });
});
