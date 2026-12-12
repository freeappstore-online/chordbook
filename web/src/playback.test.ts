// @vitest-environment happy-dom
import { afterEach, expect, it } from "vitest";
import { getPreference, setPreference } from "@freeappstore/sdk/persist";
import { CATALOG, catalogSong, songSlug } from "./catalog";
import { newSong } from "./music";
import { playbackDefaults, songPlayback, validPlayback, type SongPlayback } from "./playback";

afterEach(() => localStorage.clear());

it("restores independent song preferences without changing saved song defaults", () => {
  const song = Object.freeze({ ...newSong(), shift: -2, bpm: 120 });
  expect(songPlayback({}, "song-a", song)).toEqual({ shift: -2, rate: 100 });
  const preferences: SongPlayback = {
    "song-a": { shift: 3, rate: 80 },
    "song-b": { shift: -1, rate: 125 },
  };
  expect(setPreference("chordbook", "playback", preferences, validPlayback).ok).toBe(true);
  const restored = getPreference("chordbook", "playback", validPlayback);
  expect(restored.ok).toBe(true);
  if (!restored.ok || !restored.value) throw new Error("Preferences not restored");
  expect(songPlayback(restored.value, "song-a", song)).toEqual(preferences["song-a"]);
  expect(songPlayback(restored.value, "song-b", song)).toEqual(preferences["song-b"]);
  expect(songPlayback(restored.value, "song-c", song)).toEqual(playbackDefaults(song));
  expect(song.shift).toBe(-2);
  expect(song.bpm).toBe(120);
  expect(localStorage.getItem("fas:chordbook:songs")).toBeNull();
  expect(songPlayback({}, "constructor", song)).toEqual(playbackDefaults(song));
});

it("uses a stable identity when a catalog preview is recreated or added to the library", () => {
  const entry = CATALOG.find((entry) => entry.chart)!;
  expect(entry).toBeTruthy();
  const first = catalogSong(entry);
  const reopened = catalogSong(entry);
  expect(first.id).not.toBe(reopened.id);
  const identity = songSlug(first);
  expect(songSlug(reopened)).toBe(identity);
  const preferences: SongPlayback = { [identity]: { shift: 5, rate: 75 } };
  expect(songPlayback(preferences, songSlug(reopened), reopened)).toEqual({ shift: 5, rate: 75 });
  expect(songPlayback(preferences, songSlug({ ...first }), first)).toEqual({ shift: 5, rate: 75 });
});

it("rejects corrupt preference shapes and out-of-range playback values", () => {
  for (const value of [null, [], { song: null }, { song: { shift: 12, rate: 100 } },
    { song: { shift: 0.5, rate: 100 } }, { song: { shift: 0, rate: 24 } },
    { song: { shift: 0, rate: 201 } }, { song: { shift: 0, rate: "100" } }])
    expect(validPlayback(value)).toBe(false);
  for (const rate of [25, 200]) expect(validPlayback({ song: { shift: -11, rate } })).toBe(true);
});

it("remembers source choices per song while accepting older shift/rate preferences", () => {
  const preferences: SongPlayback = { "amazing-grace": { shift: 5, rate: 90, source: "saved" as const }, "the-beatles-let-it-be": { shift: 0, rate: 100 } };
  expect(setPreference("chordbook", "playback", preferences, validPlayback).ok).toBe(true);
  const result = getPreference("chordbook", "playback", validPlayback);
  expect(result.ok && result.value?.["amazing-grace"]).toEqual(preferences["amazing-grace"]);
  expect(result.ok && result.value?.["the-beatles-let-it-be"]).toEqual(preferences["the-beatles-let-it-be"]);
  expect(validPlayback({ song: { shift: 0, rate: 100, source: "unknown" } })).toBe(false);
});

it("persists each song's counting choice independently without changing its source or tempo", () => {
  const preferences: SongPlayback = {
    hallelujah: { shift: 2, rate: 90, source: "saved", pulse: 3 },
    another: { shift: -1, rate: 110, pulse: 1 },
  };
  expect(setPreference("chordbook", "playback", preferences, validPlayback).ok).toBe(true);
  const result = getPreference("chordbook", "playback", validPlayback);
  expect(result.ok && result.value).toEqual(preferences);
});
