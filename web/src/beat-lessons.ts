import { catalogBySlug, identity } from "./catalog";
import { bars, bassPitch, chordTimeline, transpose, type Song } from "./music";

export interface BeatLesson {
  song: Song;
  source: string;
  version: string;
  hint: string;
  cueOnly: boolean;
}

// Published lessons are separate from device-local personal arrangements.
// Match their canonical address, not a saved copy's possibly imported id.
export function beatLesson(saved: Song, slug: string): BeatLesson | undefined {
  const prepared = ["amazing-grace", "the-beatles-let-it-be"];
  const knownSlug = prepared.includes(slug) ? slug : prepared.find((candidate) => {
    const entry = catalogBySlug(candidate);
    return entry && identity(entry.title, entry.artist) === identity(saved.title, saved.artist);
  });
  if (!knownSlug) return;
  const entry = catalogBySlug(knownSlug);
  const standard = entry?.song ?? entry?.chart;
  if (!entry || !standard) return;
  const timeline = chordTimeline(standard.body);
  if (!timeline.length || !timeline.every(({ beats, meter }) => beats >= 1 && beats <= Number(meter.split("/")[0]))) return;
  // Standard bar charts repeat the harmony in the next bar, not every tick.
  if (standard.body.split("\n").flatMap(bars).some(({ chords }) => chords.some((chord, i) => i > 0 && chord === chords[i - 1]))) return;
  const key = saved.key.endsWith("m") ? standard.key : saved.key;
  const steps = ((bassPitch(key) ?? 0) - (bassPitch(standard.key) ?? 0) + 12) % 12;
  return {
    song: { ...saved, key,
      body: standard.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, steps, key.includes("b"))}]`),
      note: entry.song?.note ?? "Beginner chord chart: one box per bar or chord change. Word cues identify the song without reproducing its lyrics; — means no new word cue.",
    },
    source: `Standard chord chart: ${entry.title}`,
    version: `${knownSlug}-bar-changes-3`,
    cueOnly: knownSlug !== "amazing-grace",
    hint: knownSlug === "amazing-grace"
      ? "One box per bar or chord change · dots count beats · blank lyrics continue the held word"
      : "Word cues only · one box per bar or chord change · dots count beats",
  };
}
