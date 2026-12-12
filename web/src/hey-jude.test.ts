import { describe, expect, it } from "vitest";
import { catalogBySlug, catalogSong } from "./catalog";
import { chordTimeline } from "./timeline";
import { PREPARED_CHARTS } from "./prepared-charts";

describe("Hey Jude limited source review", () => {
  const song = catalogSong(catalogBySlug("the-beatles-hey-jude")!);

  it("matches the official second-verse cue without inventing its omitted word", () => {
    const verse = song.body.split("{section: Verse 2}\n")[1].split("{section:")[0];
    expect(verse.startsWith("Jude don't…\n")).toBe(true);
  });

  it("retains the current practice clock while its musical onset review is incomplete", () => {
    const timeline = chordTimeline(song.body);
    expect(song).toMatchObject({ key: "D", capo: 3, bpm: 74 });
    expect(timeline).toHaveLength(90);
    expect(timeline.reduce((sum, event) => sum + event.beats, 0)).toBe(344);
    expect(PREPARED_CHARTS["the-beatles-hey-jude"]).toBeUndefined();
  });

  it("carries the source roles and limits through catalog song information", () => {
    expect(song.note).toContain("Phrase-start hints are lyric reminders");
    expect(song.note).toContain("not exact chord/word or beat onsets");
    expect(song.note).toContain("musical onset review remains incomplete");
    expect(song.note).toContain("https://www.thebeatles.com/hey-jude");
    expect(song.note).toContain("https://beatlesnotes.fyi/note-hj");
  });
});
