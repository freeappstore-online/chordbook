import { catalogBySlug, identity } from "./catalog";
import { bassPitch, chordTimeline, transpose, type Song } from "./music";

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
  if (!timeline.length || !timeline.every(({ beats }) => beats === 1)) return;
  const key = saved.key.endsWith("m") ? standard.key : saved.key;
  const steps = ((bassPitch(key) ?? 0) - (bassPitch(standard.key) ?? 0) + 12) % 12;
  return {
    song: { ...saved, key,
      body: standard.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, steps, key.includes("b"))}]`),
      note: entry.song?.note ?? "Beginner beat chart: one chord box per beat. Word cues identify the song without reproducing its lyrics; — means no new word cue.",
    },
    source: `Standard beat chart: ${entry.title}`,
    version: `${knownSlug}-quarter-beats-1`,
    cueOnly: knownSlug !== "amazing-grace",
    hint: knownSlug === "amazing-grace"
      ? "Standard arrangement · one box = one beat · — hold the previous syllable"
      : "Word cues only · one box = one beat · — continue chord, no new cue",
  };
}
