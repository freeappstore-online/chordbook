import { describe, expect, it } from "vitest";
import {
  transpose,
  parseLine,
  fromChordPro,
  inlineChords,
  toChordPro,
  validSongs,
  chordsIn,
  chordTimeline,
  beatsPerBar,
  initialMeter,
  isEmptyBody,
  newSong,
  bassPitch,
  bars,
  BAR_LINE,
  leadIn,
} from "./music";
import { LIBRARY, POPULAR, popularStarter } from "./library";
describe("guitar chord sheets", () => {
  it("transposes roots and slash basses without changing chord quality", () => {
    expect(transpose("F#m7/C#", 2)).toBe("G#m7/D#");
    expect(transpose("Bbmaj7/F", -2, true)).toBe("Abmaj7/Eb");
    expect(transpose("Am", -14)).toBe("Gm");
    expect(transpose("C", 12)).toBe("C");
    expect(transpose("N.C.", 2)).toBe("N.C.");
  });
  it("preserves lyric spacing and associates chords with the following text", () => {
    expect(parseLine("Before [G]hello [C]world")).toEqual([
      { chord: "", text: "Before " },
      { chord: "G", text: "hello " },
      { chord: "C", text: "world" },
    ]);
    expect(parseLine("[Am]    [G]")).toEqual([
      { chord: "Am", text: "    " },
      { chord: "G", text: "" },
    ]);
    expect(chordsIn("[G]test [G]again [D/F#]end")).toEqual(["G", "D/F#"]);
  });
  it("round trips title, minor key, capo, tempo and lyrics through ChordPro", () => {
    const original = { ...LIBRARY[1], capo: 3, bpm: 116 };
    const imported = fromChordPro(toChordPro(original));
    expect(imported.title).toBe(original.title);
    expect(imported.body).toBe(original.body);
    expect(imported.key).toBe("Am");
    expect(imported.capo).toBe(3);
    expect(imported.bpm).toBe(116);
  });
  it("rejects malformed storage while accepting all included songs and starters", () => {
    expect(validSongs(LIBRARY)).toBe(true);
    expect(validSongs(POPULAR.map(popularStarter))).toBe(true);
    expect(validSongs([{ ...LIBRARY[0], capo: 99 }])).toBe(false);
    expect(validSongs([{ ...LIBRARY[0], shift: -3 }])).toBe(true);
    expect(validSongs([{ ...LIBRARY[0], shift: 12 }])).toBe(false);
    expect(validSongs([{ title: "bad" }])).toBe(false);
  });
  it("folds chords-over-lyrics text into ChordPro and leaves ChordPro alone", () => {
    expect(
      inlineChords(
        "[Verse 1]\r\nG       C\r\nAmazing grace\r\n    D7\r\nHi\r\n\r\nChorus:\r\nAm  |  Dm7b5 x2",
      ),
    ).toBe(
      "{section: Verse 1}\n[G]Amazing [C]grace\nHi  [D7]\n\n{section: Chorus}\n[Am]  |  [Dm7b5] x2",
    );
    const chordPro = "{section: Verse}\n[G]Amazing [C]grace\n[Am] [G]\nA line";
    expect(inlineChords(chordPro)).toBe(chordPro);
    expect(fromChordPro("{title: Demo}\nG\nHello").body).toBe("[G]Hello");
  });
  it("bounds imported files and ignores invalid metadata", () => {
    expect(() => fromChordPro("x".repeat(200001))).toThrow();
    expect(
      fromChordPro("{capo: 99}\n{tempo: -1}\n{key: banana}\n[C]Hello").capo,
    ).toBe(0);
  });
  it("imports a tempo outside the song range at the nearest allowed tempo", () => {
    expect(fromChordPro("{tempo: 20}\n[C]Hello").bpm).toBe(30);
    expect(fromChordPro("{tempo: 438}\n[C]Hello").bpm).toBe(240);
    expect(fromChordPro("{tempo: -1}\n[C]Hello").bpm).toBe(90);
  });
  it("reads a bar's chords and the word its chord lands on", () => {
    expect(bars("| [Am] | [C] late | [G] [D] | [C] find [G] times |")).toEqual([
      { chords: ["Am"], words: [""] },
      { chords: ["C"], words: ["late"] },
      { chords: ["G", "D"], words: ["", ""] },
      { chords: ["C", "G"], words: ["find", "times"] },
    ]);
  });
  it("reads a bar line's lead-in words", () => {
    const row = "When I | [C] find [G] times |";
    expect(BAR_LINE.test(row)).toBe(true);
    expect(leadIn(row)).toBe("When I");
    expect(leadIn("| [C] |")).toBe("");
    expect(BAR_LINE.test("a | b")).toBe(false);
    expect(chordTimeline(row).map((t) => t.chord)).toEqual(["C", "G"]);
  });
  it("times chart bars and lyric chords for play-along", () => {
    const chart =
      "{time: 3/4}\n{section: Verse}\nCue…\n| [C] | [G] [D] |\n[Am]la [F]la";
    expect(beatsPerBar(chart)).toBe(3);
    expect(beatsPerBar("| [C] |")).toBe(4);
    expect(chordTimeline(chart)).toEqual([
      { chord: "C", beats: 3, first: true, meter: "3/4" },
      { chord: "G", beats: 1, first: true, meter: "3/4" },
      { chord: "D", beats: 2, first: false, meter: "3/4" },
      { chord: "Am", beats: 3, first: true, meter: "3/4" },
      { chord: "F", beats: 3, first: true, meter: "3/4" },
    ]);
  });
  it("reports a default meter and preserves the denominator", () => {
    expect(initialMeter("[C]Hello")).toEqual({ beats: 4, label: "4/4" });
    expect(initialMeter("{time: 6/8}\n[C]Hello")).toEqual({ beats: 6, label: "6/8" });
    expect(chordTimeline("[C]Hello")[0].meter).toBe("4/4");
    expect(chordTimeline("{time: 6/8}\n[C]Hello")[0].meter).toBe("6/8");
  });
  it("follows a meter change in the body", () => {
    const chart = "{time: 4/4}\n| [C] |\n{time: 3/4}\n| [G] [D] |\n[Am]la";
    expect(chordTimeline(chart)).toEqual([
      { chord: "C", beats: 4, first: true, meter: "4/4" },
      { chord: "G", beats: 1, first: true, meter: "3/4" },
      { chord: "D", beats: 2, first: false, meter: "3/4" },
      { chord: "Am", beats: 3, first: true, meter: "3/4" },
    ]);
    expect(beatsPerBar(chart)).toBe(4);
  });
  it("treats a body of only section headers as empty", () => {
    expect(isEmptyBody(newSong().body)).toBe(true);
    expect(isEmptyBody("{section: Verse}\n\n{section: Chorus}\n")).toBe(true);
    expect(isEmptyBody("{section: Verse}\nHello")).toBe(false);
    expect(isEmptyBody("| [G] | [C] |")).toBe(false);
  });
  it("keeps flats as written and transposes extended chords", () => {
    expect(transpose("Bb", 0)).toBe("Bb");
    expect(transpose("Dm7b5", 2)).toBe("Em7b5");
    expect(transpose("E7#9/G#", -2, true)).toBe("D7#9/Gb");
  });
  it("keeps ChordPro lyric lines that read like section names", () => {
    expect(
      fromChordPro("{title: T}\n{section: Verse}\nIntro\n[G]Hi").body,
    ).toBe("{section: Verse}\nIntro\n[G]Hi");
  });
  it("finds a chord's bass note: the slash bass, else the root", () => {
    expect(bassPitch("C")).toBe(0);
    expect(bassPitch("F#m7")).toBe(6);
    expect(bassPitch("D/F#")).toBe(6);
    expect(bassPitch("Bbmaj7/Ab")).toBe(8);
    expect(bassPitch("N.C.")).toBeUndefined();
  });
});

it("validates lyric-line durations and does not carry mismatched timing into another line", () => {
  const body = "{time: 3/4}\n{pickup: 1}\n{beats: 6,1,2}\n[G]Amazing [D7]how [Em]sweet\n{beats: 2}\n[C]two [G]chords\n[D]ordinary";
  expect(chordTimeline(body).map(({ beats }) => beats)).toEqual([6, 1, 2, 3, 3, 3]);
  expect(chordTimeline(body).slice(0, 3).map(({ barBeat, first }) => [barBeat, first])).toEqual([[2, false], [2, false], [0, true]]);
  for (const bad of ["0,3", "13,3", "1.5,3", "oops"]) {
    expect(chordTimeline(`{beats: ${bad}}\n[C]one [G]two`).map(({ beats }) => beats)).toEqual([4, 4]);
  }
});

it("times one-beat pickup and partial bar cells without changing ordinary full bars", () => {
  const body = "{time: 3/4}\n{pickup: 1}\n{beats: 1}\n| [G] A- |\n| [G] maz- [G] — [G] ing |\n{beats: 1,1}\n| [G] — [G] — |";
  expect(chordTimeline(body).map(({ beats }) => beats)).toEqual([1, 1, 1, 1, 1, 1]);
  expect(chordTimeline(body).map(({ first }) => first)).toEqual([false, true, false, false, true, false]);
  expect(chordTimeline("{time: 3/4}\n{beats: 1}\n| [G] one [D] two |").map(({ beats }) => beats)).toEqual([1, 2]);
});
