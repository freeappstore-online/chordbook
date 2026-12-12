import { CHARTS, type Chart } from "./charts";
import { CHORD_STARTERS } from "./chord-starters";
import { CATALOG_DATA } from "./catalog-data";
import { LIBRARY, POPULAR, popularStarter, type PopularSong } from "./library";
import { newSong, type Song } from "./music";
export type CatalogKind = "sheet" | "chart" | "starter" | "reference";
export interface CatalogEntry {
  id: string;
  title: string;
  artist: string;
  genre: string;
  kind: CatalogKind;
  song?: Song;
  starter?: PopularSong;
  chart?: Chart;
}
export function normalizeSearch(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}
export function identity(title: string, artist: string) {
  return `${normalizeSearch(artist)}:${normalizeSearch(title)}`;
}
const palettes = CHORD_STARTERS.trim()
  .split("\n")
  .map((line) => {
    const [artist, title, key, chords] = line.split("|");
    return { artist, title, key, chords: chords.split(" "), capo: 0 };
  });
const modern: CatalogEntry[] = [];
const seen = new Set<string>();
for (const line of CATALOG_DATA.trim().split("\n")) {
  const [genre, artist, ...titles] = line.split("|");
  for (const title of titles) {
    const id = identity(title, artist);
    if (seen.has(id)) continue;
    seen.add(id);
    const starter =
      POPULAR.find((s) => identity(s.title, s.artist) === id) ??
      palettes.find((s) => identity(s.title, s.artist) === id);
    modern.push({
      id,
      title,
      artist,
      genre,
      kind: starter ? "starter" : "reference",
      starter,
    });
  }
}
for (const starter of POPULAR) {
  const id = identity(starter.title, starter.artist);
  if (!seen.has(id)) {
    seen.add(id);
    modern.unshift({
      id,
      title: starter.title,
      artist: starter.artist,
      genre: "Folk & acoustic",
      kind: "starter",
      starter,
    });
  }
}
export const CHART_BY_ID = new Map(
  CHARTS.map((c) => [identity(c.title, c.artist), c]),
);
for (const entry of modern) {
  const chart = CHART_BY_ID.get(entry.id);
  if (chart) Object.assign(entry, { kind: "chart", chart });
}
const CAROLS = new Set([
  "we-wish-you-a-merry-christmas",
  "boars-head-carol",
  "see-amid-the-winters-snow",
  "bring-a-torch-jeanette-isabella",
  "sussex-carol",
  "o-come-faithful",
  "hark-herald",
  "away-manger",
  "little-town",
  "good-king-wenceslas",
  "silent-night",
  "jingle-bells",
  "joy-world",
  "deck-halls",
  "o-christmas-tree",
  "we-three-kings",
  "god-rest",
  "first-noel",
  "what-child",
  "go-tell-mountain",
  "angels-heard-high",
  "midnight-clear",
  "o-holy-night",
  "good-christian-men",
  "three-ships",
  "holly-ivy",
  "up-on-housetop",
  "jolly-st-nicholas",
  "coventry-carol",
  "bleak-midwinter",
  "wassailing",
  "o-come-emmanuel",
  "royal-davids-city",
  "angels-realms-glory",
  "heard-bells-christmas",
  "twelve-days",
  "over-the-river",
  "ding-dong-merrily",
  "while-shepherds",
]);
const CHILDREN = new Set([
  "pop-goes-weasel",
  "farmer-in-the-dell",
  "this-old-man",
  "hush-little-baby",
  "bingo",
  "baa-baa-black-sheep",
  "polly-put-the-kettle-on",
  "sing-a-song-of-sixpence",
  "old-king-cole",
  "hot-cross-buns",
  "three-little-kittens",
  "mary-lamb",
  "twinkle-star",
  "row-boat",
  "frere-jacques",
  "au-clair-lune",
  "london-bridge",
  "old-macdonald",
  "skip-lou",
  "shortnin-bread",
  "sur-le-pont",
  "alouette",
  "il-etait-une-bergere",
  "cadet-rousselle",
  "alle-vogel",
  "lavenders-blue",
  "oranges-lemons",
  "rock-a-bye",
  "mulberry-bush",
  "hickory-dickory",
  "three-blind-mice",
  "frog-courting",
]);
const SHANTIES = new Set([
  "santiana",
  "cape-cod-girls",
  "lowlands-away",
  "fire-down-below",
  "randy-dandy-o",
  "pay-me-my-money-down",
  "drunken-sailor",
  "leave-her-johnny",
  "shenandoah",
  "spanish-ladies",
  "life-ocean-wave",
  "blow-the-man-down",
  "south-australia",
  "haul-away-joe",
  "rio-grande",
  "a-roving",
  "rolling-down-to-old-maui",
  "sally-brown",
  "whiskey-johnny",
  "roll-the-old-chariot",
  "blow-ye-winds",
  "haul-on-the-bowline",
  "bully-in-the-alley",
  "paddy-doyles-boots",
  "the-mermaid",
  "bonnie-ship-the-diamond",
]);
const HYMNS = new Set([
  "in-the-garden",
  "just-as-i-am",
  "bringing-in-the-sheaves",
  "standing-on-the-promises",
  "softly-and-tenderly",
  "fairest-lord-jesus",
  "joshua-fit-the-battle",
  "oh-mary-dont-you-weep",
  "break-bread-together",
  "gather-river",
  "what-a-friend",
  "it-is-well",
  "battle-hymn",
  "michael-row",
  "simple-gifts",
  "amazing-grace",
  "sweet-by-and-by",
  "will-the-circle",
  "swing-low",
  "wayfaring-stranger",
  "down-riverside",
  "nearer-my-god",
  "abide-with-me",
  "holy-holy",
  "when-the-saints",
  "deep-river",
  "nobody-knows-trouble",
  "steal-away",
  "go-down-moses",
  "deliver-daniel",
  "motherless-child",
  "were-you-there",
  "ezekiel-saw-wheel",
  "balm-in-gilead",
  "jacobs-ladder",
  "need-of-prayer",
  "old-time-religion",
  "gospel-train",
  "rock-of-ages",
  "blessed-assurance",
  "leaning-everlasting-arms",
  "onward-christian-soldiers",
  "be-thou-my-vision",
  "come-thou-fount",
  "old-rugged-cross",
  "eternal-father",
  "i-need-thee",
  "o-god-our-help",
  "roll-called-yonder",
  "soldiers-of-christ",
  "jesus-lover-soul",
  "when-i-survey",
  "pass-me-not",
  "love-divine",
]);
const TIN_PAN_ALLEY = new Set([
  "the-band-played-on",
  "little-annie-rooney",
  "silver-threads-among-the-gold",
  "bird-in-a-gilded-cage",
  "hello-ma-baby",
  "ta-ra-ra-boom-de-ay",
  "sweet-genevieve",
  "oh-you-beautiful-doll",
  "smiles",
  "take-you-home-again-kathleen",
  "after-the-ball",
  "sidewalks-new-york",
  "sweet-adeline",
  "good-old-summertime",
  "regards-to-broadway",
  "meet-me-st-louis",
  "old-apple-tree",
  "sun-shines-nellie",
  "grand-old-flag",
  "shine-on-harvest-moon",
  "silvery-moon",
  "call-you-sweetheart",
  "old-mill-stream",
  "girl-like-dear-old-dad",
  "irish-eyes-smiling",
  "long-way-tipperary",
  "pack-up-your-troubles",
  "home-fires-burning",
  "over-there",
  "forever-blowing-bubbles",
  "aint-we-got-fun",
  "five-foot-two",
  "bye-bye-blackbird",
  "for-me-my-gal",
  "good-bye-ee",
  "roses-picardy",
  "moonlight-bay",
  "wild-irish-rose",
  "river-shannon",
  "mother-machree",
  "killarney",
  "mary-of-argyle",
]);
const CLASSICAL = new Set([
  "la-donna-mobile",
  "libiamo",
  "habanera",
  "toreador",
  "brahms-wiegenlied",
  "standchen-schubert",
  "heidenroslein",
  "ave-maria",
  "ode-to-joy",
  "panis-angelicus",
  "ave-verum",
  "plaisir-amour",
  "der-lindenbaum",
  "santa-lucia",
  "funiculi-funicula",
  "torna-surriento",
  "die-lorelei",
  "caro-mio-ben",
  "nessun-dorma",
  "va-pensiero",
  "ombra-mai-fu",
  "lascia-chio-pianga",
  "voi-che-sapete",
  "la-ci-darem",
  "te-voglio-bene-assaje",
  "vissi-darte",
  "un-bel-di",
  "e-lucevan-le-stelle",
  "quando-men-vo",
  "casta-diva",
  "una-furtiva-lagrima",
  "vogelfanger",
  "belle-nuit",
  "au-fond-du-temple",
  "mon-coeur-souvre",
  "seguidilla",
  "flower-duet",
  "largo-al-factotum",
  "die-forelle",
  "an-die-musik",
  "auf-flugeln",
  "du-bist-wie-eine-blume",
  "widmung",
  "ich-liebe-dich",
  "komm-lieber-mai",
  "marechiare",
  "core-ngrato",
  "mattinata",
  "la-paloma",
  "hallelujah-chorus",
  "gaudeamus-igitur",
  "la-golondrina",
]);
// A traditional sheet's genre: the first set that holds its id.
const SHEET_GENRES: [Set<string>, string][] = [
  [CAROLS, "Christmas"],
  [CHILDREN, "Children & rounds"],
  [SHANTIES, "Sea shanties"],
  [HYMNS, "Hymns & spirituals"],
  [CLASSICAL, "Classical & opera"],
  [TIN_PAN_ALLEY, "Parlour & Tin Pan Alley"],
];
export const CATALOG: CatalogEntry[] = [
  ...LIBRARY.map((song) => ({
    id: song.id,
    title: song.title,
    artist: song.artist,
    genre:
      SHEET_GENRES.find(([ids]) => ids.has(song.id))?.[1] ?? "Traditional folk",
    kind: "sheet" as const,
    song,
  })),
  ...modern,
];
export const GENRES = [...new Set(CATALOG.map((s) => s.genre))].sort();
const urlSlug = (id: string) =>
  id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const BY_ID = new Map(CATALOG.map((e) => [e.id, e]));
// A song's address (/song/<slug>): its catalog entry's, so a catalog song keeps
// its address once added to the library; otherwise its own id.
export function songSlug(song: Song) {
  const entry =
    BY_ID.get(song.id) ?? BY_ID.get(identity(song.title, song.artist));
  return urlSlug(entry?.id ?? song.id);
}
export function catalogBySlug(slug: string) {
  return CATALOG.find((e) => urlSlug(e.id) === slug);
}
const featured = new Set(POPULAR.map((s) => identity(s.title, s.artist)));
export function filterCatalog(
  query: string,
  genre: string,
  kind: CatalogKind | "all",
  sort: string,
): CatalogEntry[] {
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const entries = CATALOG.filter(
    (s) =>
      (genre === "all" || s.genre === genre) &&
      (kind === "all" || s.kind === kind) &&
      terms.every((t) =>
        normalizeSearch(`${s.title} ${s.artist} ${s.genre}`).includes(t),
      ),
  );
  if (sort === "featured") {
    const order: CatalogKind[] = ["chart", "starter", "sheet", "reference"];
    const rank = (entry: CatalogEntry) =>
      featured.has(entry.id) ? 0 : 1 + order.indexOf(entry.kind);
    entries.sort((a, b) => rank(a) - rank(b));
  }
  if (sort === "title") entries.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "artist")
    entries.sort(
      (a, b) =>
        a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title),
    );
  return entries;
}
export function catalogSong(entry: CatalogEntry): Song {
  const labels = [entry.genre];
  if (entry.song) return { ...entry.song, labels };
  if (entry.chart)
    return {
      ...newSong(),
      title: entry.title,
      artist: entry.artist,
      key: entry.chart.key,
      capo: entry.chart.capo,
      bpm: entry.chart.bpm,
      body: entry.chart.body,
      kind: "chart",
      labels,
      note: entry.chart.note ?? "Practice chart: the song's sections and chords, bar by bar, with the first word of each lyric line as a cue (up to three for a section's first line), and in some charts the word each chord lands on. Key, capo and chords are practice settings and may differ from the recording. Paste or type the lyrics to sing along.",
    };
  if (entry.starter) return { ...popularStarter(entry.starter), labels };
  return {
    ...newSong(),
    title: entry.title,
    artist: entry.artist,
    kind: "original",
    labels,
    note: "Personal arrangement created from a song reference. The initial key is an editable starting point, not the recorded key.",
  };
}
// The practice chart for a song: its own body, or the catalog chart with the
// same title and artist (also after an AI merge made it a plain sheet).
export function songChart(song: Song) {
  return song.kind === "chart"
    ? song.body
    : CHART_BY_ID.get(identity(song.title, song.artist))?.body;
}
// Songs saved before labels existed get their catalog genre as a label.
export function withDefaultLabels(song: Song): Song {
  if (song.labels) return song;
  const id = identity(song.title, song.artist);
  const entry = BY_ID.get(song.id) ?? BY_ID.get(id);
  return { ...song, labels: entry ? [entry.genre] : [] };
}
