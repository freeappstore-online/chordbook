// Song names only. No imports: scripts/song-titles.ts runs this file in Node.
export function normalizeSearch(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}
// "dont" typed on a phone finds "Don't".
export const searchText = (text: string) => normalizeSearch(text.replace(/['’]/g, ""));

const VERSION = /^(live|feat|ft|featuring|with|remix|remaster(ed)?|acoustic)\b|\b(remix|mix|remaster(ed)?|version|edit|demo|live|acoustic)$/;
// "Song (Live at Wembley)", "Song (Taylor's Version)" and "Song - 2011 Remaster" are "Song".
export function plainTitle(title: string) {
  const plain = title
    .replace(/\s*[([]([^()[\]]*)[)\]]/g, (all, inside: string) => (VERSION.test(normalizeSearch(inside)) ? "" : all))
    .replace(/\s+[-–]\s+(.*)$/, (all, after: string) => (VERSION.test(normalizeSearch(after)) ? "" : all))
    .trim();
  return plain || title;
}

const CREDITS = /\s*(?:[,/&+·]|\band\b|\bfeat(?:uring|\.)?|\bft\.?|\bwith\b|\bx\b)\s*/i;
// One key per credited artist: songs that share a key are the same song by the same artist.
export function songKeys(title: string, artist: string): string[] {
  const song = searchText(plainTitle(title));
  return [artist, ...artist.split(CREDITS)]
    .map((name) => searchText(name.trim().replace(/^the\s+(?=\S)/i, "")))
    .filter(Boolean)
    .map((name) => `${name}:${song}`);
}
