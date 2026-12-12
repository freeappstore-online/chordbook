import { describe, expect, it } from "vitest";
import { CHARTS } from "./charts";
import { catalogBySlug, catalogSong, songSlug } from "./catalog";
import { bars, chordTimeline, initialMeter } from "./timeline";
import { LET_IT_BE_BODY } from "./let-it-be";

const section = (name: string) => LET_IT_BE_BODY
  .split(`{section: ${name}}\n`)[1].split("{section:")[0];
const cells = (body: string) => body.split("\n")
  .filter((line) => line.startsWith("|"))
  .flatMap((line) => bars(line))
  .flatMap(({ chords, words }) => chords.map((chord, i) => [chord, words[i]]));

describe("Let It Be source chart", () => {
  it("keeps musical phrases together instead of forcing a new row for every bar", () => {
    const rowBars = (body: string) => body.split("\n")
      .filter((line) => line.startsWith("|")).map((line) => bars(line).length);
    expect(rowBars(section("Intro"))).toEqual([4]);
    for (const verse of ["Verse 1", "Verse 2", "Verse 3", "Solo"])
      expect(rowBars(section(verse))).toEqual([4, 4]);
    expect(rowBars(section("Chorus"))).toEqual([2, 2]);
    expect(rowBars(section("Interlude"))).toEqual([2, 2]);
    expect(rowBars(section("Outro"))).toEqual([2, 1]);
    expect(rowBars(LET_IT_BE_BODY)).toHaveLength(27);
  });

  it("retains the catalog identity, key, meter and practice tempo", () => {
    const entry = catalogBySlug("the-beatles-let-it-be")!;
    const song = catalogSong(entry);
    expect(entry.chart).toBe(CHARTS.find((chart) => chart.title === "Let It Be"));
    expect(songSlug(song)).toBe("the-beatles-let-it-be");
    expect(song).toMatchObject({ key: "C", bpm: 72, capo: 0, body: LET_IT_BE_BODY });
    expect(initialMeter(song.body).label).toBe("4/4");
  });

  it("groups held beats into one box and starts a new box for each bar or chord change", () => {
    const timeline = chordTimeline(LET_IT_BE_BODY);
    expect(timeline).toHaveLength(144);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(284);
    expect(timeline.every(({ beats, meter }) => beats >= 1 && beats <= 4 && meter === "4/4")).toBe(true);
    let offset = 0, barCount = 0;
    for (const line of LET_IT_BE_BODY.split("\n").filter((line) => line.startsWith("|"))) {
      for (const { chords, words } of bars(line)) {
        barCount++;
        expect(chords.every((chord, i) => i === 0 || chord !== chords[i - 1])).toBe(true);
        const events = timeline.slice(offset, offset + chords.length);
        expect(events.reduce((sum, { beats }) => sum + beats, 0)).toBe(4);
        expect(events[0].first).toBe(true);
        expect(events.slice(1).every(({ first }) => !first)).toBe(true);
        offset += chords.length;
        expect(words).toHaveLength(chords.length);
        expect(words.every((word) => Boolean(word.trim()))).toBe(true);
      }
    }
    expect(barCount).toBe(71);
    expect(cells(section("Intro")).at(-1)).toEqual(["C", "(beat 4) When I"]);
    expect(timeline.slice(0, 8).map(({ beats }) => beats)).toEqual(Array(8).fill(2));
    expect(timeline.at(-1)).toMatchObject({ chord: "C", beats: 4, first: true });
  });

  it("puts the first verse's published chord anchors on the right cues", () => {
    expect(cells(section("Verse 1")).slice(0, 8)).toEqual([
      ["C", "find"], ["G", "times"], ["Am", "Mother"], ["F", "comes"],
      ["C", "speaking"], ["G", "wisdom"], ["F", "be"], ["C", "—"],
    ]);
    expect(chordTimeline(section("Verse 1")).slice(0, 8).map(({ chord, beats }) => [chord, beats])).toEqual([
      ["C", 2], ["G", 2], ["Am", 2], ["F", 2], ["C", 2], ["G", 2], ["F", 2], ["C", 2],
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
    const coda = ["F", "C", "G", "F", "C"];
    expect(cells(section("Interlude")).map(([chord]) => chord)).toEqual([...coda, ...coda]);
    expect(cells(section("Outro")).map(([chord]) => chord)).toEqual([...coda, "C"]);
    expect(chordTimeline(section("Interlude")).map(({ beats }) => beats)).toEqual([2, 2, 1, 1, 2, 2, 2, 1, 1, 2]);
    // 3:56.7 at the practice tempo, allowing the recording's tail/tempo drift.
    expect(chordTimeline(LET_IT_BE_BODY).reduce((sum, { beats }) => sum + beats, 0) * 60 / 72).toBeCloseTo(236.667, 2);
    expect(LET_IT_BE_BODY).toContain("Album-form beginner chart");
  });
});
