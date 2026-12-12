import { expect, it } from "vitest";
import { collectionChange, collectionMember } from "./collections";
import type { Song } from "./music";

const preview: Song = { id: "preview", title: "Hallelujah", artist: "Leonard Cohen", key: "C", capo: 0, bpm: 60, body: "[C]Cue", kind: "chart", favorite: false };

it("adding a preview to a setlist also saves it, once, without modifying the preview", () => {
  const first = collectionChange([], Object.freeze(preview), "setlist");
  expect(first.song.favorite).toBe(true);
  expect(first.songs).toHaveLength(1);
  const second = collectionChange(first.songs, { ...preview, id: "another-preview-id" }, "setlist");
  expect(second.songs).toBe(first.songs);
  expect(second.song).toBe(first.song);
  expect(second.changed).toBe(false);
  expect(preview.favorite).toBe(false);
});

it("reuses a personal arrangement and its position instead of overwriting it with the catalog", () => {
  const personal = Object.freeze({ ...preview, id: "my-import", body: "[D]My own lyrics", key: "D", bpm: 72, capo: 2, shift: -2, labels: ["Sunday"] });
  const unrelated = { ...preview, id: "unrelated", title: "Another song" };
  const next = collectionChange([unrelated, personal], preview, "setlist");
  expect(next.added).toBe(false);
  expect(next.songs).toEqual([unrelated, { ...personal, favorite: true }]);
  expect(personal.favorite).toBe(false);
  const removed = collectionChange(next.songs, preview, "remove-setlist");
  expect(removed.songs).toEqual([unrelated, personal]);
  expect(removed.songs).toHaveLength(2);
  expect(collectionChange(removed.songs, preview, "library").song).toEqual(personal);
});

it("matches normalized title and artist while keeping different artists separate", () => {
  const own = { ...preview, title: "Café Song", artist: "The Bard", id: "own" };
  expect(collectionMember([own], { ...own, id: "other", title: "Cafe Song", artist: "the bard" })).toBe(own);
  expect(collectionMember([own], { ...own, id: "other", artist: "Different artist" })).toBeUndefined();
  expect(collectionChange([], preview, "remove-setlist").songs).toEqual([]);
});

it("keeps songs with non-Latin titles apart and never matches a blank new song", () => {
  const first = { ...preview, id: "first", title: "Катюша", artist: "" };
  const second = { ...preview, id: "second", title: "Калинка", artist: "" };
  expect(collectionChange([first], second, "library").songs).toEqual([first, second]);
  expect(collectionMember([first], { ...first, id: "copy", title: "КАТЮША" })).toBe(first);
  const symbols = { ...preview, id: "symbols", title: "???", artist: "" };
  expect(collectionMember([first, symbols], { ...preview, id: "new", title: "", artist: "" })).toBeUndefined();
});
