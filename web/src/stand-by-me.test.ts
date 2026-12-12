import { describe, expect, it } from "vitest";
import { bars, chordTimeline, initialMeter } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { transpose } from "./chords";
import { STAND_BY_ME_BODY, STAND_BY_ME_BPM, STAND_BY_ME_CAPO, STAND_BY_ME_KEY, STAND_BY_ME_NOTE } from "./stand-by-me";

const bodyOf = (name: string) => STAND_BY_ME_BODY.split(`{section: ${name}}\n`)[1].split("{section:")[0];
const rows = (body: string) => body.split("\n").filter((line) => line.startsWith("|"));
const chords = (body: string) => chordTimeline(body).map(({ chord }) => chord);
const cycle = ["G", "G", "Em", "Em", "C", "D", "G", "G"];

describe("Stand by Me checked Ben E. King beginner chart", () => {
  it("keeps the existing G/capo2 practice setting and unambiguous quarter-note clock", () => {
    expect(STAND_BY_ME_KEY).toBe("G");
    expect(STAND_BY_ME_CAPO).toBe(2);
    expect(transpose(STAND_BY_ME_KEY, STAND_BY_ME_CAPO)).toBe("A");
    expect(STAND_BY_ME_BPM).toBe(118);
    expect(initialMeter(STAND_BY_ME_BODY).label).toBe("4/4");
    const events = chordTimeline(STAND_BY_ME_BODY);
    expect(events).toHaveLength(88);
    expect(events.every(({ beats, first, meter }) => beats === 4 && first && meter === "4/4")).toBe(true);
    expect(events.reduce((sum, { beats }) => sum + beats, 0)).toBe(352);
  });

  it("uses the analysed recording form instead of doubling the early choruses", () => {
    const form = [
      ["Intro", 8], ["Verse 1", 16], ["Chorus 1", 8], ["Verse 2", 16],
      ["Chorus 2", 8], ["Instrumental solo", 16], ["Final chorus", 16],
    ] as const;
    expect([...STAND_BY_ME_BODY.matchAll(/\{section: ([^}]+)\}/g)].map((m) => m[1]))
      .toEqual(form.map(([name]) => name));
    let offset = 0;
    const starts: number[] = [];
    for (const [name, count] of form) {
      starts.push(offset);
      const sectionChords = chords(bodyOf(name));
      expect(sectionChords).toEqual(Array.from({ length: count / 8 }, () => cycle).flat());
      offset += count * 4;
    }
    expect(starts).toEqual([0, 32, 96, 128, 192, 224, 288]);
    expect(offset).toBe(352);
    expect(STAND_BY_ME_NOTE).toContain("original recording fades");
  });

  it("preserves four-bar phrases and only puts checked words on verse downbeats", () => {
    expect(rows(STAND_BY_ME_BODY)).toHaveLength(22);
    for (const row of rows(STAND_BY_ME_BODY)) {
      const measures = bars(row);
      expect(measures).toHaveLength(4);
      expect(measures.every(({ chords }) => chords.length === 1)).toBe(true);
    }
    const verse1 = bars(rows(bodyOf("Verse 1"))[0]);
    const verse2 = bars(rows(bodyOf("Verse 2"))[0]);
    expect(verse1[0]).toEqual({ chords: ["G"], words: ["night"] });
    expect(verse2[0]).toEqual({ chords: ["G"], words: ["sky"] });
    const wordCues = rows(STAND_BY_ME_BODY).flatMap(bars).flatMap(({ words }) => words).filter((word) => word !== "—");
    expect(wordCues).toEqual(["night", "sky"]);
  });

  it("round-trips timing and carries the provenance and arrangement limits", () => {
    const song = { id: "ben-e-king-stand-by-me", title: "Stand by Me", artist: "Ben E. King", key: STAND_BY_ME_KEY, capo: STAND_BY_ME_CAPO, bpm: STAND_BY_ME_BPM, body: STAND_BY_ME_BODY, favorite: false, kind: "chart" as const };
    const imported = fromChordPro(toChordPro(song));
    expect(imported.body).toBe(STAND_BY_ME_BODY);
    expect(imported.capo).toBe(2);
    expect(chordTimeline(imported.body)).toEqual(chordTimeline(STAND_BY_ME_BODY));
    expect(STAND_BY_ME_NOTE).toContain("examples 3.3.01-02");
    expect(STAND_BY_ME_NOTE).toContain("MN0150432");
    expect(STAND_BY_ME_NOTE).toContain("MN0059969");
    expect(STAND_BY_ME_NOTE).toContain("no full lyrics");
    expect(STAND_BY_ME_NOTE).toContain("recording-sync claim");
  });
});
