import { describe, expect, it } from "vitest";
import { chordTimeline, initialMeter, parseLine } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { AULD_LANG_SYNE_BODY, AULD_LANG_SYNE_BPM, AULD_LANG_SYNE_KEY, AULD_LANG_SYNE_NOTE } from "./auld-lang-syne";

const lines = AULD_LANG_SYNE_BODY.split("\n").filter((line) => line.includes("["));
const lyrics = lines.map((line) => parseLine(line).map(({ text }) => text).join("").trim());

describe("Auld Lang Syne traditional practice chart", () => {
  it("keeps the existing three sections and their natural four-line phrasing", () => {
    expect(lyrics).toEqual([
      "Should auld acquaintance be forgot,", "And never brought to mind?",
      "Should auld acquaintance be forgot,", "And auld lang syne?",
      "For auld lang syne, my dear,", "For auld lang syne,",
      "We'll take a cup of kindness yet,", "For auld lang syne.",
      "And surely ye'll be your pint-stowp,", "And surely I'll be mine!",
      "And we'll tak a cup o' kindness yet,", "For auld lang syne.",
    ]);
    expect(AULD_LANG_SYNE_BODY).not.toMatch(/\(beat|\|/);
  });

  it("counts the pickup and final partial bar across three eight-bar cycles", () => {
    const events = chordTimeline(AULD_LANG_SYNE_BODY);
    expect(initialMeter(AULD_LANG_SYNE_BODY).label).toBe("4/4");
    expect(events).toHaveLength(28);
    expect(events.reduce((sum, { beats }) => sum + beats, 0)).toBe(96);
    expect(events[0]).toMatchObject({ chord: "G", beats: 1, barBeat: 3, first: false });
    expect(events.at(-1)).toMatchObject({ chord: "G", beats: 3, barBeat: 0, first: true });
    // Each section's ending carries the next section's pickup; their source
    // line breaks do not cause an extra chord partway through the same bar.
    for (let i = 1; i < events.length; i++) {
      if (events[i].chord === events[i - 1].chord) expect(events[i].first).toBe(true);
    }
    expect(events.slice(0, 10).reduce((n, e) => n + e.beats, 0)).toBe(33);
    expect(events.slice(10, 19).reduce((n, e) => n + e.beats, 0)).toBe(32);
    expect(events.slice(19).reduce((n, e) => n + e.beats, 0)).toBe(31);
  });

  it("places the checked bar starts and split-bar harmony on their word cues", () => {
    let at = 0;
    const events = chordTimeline(AULD_LANG_SYNE_BODY).map((event) => {
      const start = at; at += event.beats; return { ...event, start };
    });
    expect(events.find((e) => e.start === 5)).toMatchObject({ chord: "D7", beats: 4 });
    expect(events.find((e) => e.start === 9)).toMatchObject({ chord: "G", beats: 4 });
    expect(events.find((e) => e.start === 13)).toMatchObject({ chord: "C", beats: 4 });
    expect(events.find((e) => e.start === 25)).toMatchObject({ chord: "G", beats: 2 });
    expect(events.find((e) => e.start === 27)).toMatchObject({ chord: "Am", beats: 2, barBeat: 2 });
    expect(events.find((e) => e.start === 49)).toMatchObject({ chord: "G", beats: 4 });
    expect(events.find((e) => e.start === 53)).toMatchObject({ chord: "D7", beats: 4 });
    expect(events.find((e) => e.start === 81)).toMatchObject({ chord: "G", beats: 4 });
    expect(lines[0]).toContain("[D7]be forgot");
    expect(lines[1]).toContain("[G]never brought to [C]mind");
    expect(lines[3]).toContain("[G]auld [Am]lang [G]syne");
    expect(parseLine(lines[10])[0]).toEqual({ chord: "", text: "And we'll " });
  });

  it("keeps the practice pulse, portable timings and provenance", () => {
    const song = { id: "auld-lang-syne", title: "Auld Lang Syne", artist: "Traditional · Public domain", key: AULD_LANG_SYNE_KEY, bpm: AULD_LANG_SYNE_BPM, capo: 0, favorite: false, kind: "traditional" as const, body: AULD_LANG_SYNE_BODY };
    expect(AULD_LANG_SYNE_KEY).toBe("G");
    expect(AULD_LANG_SYNE_BPM).toBe(90);
    expect(fromChordPro(toChordPro(song)).body).toBe(AULD_LANG_SYNE_BODY);
    expect(AULD_LANG_SYNE_NOTE).toContain("liederseiten.de");
    expect(AULD_LANG_SYNE_NOTE).toContain("natunelist.net");
    expect(AULD_LANG_SYNE_NOTE).toContain("quarter-note pulse");
  });
});
