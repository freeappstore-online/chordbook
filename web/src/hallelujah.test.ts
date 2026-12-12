import { describe, expect, it } from "vitest";
import { bars, chordTimeline, initialMeter, ticksPerPulse } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { songCopyText } from "./song-copy";
import { HALLELUJAH_BODY, HALLELUJAH_BPM, HALLELUJAH_KEY, HALLELUJAH_NOTE } from "./hallelujah";
import { inlineWordCues } from "./lyric-placement";

const section = (name: string) => "{time: 12/8}\n" + HALLELUJAH_BODY.split(`{section: ${name}}\n`)[1].split("{section:")[0];
const rows = (body: string) => body.split("\n").filter((line) => line.includes("["));
const expanded = (body: string) => chordTimeline(body).flatMap(({ chord, beats }) => Array(beats).fill(chord));

describe("Hallelujah checked beginner chart", () => {
  it("uses the published compound meter and explicitly counts eighth-note subdivisions", () => {
    expect(HALLELUJAH_KEY).toBe("C");
    expect(HALLELUJAH_BPM).toBe(168);
    expect(initialMeter(HALLELUJAH_BODY).label).toBe("12/8");
    expect(ticksPerPulse(HALLELUJAH_BODY)).toBe(3);
    const timeline = chordTimeline(HALLELUJAH_BODY);
    expect(timeline).toHaveLength(95);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(672);
    expect(timeline.every(({ beats, meter }) => [3, 6, 12].includes(beats) && meter === "12/8")).toBe(true);
    expect(HALLELUJAH_NOTE).toContain("168 ticks/min = 56 dotted-quarter");
    expect(HALLELUJAH_NOTE).toContain("recording-synchronization claim");
  });

  it("preserves full bar starts and the publisher's unequal C/F/G timing", () => {
    const intro = chordTimeline(section("Intro"));
    expect(intro.map(({ chord, beats }) => [chord, beats])).toEqual([["C", 6], ["G", 6]]);
    const verse = chordTimeline(section("Verse 1"));
    expect(verse.map(({ chord, beats }) => [chord, beats])).toEqual([
      ["C", 6], ["Am", 6], ["C", 6], ["Am", 6],
      ["F", 6], ["G", 6], ["C", 6], ["G", 6],
      ["C", 6], ["F", 3], ["G", 3], ["Am", 6], ["F", 6],
      ["G", 6], ["E7", 6], ["Am", 12],
    ]);
    const all = chordTimeline(HALLELUJAH_BODY);
    let tick = 0;
    const starts = all.map(({ beats }) => { const at = tick; tick += beats; return at; });
    for (let at = 0; at < 672; at += 12) expect(starts).toContain(at);
    // Absolute first-verse downbeat at12, then F/G word painting at66/69.
    expect(starts[2]).toBe(12);
    expect(starts[11]).toBe(66);
    expect(starts[12]).toBe(69);
    expect(rows(section("Verse 1"))[0]).toContain("[C] heard");
  });

  it("puts the short fourth/fifth changes on their checked words and keeps the pickup before C", () => {
    const verseRows = rows(section("Verse 1"));
    expect(verseRows[1]).toBe("| [C] David [Am] pleased |");
    expect(verseRows[2]).toBe("| [F] you [G] care | [C] do [G] — |");
    const shortChanges = verseRows[3];
    expect(shortChanges).toBe("| [C] goes [F] fourth [G] fifth |");
    expect(inlineWordCues(HALLELUJAH_BODY).filter(({ id }) => [4, 6, 7, 10, 11, 12, 13].includes(id))).toEqual([
      { id: 4, cue: "David" }, { id: 6, cue: "you" }, { id: 7, cue: "care" },
      { id: 10, cue: "goes" }, { id: 11, cue: "fourth" }, { id: 12, cue: "fifth" },
      { id: 13, cue: "minor" },
    ]);
    expect(chordTimeline(section("Verse 1")).slice(8, 11).map(({ chord, beats }) => [chord, beats / 3]))
      .toEqual([["C", 2], ["F", 1], ["G", 1]]);
  });

  it("keeps existing sparse phrase cues in flowing rows and gives refrain holds their full bars", () => {
    expect(rows(HALLELUJAH_BODY)).toHaveLength(34);
    for (let n = 1; n <= 4; n++) {
      const body = section(`Verse ${n}`);
      expect(rows(body)).toHaveLength(6);
      expect(expanded(body)).toHaveLength(96);
    }
    expect(expanded(section("Chorus"))).toHaveLength(60);
    expect(chordTimeline(section("Chorus")).map(({ beats }) => beats)).toEqual([12, 12, 12, 6, 6, 12]);
    for (const row of rows(HALLELUJAH_BODY)) {
      const parsed = bars(row);
      for (const { chords } of parsed)
        for (let n = 1; n < chords.length; n++) expect(chords[n]).not.toBe(chords[n - 1]);
    }
    expect(rows(section("Outro"))).toHaveLength(1);
    expect(expanded(section("Outro")).at(-1)).toBe("C");
  });

  it("keeps timing portable and attributes the verified arrangement scope", () => {
    const song = { id: "hallelujah", title: "Hallelujah", artist: "Leonard Cohen", key: HALLELUJAH_KEY, capo: 0, bpm: HALLELUJAH_BPM, body: HALLELUJAH_BODY, favorite: false, kind: "chart" as const };
    expect(fromChordPro(toChordPro(song)).body).toBe(HALLELUJAH_BODY);
    const copied = songCopyText(song, { shift: 2, rate: 90 }, false, {
      url: "https://chordbook.freeappstore.online/song/leonard-cohen-hallelujah",
      source: "Standard chord chart: Hallelujah", lessonVersion: "leonard-cohen-hallelujah-bar-changes-4",
    });
    const imported = fromChordPro(copied);
    expect(ticksPerPulse(imported.body)).toBe(3);
    expect(imported.bpm).toBe(151);
    expect(imported.body).toContain("[D]");
    expect(copied).toContain("Displayed tempo: 50 dotted-quarter BPM; ChordPro tempo: 151 eighth-note ticks/min");
    expect(copied).toContain("tempo: 90% of 56 dotted-quarter BPM");
    expect(copied).toContain("lesson version: leonard-cohen-hallelujah-bar-changes-4");
    expect(HALLELUJAH_NOTE).toContain("MN0053359");
    expect(HALLELUJAH_NOTE).toContain("MN0115783");
    expect(HALLELUJAH_NOTE).toContain("The word under a chord is where that chord starts");
  });

  it("only groups an explicitly marked compound-meter chart with complete main beats", () => {
    expect(ticksPerPulse(HALLELUJAH_BODY.replace("{pulse: 3}", ""))).toBe(1);
    expect(ticksPerPulse("{time: 4/4}\n{pulse: 3}\n[C]held")).toBe(1);
    expect(ticksPerPulse("{time: 6/8}\n{pulse: 3}\n{beats: 2,4}\n[C]one [G]two")).toBe(1);
    expect(ticksPerPulse("{time: 6/8}\n{pulse: 3}\n{pickup: 1}\n{beats: 3}\n[C]one")).toBe(1);
    expect(ticksPerPulse("{time: 6/8}\n{pulse: 0}\n[C]held")).toBe(1);
  });
});
