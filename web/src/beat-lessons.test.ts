import { expect, it } from "vitest";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong, songSlug } from "./catalog";
import { LIBRARY } from "./library";
import { chordTimeline } from "./timeline";
import { songCopyText } from "./song-copy";
import { PREPARED_CHARTS } from "./prepared-charts";
import legacy from "./fixtures/amazing-grace-legacy.cho?raw";
import longHolds from "./fixtures/amazing-grace-long-holds.cho?raw";
import legacyHallelujah from "./fixtures/hallelujah-legacy.cho?raw";

it("shows the current standard lesson independently of old, imported and customized saved bodies", () => {
  for (const body of [legacy, longHolds, "Am[C]azing gr[C]ace, how [F]sweet the [C]sound,\nThat saved a wretch like [G]me!"]) {
    const saved = Object.freeze({ ...LIBRARY[0], id: "e1ce3162-f1bc-4f79-bf25-e4dba63ab001", key: "C", body, favorite: true, bpm: 72, capo: 2, shift: -2, labels: ["My set"] });
    expect(songSlug(saved)).toBe("e1ce3162-f1bc-4f79-bf25-e4dba63ab001");
    const lesson = beatLesson(saved, songSlug(saved))!;
    expect(lesson.song).toEqual({ ...saved, key: "C", body: expect.any(String), note: LIBRARY[0].note });
    expect(chordTimeline(lesson.song.body)).toHaveLength(88);
    expect(chordTimeline(lesson.song.body).reduce((n, { beats }) => n + beats, 0)).toBe(192);
    expect(chordTimeline(lesson.song.body).some(({ beats }) => beats === 3)).toBe(true);
    expect(lesson.song.body).toContain("[C]saved");
    expect(lesson.song.body).toContain("[G7]like");
    expect(saved.body).toBe(body);
    expect(lesson.source).toContain("Standard chord chart");
    expect(lesson.version).toBe("amazing-grace-bar-changes-4");
    const copy = songCopyText(lesson.song, { shift: 2, rate: 90 }, false, {
      url: "https://chordbook.freeappstore.online/song/amazing-grace", source: lesson.source, lessonVersion: lesson.version,
    });
    expect(copy).toContain("{key: D}");
    expect(copy).toContain("[D]saved");
    expect(copy).toContain("View source: Standard chord chart: Amazing Grace; lesson version: amazing-grace-bar-changes-4");
    expect(copy).not.toContain("Am[C]azing");
  }
});

it("preserves major-key spelling and does not assign a prepared lesson to unrelated songs", () => {
  expect(beatLesson({ ...LIBRARY[0], key: "Bb" }, "amazing-grace")?.song.body).toContain("[Bb]saved");
  expect(beatLesson({ ...LIBRARY[0], key: "Am" }, "amazing-grace")?.song.key).toBe("G");
  expect(beatLesson(LIBRARY[4], "oh-susanna")).toBeUndefined();
  expect(beatLesson({ ...LIBRARY[0], id: "private", artist: "Different musician" }, "private")).toBeUndefined();
});

it("opens each checked chart independently of a customized saved arrangement", () => {
  for (const [slug, metadata] of Object.entries(PREPARED_CHARTS)) {
    const standard = catalogSong(catalogBySlug(slug)!);
    const saved = Object.freeze({ ...standard, body: "[G]My own words", bpm: 64, capo: 3, favorite: true });
    const lesson = beatLesson(saved, slug)!;
    expect(lesson.song.body).toBe(standard.body);
    expect(lesson.song.body).toMatch(/\{time:/);
    expect(lesson.song).toMatchObject({ id: saved.id, bpm: 64, capo: 3, favorite: true });
    expect(lesson.cueOnly).toBe(metadata.cueOnly);
    expect(lesson.version).toBe(`${slug}-bar-changes-${metadata.version}`);
    expect(saved.body).toBe("[G]My own words");
  }
});

it("keeps a saved minor base key when transposing a checked minor arrangement", () => {
  const standard = catalogSong(catalogBySlug("scarborough-fair")!);
  const saved = Object.freeze({ ...standard, key: "Dm", body: "[Dm]My personal arrangement", bpm: 72, capo: 2 });
  const lesson = beatLesson(saved, "scarborough-fair")!;
  expect(lesson.song.key).toBe("Dm");
  expect(lesson.song.body).toContain("[Dm]");
  expect(lesson.song).toMatchObject({ bpm: 72, capo: 2 });
  expect(saved.body).toBe("[Dm]My personal arrangement");
  expect(beatLesson({ ...saved, key: "C" }, "scarborough-fair")?.song.key).toBe(standard.key);
});

it("explains eighth-note dots and preserves the checked chart's source note", () => {
  for (const slug of ["greensleeves", "the-animals-house-of-the-rising-sun"]) {
    const standard = catalogSong(catalogBySlug(slug)!);
    const lesson = beatLesson(standard, slug)!;
    expect(lesson.hint).toContain("dots count eighth notes");
    expect(lesson.song.note).toBe(standard.note);
    expect(standard.note).toMatch(/eighth/i);
  }
  const approved = beatLesson(LIBRARY[0], "amazing-grace")!;
  expect(approved.version).toBe("amazing-grace-bar-changes-4");
  expect(approved.song.body).toBe(LIBRARY[0].body);
});

it("uses the checked Hallelujah tick tempo for its exact old default without rewriting personal data", () => {
  const standard = catalogSong(catalogBySlug("leonard-cohen-hallelujah")!);
  const saved = Object.freeze({ ...standard, body: legacyHallelujah, bpm: 60, capo: 2 });
  expect(beatLesson(saved, "leonard-cohen-hallelujah")?.song).toMatchObject({ bpm: 168, capo: 2 });
  expect(saved).toMatchObject({ bpm: 60, body: legacyHallelujah });
  expect(beatLesson({ ...saved, bpm: 72 }, "leonard-cohen-hallelujah")?.song.bpm).toBe(72);
  expect(beatLesson({ ...saved, body: "[C]My own arrangement" }, "leonard-cohen-hallelujah")?.song.bpm).toBe(60);
});
