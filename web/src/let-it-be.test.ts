import { describe, expect, it } from "vitest";
import { CHARTS } from "./charts";
import { catalogBySlug, catalogSong, songSlug } from "./catalog";
import { bars, chordTimeline, initialMeter } from "./music";
import { LET_IT_BE_BODY } from "./let-it-be";

const section = (name: string) => LET_IT_BE_BODY
  .split(`{section: ${name}}\n`)[1].split("{section:")[0];
const cells = (body: string) => body.split("\n")
  .filter((line) => line.startsWith("|"))
  .flatMap((line) => bars(line))
  .flatMap(({ chords, words }) => chords.map((chord, i) => [chord, words[i]]));

describe("Let It Be source chart", () => {
  it("retains the catalog identity, key, meter and practice tempo", () => {
    const entry = catalogBySlug("the-beatles-let-it-be")!;
    const song = catalogSong(entry);
    expect(entry.chart).toBe(CHARTS.find((chart) => chart.title === "Let It Be"));
    expect(songSlug(song)).toBe("the-beatles-let-it-be");
    expect(song).toMatchObject({ key: "C", bpm: 72, capo: 0, body: LET_IT_BE_BODY });
    expect(initialMeter(song.body).label).toBe("4/4");
  });

  it("gives every quarter beat its own chord, including instrumental and final holds", () => {
    const timeline = chordTimeline(LET_IT_BE_BODY);
    expect(timeline).toHaveLength(284);
    expect(timeline.every(({ beats, meter }) => beats === 1 && meter === "4/4")).toBe(true);
    expect(timeline.map(({ first }) => first)).toEqual(Array.from({ length: 284 }, (_, i) => i % 4 === 0));
    for (const line of LET_IT_BE_BODY.split("\n").filter((line) => line.startsWith("|"))) {
      for (const { chords, words } of bars(line)) {
        expect(chords).toHaveLength(4);
        expect(words).toHaveLength(4);
        expect(words.every((word) => Boolean(word.trim()))).toBe(true);
      }
    }
    expect(cells(section("Intro")).at(-1)).toEqual(["C", "When I"]);
    expect(cells(section("Outro")).slice(-4)).toEqual(Array(4).fill(["C", "—"]));
  });

  it("puts the first verse's published chord anchors on the right cues", () => {
    expect(cells(section("Verse 1")).slice(0, 16)).toEqual([
      ["C", "find"], ["C", "—"], ["G", "times"], ["G", "—"],
      ["Am", "Mother"], ["Am", "—"], ["F", "comes"], ["F", "—"],
      ["C", "speaking"], ["C", "—"], ["G", "wisdom"], ["G", "—"],
      ["F", "be"], ["F", "—"], ["C", "—"], ["C", "—"],
    ]);
    expect(cells(section("Verse 2"))).toContainEqual(["F", "agree"]);
    expect(cells(section("Verse 3"))).toContainEqual(["G", "tomorrow"]);
  });

  it("distinguishes the album form and uses the short source-backed coda", () => {
    const sections = [...LET_IT_BE_BODY.matchAll(/\{section: (.*?)\}/g)].map((match) => match[1]);
    expect(sections).toEqual([
      "Intro", "Verse 1", "Chorus", "Verse 2", "Chorus", "Chorus", "Interlude", "Solo",
      "Chorus", "Verse 3", "Chorus", "Chorus", "Chorus", "Outro",
    ]);
    const coda = ["F", "F", "C", "C", "G", "F", "C", "C"];
    expect(cells(section("Interlude")).map(([chord]) => chord)).toEqual([...coda, ...coda]);
    expect(cells(section("Outro")).map(([chord]) => chord)).toEqual([...coda, "C", "C", "C", "C"]);
    // 3:56.7 at the practice tempo, allowing the recording's tail/tempo drift.
    expect(chordTimeline(LET_IT_BE_BODY).length * 60 / 72).toBeCloseTo(236.667, 2);
    expect(LET_IT_BE_BODY).toContain("Album-form beginner chart");
  });
});
