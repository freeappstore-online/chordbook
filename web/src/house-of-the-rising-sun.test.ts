import { describe, expect, it } from "vitest";
import { bars, chordTimeline, initialMeter } from "./timeline";
import {
  HOUSE_OF_THE_RISING_SUN_BODY as body,
  HOUSE_OF_THE_RISING_SUN_BPM as bpm,
  HOUSE_OF_THE_RISING_SUN_KEY as key,
  HOUSE_OF_THE_RISING_SUN_NOTE as note,
} from "./house-of-the-rising-sun";

const section = (name: string) => body.split(`{section: ${name}}\n`)[1].split("{section:")[0];
const barRows = (text: string) => text.split("\n").filter((line) => line.includes("| ["));

describe("House of the Rising Sun beginner cue chart", () => {
  it("counts six eighth dots per bar at an explicitly labelled main-beat pulse", () => {
    expect(initialMeter(body).label).toBe("6/8");
    expect(key).toBe("Am");
    expect(bpm).toBe(219);
    expect(bpm / 3).toBe(73);
    const timeline = chordTimeline(body);
    expect(timeline).toHaveLength(128);
    expect(timeline.reduce((sum, event) => sum + event.beats, 0)).toBe(768);
    expect(timeline.every(({ beats, first, meter }) => beats === 6 && first && meter === "6/8")).toBe(true);
    expect(note).toContain("six eighth-note dots per box");
  });

  it("keeps four-bar phrase rows and the existing complete practice form", () => {
    const names = [...body.matchAll(/\{section: (.*?)\}/g)].map((match) => match[1]);
    expect(names).toEqual(["Intro", "Verse 1", "Verse 2", "Verse 3", "Verse 4", "Organ solo", "Verse 5", "Verse 6", "Outro"]);
    expect(barRows(body)).toHaveLength(32);
    expect(barRows(body).every((line) => bars(line).length === 4)).toBe(true);
    for (const name of ["Intro", "Outro"]) expect(chordTimeline(section(name))).toHaveLength(8);
    for (const name of names.filter((name) => name !== "Intro" && name !== "Outro"))
      expect(chordTimeline(section(name))).toHaveLength(16);
  });

  it("corrects the publisher-checked intro without dropping repeated bar-start chords", () => {
    expect(chordTimeline(section("Intro")).map(({ chord }) => chord)).toEqual([
      "Am", "C", "D", "F", "Am", "E", "Am", "E",
    ]);
    expect(chordTimeline(section("Outro")).slice(-2).map(({ chord }) => chord)).toEqual(["Am", "Am"]);
    expect(bars(barRows(section("Intro"))[1]).at(-1)?.words).toEqual(["(eighth 6) There"]);
  });

  it("places only source-checked opening cues under their chord starts", () => {
    const rows = barRows(section("Verse 1"));
    expect(rows.slice(0, 2).flatMap(bars)).toEqual([
      { chords: ["Am"], words: ["is"] }, { chords: ["C"], words: ["house"] },
      { chords: ["D"], words: ["New"] }, { chords: ["F"], words: ["—"] },
      { chords: ["Am"], words: ["call"] }, { chords: ["C"], words: ["Rising"] },
      { chords: ["E"], words: ["Sun"] }, { chords: ["E"], words: ["—"] },
    ]);
    const starts = chordTimeline(body).map((event, index) => ({ ...event, start: index * 6 }));
    expect(starts[9]).toMatchObject({ chord: "C", start: 54 });
    expect(starts[10]).toMatchObject({ chord: "D", start: 60 });
    expect(starts[12]).toMatchObject({ chord: "Am", start: 72 });
    expect(starts[14]).toMatchObject({ chord: "E", start: 84 });
    expect(rows[1]).toMatch(/^They \|/);
    expect(note).toContain("not a recording-synchronized transcription");
    expect(note).toContain("MN0243216");
    expect(note).toContain("MN0153306");
  });
});
