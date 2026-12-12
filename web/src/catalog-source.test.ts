import { expect, it } from "vitest";
import { catalogBySlug, catalogSong } from "./catalog";
import { legacyStarterChart } from "./catalog-source";
import { popularStarter } from "./library";
import { chordTimeline } from "./timeline";
import { transpose } from "./chords";
import { PREPARED_CHARTS } from "./prepared-charts";

const slugs = ["the-beatles-hey-jude", "john-denver-take-me-home-country-roads"];

it.each(slugs)("offers the existing full catalog chart over %s's exact old palette without saving over it", (slug) => {
  const entry = catalogBySlug(slug)!;
  const saved = Object.freeze({ ...popularStarter(entry.starter!), id: "old-import", favorite: true, capo: 5,
    labels: ["Mine"], shift: 2, body: popularStarter(entry.starter!).body.replace(/\n/g, "\r\n") });
  const before = JSON.stringify(saved);
  const chart = legacyStarterChart(saved, slug)!;
  const standard = catalogSong(entry);
  expect(chart.song).toMatchObject({ id: saved.id, key: saved.key, capo: 5, favorite: true, labels: ["Mine"], shift: 2,
    bpm: standard.bpm, body: standard.body, note: standard.note, kind: "chart" });
  expect(chordTimeline(chart.song.body).length).toBeGreaterThan(40);
  expect(chart.source).toBe(`Catalog practice chart: ${saved.title}`);
  expect(chart.version).toMatch(/-catalog-[a-f0-9]+$/);
  expect(chart.cueOnly).toBe(true);
  expect(JSON.stringify(saved)).toBe(before);
  expect(PREPARED_CHARTS[slug]).toBeUndefined();
});

it.each(slugs)("retains changed key and tempo settings for %s and never substitutes a custom arrangement", (slug) => {
  const entry = catalogBySlug(slug)!;
  const saved = { ...popularStarter(entry.starter!), key: "E", bpm: 72, capo: 4 };
  const standard = catalogSong(entry);
  const chart = legacyStarterChart(saved, slug)!;
  expect(chart.song).toMatchObject({ key: "E", bpm: 72, capo: 4 });
  const steps = saved.key === standard.key ? 0 : standard.key === "D" ? 2 : 9;
  expect(chordTimeline(chart.song.body).map((event) => event.chord)).toEqual(
    chordTimeline(standard.body).map((event) => transpose(event.chord, steps)));
  for (const body of [saved.body + "\nMy own lyric", saved.body.replace("[D]", "[D:2]"), "[E]My own arrangement"])
    expect(legacyStarterChart({ ...saved, body }, slug)).toBeUndefined();
  expect(legacyStarterChart({ ...saved, artist: "A different artist" }, slug)).toBeUndefined();
});
