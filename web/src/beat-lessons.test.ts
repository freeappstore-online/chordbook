import { expect, it } from "vitest";
import { beatLesson } from "./beat-lessons";
import { songSlug } from "./catalog";
import { LIBRARY } from "./library";
import { chordTimeline } from "./music";
import { songCopyText } from "./song-copy";
import legacy from "./fixtures/amazing-grace-legacy.cho?raw";
import longHolds from "./fixtures/amazing-grace-long-holds.cho?raw";

it("shows the current standard lesson independently of old, imported and customized saved bodies", () => {
  for (const body of [legacy, longHolds, "Am[C]azing gr[C]ace, how [F]sweet the [C]sound,\nThat saved a wretch like [G]me!"]) {
    const saved = Object.freeze({ ...LIBRARY[0], id: "e1ce3162-f1bc-4f79-bf25-e4dba63ab001", key: "C", body, favorite: true, bpm: 72, capo: 2, shift: -2, labels: ["My set"] });
    expect(songSlug(saved)).toBe("e1ce3162-f1bc-4f79-bf25-e4dba63ab001");
    const lesson = beatLesson(saved, songSlug(saved))!;
    expect(lesson.song).toEqual({ ...saved, key: "C", body: expect.any(String), note: LIBRARY[0].note });
    expect(chordTimeline(lesson.song.body)).toHaveLength(88);
    expect(chordTimeline(lesson.song.body).reduce((n, { beats }) => n + beats, 0)).toBe(192);
    expect(chordTimeline(lesson.song.body).some(({ beats }) => beats === 3)).toBe(true);
    expect(lesson.song.body).toContain("[C] saved");
    expect(lesson.song.body).toContain("[G7] like");
    expect(saved.body).toBe(body);
    expect(lesson.source).toContain("Standard chord chart");
    expect(lesson.version).toBe("amazing-grace-bar-changes-2");
    const copy = songCopyText(lesson.song, { shift: 2, rate: 90 }, false, {
      url: "https://chordbook.freeappstore.online/song/amazing-grace", source: lesson.source, lessonVersion: lesson.version,
    });
    expect(copy).toContain("{key: D}");
    expect(copy).toContain("[D] saved");
    expect(copy).toContain("View source: Standard chord chart: Amazing Grace; lesson version: amazing-grace-bar-changes-2");
    expect(copy).not.toContain("Am[C]azing");
  }
});

it("preserves major-key spelling and does not assign a prepared lesson to unrelated songs", () => {
  expect(beatLesson({ ...LIBRARY[0], key: "Bb" }, "amazing-grace")?.song.body).toContain("[Bb] saved");
  expect(beatLesson({ ...LIBRARY[0], key: "Am" }, "amazing-grace")?.song.key).toBe("G");
  expect(beatLesson(LIBRARY[1], "scarborough-fair")).toBeUndefined();
  expect(beatLesson({ ...LIBRARY[0], id: "private", artist: "Different musician" }, "private")).toBeUndefined();
});
