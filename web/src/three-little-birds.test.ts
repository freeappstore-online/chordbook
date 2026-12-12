import { describe, expect, it } from "vitest";
import { bars, chordTimeline, initialMeter } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { transpose } from "./chords";
import { THREE_LITTLE_BIRDS_BODY, THREE_LITTLE_BIRDS_BPM, THREE_LITTLE_BIRDS_KEY, THREE_LITTLE_BIRDS_NOTE } from "./three-little-birds";

const section = (name: string) => "{time: 4/4}\n" + THREE_LITTLE_BIRDS_BODY.split(`{section: ${name}}\n`)[1].split("{section:")[0];
const events = (name: string) => chordTimeline(section(name));
const names = (name: string) => events(name).map(({ chord }) => chord);
const rows = (body: string) => body.split("\n").filter((line) => line.includes("["));

describe("Three Little Birds checked beginner chart", () => {
  it("keeps the quarter-note practice pulse and repeats the chord at every full bar", () => {
    expect(THREE_LITTLE_BIRDS_KEY).toBe("A");
    expect(THREE_LITTLE_BIRDS_BPM).toBe(74);
    expect(initialMeter(THREE_LITTLE_BIRDS_BODY).label).toBe("4/4");
    const timeline = chordTimeline(THREE_LITTLE_BIRDS_BODY);
    expect(timeline).toHaveLength(52);
    expect(timeline.reduce((sum, { beats }) => sum + beats, 0)).toBe(208);
    expect(timeline.every(({ beats, first, meter }) => beats === 4 && first && meter === "4/4")).toBe(true);
    expect(new Set(timeline.map(({ chord }) => chord))).toEqual(new Set(["A", "D", "E"]));
    expect(rows(THREE_LITTLE_BIRDS_BODY)).toHaveLength(13);
    expect(rows(THREE_LITTLE_BIRDS_BODY).every((line) => bars(line).length === 4)).toBe(true);
    expect(bars(THREE_LITTLE_BIRDS_BODY).length).toBeGreaterThan(0);
  });

  it("corrects the four-A intro and doubled choruses, retaining the checked eight-bar verses", () => {
    expect(names("Intro")).toEqual(["A", "A", "A", "A"]);
    for (const name of ["Chorus", "Chorus 2", "Chorus 3"])
      expect(names(name)).toEqual(["A", "A", "D", "A", "A", "A", "D", "A"]);
    for (const name of ["Verse 1", "Verse 2"])
      expect(names(name)).toEqual(["A", "E", "A", "D", "A", "E", "D", "A"]);
    expect(names("Outro")).toEqual(["A", "A", "D", "A", "A", "A", "D", "A"]);
    expect(names("Outro").at(-1)).toBe("A");
  });

  it("keeps the checked pickup under the preceding chord without adding a timing box", () => {
    expect(rows(section("Intro"))[0]).toContain("[A] (beat 4&) Don't");
    expect(events("Intro")).toHaveLength(4);
    expect(rows(section("Chorus"))[0]).toContain("[A] worry | [A] — | [D] every");
    // Seven isolated cue words in the whole chart; no invented verse cues.
    const cueWords = THREE_LITTLE_BIRDS_BODY.match(/\b(?:Don't|worry|every)\b/g) ?? [];
    expect(cueWords).toHaveLength(7);
    expect(rows(section("Verse 1")).join(" ")).not.toMatch(/Rise|morning|birds/);
  });

  it("round-trips bar timing and source scope through ChordPro and transpose", () => {
    const song = { id: "three-little-birds", title: "Three Little Birds", artist: "Bob Marley & The Wailers", key: THREE_LITTLE_BIRDS_KEY, capo: 0, bpm: THREE_LITTLE_BIRDS_BPM, body: THREE_LITTLE_BIRDS_BODY, favorite: false, kind: "chart" as const };
    const imported = fromChordPro(toChordPro(song));
    expect(imported.body).toBe(song.body);
    expect(chordTimeline(imported.body)).toEqual(chordTimeline(song.body));
    const moved = song.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, 2)}]`);
    expect(chordTimeline(moved).map(({ chord }) => chord)).toEqual(chordTimeline(song.body).map(({ chord }) => transpose(chord, 2)));
    expect(THREE_LITTLE_BIRDS_BODY).toContain("MN0092983");
    expect(THREE_LITTLE_BIRDS_BODY).toContain("finite practice outro");
    expect(THREE_LITTLE_BIRDS_NOTE).toContain("published edition marks 76");
    expect(THREE_LITTLE_BIRDS_NOTE).toContain("not a recording-synchronized transcription");
  });
});
