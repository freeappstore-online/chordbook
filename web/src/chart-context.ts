import { chordTimeline, KEY_RE, MAX_BODY, type Song } from "./music";

// Snapshot the selected arrangement, independently of the personal save target.
export interface ChartContext { body: string; key: string; bpm: number }
export function chartContext(song: Song, prepared = false): ChartContext | undefined {
  return (prepared || song.kind !== "starter") && chordTimeline(song.body).length
    ? { body: song.body, key: song.key, bpm: song.bpm } : undefined;
}
export function validChartContext(value: unknown): value is ChartContext {
  const v = value as ChartContext | null;
  return !!v && typeof v.body === "string" && v.body.length <= MAX_BODY &&
    typeof v.key === "string" && KEY_RE.test(v.key) &&
    Number.isFinite(v.bpm) && v.bpm >= 30 && v.bpm <= 240 && chordTimeline(v.body).length > 0;
}
