import { expect, it } from "vitest";
import { plainTitle, searchText, songKeys } from "./song-names";
import { loadTitles, matchTitles, type SongTitle } from "./song-titles";

const title = (title: string, artist: string): SongTitle => ({ title, artist, year: "2000", text: ` ${searchText(`${title} ${artist}`)}` });

it("treats versions and shared credits as one song", () => {
  expect(plainTitle("Red (Taylor's Version)")).toBe("Red");
  expect(plainTitle("Heroes - 2017 Remaster")).toBe("Heroes");
  expect(plainTitle("Alive (Live at the Gorge)")).toBe("Alive");
  expect(plainTitle("(Sittin' On) The Dock of the Bay")).toBe("(Sittin' On) The Dock of the Bay");
  expect(songKeys("Under Pressure", "Queen & David Bowie")).toEqual(expect.arrayContaining(songKeys("Under Pressure (Remastered)", "Queen")));
  expect(songKeys("Yesterday", "The Beatles")).toEqual(songKeys("Yesterday", "Beatles"));
  const other = new Set(songKeys("Hello", "Adele"));
  expect(songKeys("Hello", "Lionel Richie").some((key) => other.has(key))).toBe(false);
});

it("suggests titles that start with what was typed first, with or without apostrophes", () => {
  const all = [title("You Won't Stop", "Don't Look"), title("Don't Stop", "Fleetwood Mac"), title("Stopping", "Donna")];
  expect(matchTitles(all, "dont stop", 5).map((t) => t.title)).toEqual(["Don't Stop", "You Won't Stop"]);
  expect(matchTitles(all, "fleetwood don’t", 5).map((t) => t.title)).toEqual(["Don't Stop"]);
  expect(matchTitles(all, "stop", 1)).toHaveLength(1);
  expect(matchTitles(all, "  ", 5)).toEqual([]);
});

it("lists thousands of songs, recent ones too, each once per artist", async () => {
  const all = await loadTitles();
  expect(all.length).toBeGreaterThan(30_000);
  expect(all.every((t) => t.title && t.artist && /^\d{4}$/.test(t.year))).toBe(true);
  const seen = new Set<string>(), twice: string[] = [];
  for (const t of all) {
    const keys = songKeys(t.title, t.artist);
    if (keys.some((key) => seen.has(key))) twice.push(`${t.title} | ${t.artist}`);
    keys.forEach((key) => seen.add(key));
  }
  expect(twice).toEqual([]);
  expect(matchTitles(all, "espresso sabrina", 3)[0]).toMatchObject({ title: "Espresso", artist: "Sabrina Carpenter", year: "2024" });
  expect(matchTitles(all, "whats up 4 non", 3)[0]).toMatchObject({ artist: "4 Non Blondes" }); // not a cover
});
