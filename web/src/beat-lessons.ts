import { catalogBySlug, identity } from "./catalog";
import { bars, chordTimeline, initialMeter, ticksPerPulse } from "./timeline";
import { bassPitch, transpose } from "./chords";
import type { Song } from "./song";
import { PREPARED_CHARTS } from "./prepared-charts";

export interface BeatLesson {
  song: Song;
  source: string;
  version: string;
  hint: string;
  cueOnly: boolean;
  wordCues?: boolean;
  onsetAnchors?: readonly number[];
}

// A compatibility fingerprint, not a security or song-identity hash. This
// recognizes the exact old bundled chart without shipping a second copy.
function bodyHash(body: string) {
  const text = body.trim().replace(/\r\n/g, "\n");
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return hash >>> 0;
}

// Published lessons are separate from device-local personal arrangements.
// Match their canonical address, not a saved copy's possibly imported id.
export function beatLesson(saved: Song, slug: string): BeatLesson | undefined {
  const prepared = Object.keys(PREPARED_CHARTS);
  const knownSlug = prepared.includes(slug) ? slug : prepared.find((candidate) => {
    const entry = catalogBySlug(candidate);
    return entry && identity(entry.title, entry.artist) === identity(saved.title, saved.artist);
  });
  if (!knownSlug) return;
  const preparedChart = PREPARED_CHARTS[knownSlug];
  const entry = catalogBySlug(knownSlug);
  const standard = entry?.song ?? entry?.chart;
  if (!entry || !standard) return;
  const timeline = chordTimeline(standard.body);
  if (!timeline.length || !timeline.every(({ beats, meter }) => beats >= 1 && beats <= Number(meter.split("/")[0]))) return;
  // Standard bar charts repeat the harmony in the next bar, not every tick.
  if (standard.body.split("\n").flatMap(bars).some(({ chords }) => chords.some((chord, i) => i > 0 && chord === chords[i - 1]))) return;
  const key = saved.key.endsWith("m") === standard.key.endsWith("m") ? saved.key : standard.key;
  const steps = ((bassPitch(key) ?? 0) - (bassPitch(standard.key) ?? 0) + 12) % 12;
  const dotHint = ticksPerPulse(standard.body, timeline) === 3
    ? "one dot per main beat (three eighth notes); BPM and metronome count main beats"
    : initialMeter(standard.body).label.endsWith("/8") ? "dots count eighth notes" : "dots count beats";
  const legacy = preparedChart.legacyTempo;
  const bpm = legacy && saved.bpm === legacy.bpm && bodyHash(saved.body) === legacy.bodyHash
    ? standard.bpm : saved.bpm;
  return {
    song: { ...saved, key, bpm,
      body: standard.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, steps, key.includes("b"))}]`),
      note: entry.song?.note ?? entry.chart?.note ?? "Beginner chord chart: one box per bar or chord change. Word cues identify the song without reproducing its lyrics; — means no new word cue.",
    },
    source: `Standard chord chart: ${entry.title}`,
    version: `${knownSlug}-bar-changes-${preparedChart.version}`,
    cueOnly: preparedChart.cueOnly,
    ...(preparedChart.wordCues ? { wordCues: true } : {}),
    ...(preparedChart.onsetAnchors ? { onsetAnchors: preparedChart.onsetAnchors } : {}),
    hint: !preparedChart.cueOnly
      ? `One box per bar or chord change · ${dotHint} · blank lyrics continue the held word`
      : `Word cues only · one box per bar or chord change · ${dotHint}`,
  };
}
