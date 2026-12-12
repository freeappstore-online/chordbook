import { useEffect, useState } from "react";
import type { SongName } from "./find-song";
import { searchText } from "./song-names";

// Names of songs to have AI find (#113): suggestions only, no lyrics or chords.
// Best known first, one per song and artist; rebuilt by scripts/song-titles.ts.
export interface SongTitle extends SongName { year: string; text: string }

let titles: Promise<SongTitle[]> | undefined;
// Its own file, read when someone first searches.
export const loadTitles = () => (titles ??= import("./song-titles.txt?raw").then(({ default: list }) =>
  list.trim().split("\n").map((line) => {
    const [title, artist, year] = line.split("|");
    return { title, artist, year, text: ` ${searchText(`${title} ${artist}`)}` };
  })));

// Each typed word starts a word of the title or artist; titles that start with
// what was typed come first.
export function matchTitles(all: SongTitle[], query: string, limit: number, skip: (title: SongTitle) => boolean = () => false): SongTitle[] {
  const typed = searchText(query), terms = typed.split(" ").filter(Boolean);
  if (!terms.length) return [];
  const first: SongTitle[] = [], rest: SongTitle[] = [];
  for (const title of all) {
    if (!terms.every((term) => title.text.includes(` ${term}`)) || skip(title)) continue;
    (title.text.startsWith(` ${typed}`) ? first : rest).push(title);
    if (first.length === limit) break;
  }
  return [...first, ...rest].slice(0, limit);
}

// The titles once `wanted`; none until they have loaded.
export function useTitles(wanted: boolean) {
  const [all, setAll] = useState<SongTitle[]>([]);
  useEffect(() => {
    if (wanted) void loadTitles().then(setAll, () => { titles = undefined; });
  }, [wanted]);
  return all;
}
