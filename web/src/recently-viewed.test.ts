import { describe, expect, it } from "vitest";
import { CATALOG, catalogSong } from "./catalog";
import type { Song } from "./music";
import { RECENT_LIMIT, recentIdentity, recentPreferenceKey, recentSongs, rememberView, validRecentViews } from "./recently-viewed";

const personal: Song = { id: "personal", title: "My own song", artist: "Me", key: "D", bpm: 70, capo: 2, body: "[D]My words", kind: "original", favorite: false };

describe("recent song identities", () => {
  it("keeps only 30 unique entries, newest first, and bumps a reopened song even within one millisecond", () => {
    let views = [] as ReturnType<typeof rememberView>;
    for (let index = 0; index < 40; index++) views = rememberView(views, `saved:${index}`, 100);
    expect(views).toHaveLength(RECENT_LIMIT);
    expect(views[0].id).toBe("saved:39");
    expect(views.at(-1)?.id).toBe("saved:10");
    views = rememberView(views, "saved:20", 100);
    expect(views[0].id).toBe("saved:20");
    expect(new Set(views.map((view) => view.id)).size).toBe(RECENT_LIMIT);
    expect(views[0].viewedAt).toBeGreaterThan(views[1].viewedAt);
    expect(Object.keys(views[0])).toEqual(["id", "viewedAt"]);
    expect(validRecentViews(views)).toBe(true);
  });

  it("resolves current personal arrangements and catalog previews while skipping deleted or missing identities", () => {
    const entry = CATALOG.find((item) => item.title === "Hallelujah")!;
    const preview = catalogSong(entry);
    const own = { ...personal, id: "my-hallelujah", title: entry.title, artist: entry.artist };
    const views = [{ id: recentIdentity(preview), viewedAt: 4 }, { id: recentIdentity(personal), viewedAt: 3 }, { id: "saved:deleted", viewedAt: 2 }, { id: "catalog:missing", viewedAt: 1 }];
    expect(recentSongs(views, [own, personal])).toEqual([own, personal]);
    expect(recentSongs(views, [])[0]).toMatchObject({ title: entry.title, artist: entry.artist });
    expect(recentSongs(views, [])).toHaveLength(1);
  });

  it("separates guest and account preference keys, and rejects lyric copies or corrupt history", () => {
    expect(new Set([recentPreferenceKey(), recentPreferenceKey("one"), recentPreferenceKey("two")]).size).toBe(3);
    expect(validRecentViews([{ id: "saved:one", viewedAt: 10, body: "lyrics" }])).toBe(false);
    expect(validRecentViews([{ id: "unknown", viewedAt: 10 }])).toBe(false);
    expect(validRecentViews([{ id: "saved:one", viewedAt: Infinity }])).toBe(false);
    expect(validRecentViews(Array.from({ length: 31 }, () => ({ id: "saved:one", viewedAt: 10 })))).toBe(false);
  });
});
