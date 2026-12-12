// Rebuilds src/song-titles.txt, the names suggested by search and Find and add
// (#113): titles, artists and years only, from Wikidata (CC0). Run from web/:
//   node --experimental-strip-types scripts/song-titles.ts
import { writeFileSync } from "node:fs";
import { plainTitle, searchText, songKeys } from "../src/song-names.ts";

// A public copy of Wikidata that can answer this in one go; query.wikidata.org times out.
const SERVER = "https://qlever.dev/api/wikidata";
// Wikipedia-family sites with a page about the song: fewer is too obscure.
const MIN_PAGES = 2;
// Songs in English, and songs with no stated language when they, or their
// artist, come from an English-speaking country.
const ENGLISH = "?s wdt:P407 wd:Q1860 .";
const UNSTATED = `MINUS { ?s wdt:P407 ?any }
  { ?s wdt:P495 ?country } UNION { ?s wdt:P175/wdt:P27 ?country } UNION { ?s wdt:P175/wdt:P495 ?country }
  VALUES ?country { wd:Q30 wd:Q145 wd:Q16 wd:Q408 wd:Q27 wd:Q664 wd:Q766 }`;
const query = (which: string) => `
PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX wikibase: <http://wikiba.se/ontology#> PREFIX schema: <http://schema.org/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?s (SAMPLE(?label) AS ?title) (SAMPLE(?description) AS ?about) (MIN(YEAR(?date)) AS ?year)
  (SAMPLE(?l) AS ?pages) (GROUP_CONCAT(DISTINCT ?name; separator="|") AS ?artists)
WHERE {
  VALUES ?type { wd:Q7366 wd:Q134556 wd:Q105543609 }
  ?s wdt:P31 ?type . ?s wdt:P577 ?date . ?s wdt:P175 ?artist .
  ?s wikibase:sitelinks ?l . FILTER(?l >= ${MIN_PAGES})
  ?s rdfs:label ?label . FILTER(LANG(?label) = "en")
  ?artist rdfs:label ?name . FILTER(LANG(?name) = "en")
  OPTIONAL { ?s schema:description ?description . FILTER(LANG(?description) = "en") }
  ${which}
} GROUP BY ?s`;

interface Row { id: string; title: string; about: string; artists: string[]; year: number; pages: number }
async function download(which: string, tries = 5): Promise<Row[]> {
  const res = await fetch(SERVER, { method: "POST", body: new URLSearchParams({ query: query(which) }), headers: { Accept: "application/sparql-results+json" } });
  // Query time is rationed per minute; the server says how long to wait.
  if (res.status === 429 && tries) {
    await new Promise((done) => setTimeout(done, (Number(res.headers.get("Retry-After")) || 60) * 1000));
    return download(which, tries - 1);
  }
  if (!res.ok) throw new Error(`${SERVER} answered ${res.status}`);
  const { results } = await res.json() as { results: { bindings: Record<string, { value: string }>[] } };
  // A date can be marked as unknown: no year.
  return results.bindings.filter(({ year }) => year).map(({ s, title, about, artists, year, pages }) => ({
    id: s.value, title: title.value, about: about?.value ?? "", year: Number(year.value), pages: Number(pages.value),
    // Misspelt at the source (December 2026).
    artists: artists.value.split("|").map((name) => (name === "Billie Eillish" ? "Billie Eilish" : name)),
  }));
}

// Cover artists are listed too; "1992 song by 4 Non Blondes" names the original.
function mainArtists({ about, artists }: Row) {
  const by = ` ${searchText(about.split(/\bby\b/i).slice(1).join(" by "))} `;
  const at = (name: string) => by.indexOf(` ${searchText(name)} `);
  const named = artists.filter((name) => searchText(name) && at(name) >= 0).sort((a, b) => at(a) - at(b));
  return named.length ? named : artists.length < 3 ? artists : [];
}

const rows = [...await download(ENGLISH), ...await download(UNSTATED)];
const seen = new Set<string>(), lines: string[] = [];
// Best known first; the first of several versions stays.
for (const row of rows.sort((a, b) => b.pages - a.pages || b.year - a.year || a.id.localeCompare(b.id))) {
  const artist = mainArtists(row).join(" & ");
  const title = plainTitle(row.title.replace(/\s*\([^()]*\b(song|single)\)$/i, ""));
  // Older songs name a later performer, and the traditional catalog covers them.
  if (row.year < 1900) continue;
  if (!artist || /[|\n]/.test(title + artist) || !searchText(title)) continue;
  const keys = songKeys(title, artist);
  if (keys.some((key) => seen.has(key))) continue;
  keys.forEach((key) => seen.add(key));
  lines.push(`${title}|${artist}|${row.year}`);
}
writeFileSync(new URL("../src/song-titles.txt", import.meta.url), lines.join("\n") + "\n");
console.log(rows.length, "songs found,", lines.length, "listed");
