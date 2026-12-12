import { describe, expect, it } from "vitest";
import {
  CATALOG,
  filterCatalog,
  catalogSong,
  catalogBySlug,
  identity,
  songSlug,
} from "./catalog";
import { chordsIn, isChordToken } from "./chords";
import { validSongs } from "./song";
describe("expanded catalog", () => {
  it("contains a large unique collection with real playable sheets and practice palettes", () => {
    expect(CATALOG.length).toBeGreaterThan(750);
    expect(CATALOG.filter((s) => s.kind === "sheet").length).toBeGreaterThan(
      50,
    );
    // Charted songs turn from starters into charts.
    expect(
      CATALOG.filter((s) => s.kind === "starter" || s.kind === "chart").length,
    ).toBeGreaterThan(200);
    expect(new Set(CATALOG.map((s) => s.id)).size).toBe(CATALOG.length);
    console.log(
      "Catalog:",
      CATALOG.length,
      "sheets:",
      CATALOG.filter((s) => s.kind === "sheet").length,
      "starters:",
      CATALOG.filter((s) => s.kind === "starter").length,
      "references:",
      CATALOG.filter((s) => s.kind === "reference").length,
    );
  });
  it("builds valid, exportable songs and only assigns chords to actual palettes", () => {
    // Each entry must be a valid library song (a library holds at most 1000).
    expect(CATALOG.every((e) => validSongs([catalogSong(e)]))).toBe(true);
    for (const entry of CATALOG) {
      const song = catalogSong(entry);
      for (const chord of chordsIn(song.body))
        expect(isChordToken(chord)).toBe(true);
      if (entry.kind === "reference")
        expect(chordsIn(song.body)).toHaveLength(0);
      else expect(chordsIn(song.body).length).toBeGreaterThan(0);
    }
  });
  it("searches by multiple words with accents and punctuation normalized", () => {
    expect(
      filterCatalog("beatles blackbird", "all", "all", "featured").map(
        (s) => s.title,
      ),
    ).toEqual(["Blackbird"]);
    expect(
      filterCatalog("frere jacques", "all", "sheet", "title").map(
        (s) => s.title,
      ),
    ).toEqual(["Frère Jacques"]);
    expect(filterCatalog("dont stop me now", "all", "all", "title").map((s) => s.title)).toEqual(["Don't Stop Me Now"]);
    expect(identity("Knockin’ on Heaven’s Door", "Bob Dylan")).toBe(
      identity("Knockin' on Heaven's Door", "Bob Dylan"),
    );
  });
  it("combines genre and availability, sorts results, and returns no fabricated matches", () => {
    const carols = filterCatalog("", "Christmas", "sheet", "title");
    expect(carols.length).toBeGreaterThan(5);
    expect(
      carols.every((s) => s.kind === "sheet" && s.genre === "Christmas"),
    ).toBe(true);
    expect(carols.map((s) => s.title)).toEqual(
      carols.map((s) => s.title).sort((a, b) => a.localeCompare(b)),
    );
    expect(
      filterCatalog("not-a-real-song-xyz", "all", "all", "featured"),
    ).toEqual([]);
    const starters = filterCatalog("radiohead", "all", "starter", "title");
    expect(starters.length).toBeGreaterThan(0);
    expect(starters.every((s) => s.kind === "starter")).toBe(true);
  });
  it("gives every catalog song a unique address that survives adding it", () => {
    const slugs = CATALOG.map((e) => songSlug(catalogSong(e)));
    expect(new Set(slugs).size).toBe(slugs.length);
    const entry = CATALOG.find((e) => e.title === "Shake It Off")!;
    const added = catalogSong(entry);
    expect(songSlug(added)).toBe("taylor-swift-shake-it-off");
    expect(catalogBySlug(songSlug(added))).toBe(entry);
  });
});
