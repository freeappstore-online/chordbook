import { catalogBySlug, catalogSong, identity } from "./catalog";
import type { BeatLesson } from "./beat-lessons";
import { popularStarterBody } from "./library";
import { bassPitch, transpose } from "./chords";
import type { Song } from "./song";

const normalizedBody = (body: string) => body.trim().replace(/\r\n/g, "\n");

// A saved, untouched palette predates its catalog practice chart. Offer that
// chart as a separate view, retaining the original record and every preference.
// This is deliberately separate from the source-checked prepared lessons.
export function legacyStarterChart(saved: Song, slug: string): BeatLesson | undefined {
  const entry = catalogBySlug(slug);
  if (!entry?.chart || !entry.starter ||
    identity(saved.title, saved.artist) !== identity(entry.title, entry.artist) ||
    normalizedBody(saved.body) !== normalizedBody(popularStarterBody(entry.starter))) return;
  const standard = catalogSong(entry);
  const key = saved.key.endsWith("m") === standard.key.endsWith("m") ? saved.key : standard.key;
  const steps = ((bassPitch(key) ?? 0) - (bassPitch(standard.key) ?? 0) + 12) % 12;
  // Ninety was the starter factory's placeholder tempo. Keep an explicitly
  // changed tempo; the untouched placeholder uses the chart's practice tempo.
  const bpm = saved.bpm === 90 ? standard.bpm : saved.bpm;
  let version = 2166136261;
  for (const char of `${standard.bpm}\n${standard.body}\n${standard.note}`)
    version = Math.imul(version ^ char.charCodeAt(0), 16777619);
  return {
    song: { ...saved, key, bpm, kind: "chart", note: standard.note,
      body: standard.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, steps, key.includes("b"))}]`),
    },
    source: `Catalog practice chart: ${entry.title}`,
    version: `${slug}-catalog-${(version >>> 0).toString(16)}`,
    hint: "Catalog practice arrangement with short lyric cues. The original chord starter remains available under My saved lyrics.",
    cueOnly: true,
  };
}
