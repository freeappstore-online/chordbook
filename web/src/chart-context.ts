import { LYRIC_FORMAT, type LyricFormat } from "./lyric-format";
import { chordTimeline, KEY_RE, MAX_BODY, type Song } from "./music";

// Snapshot the selected arrangement, independently of the personal save target.
export interface ChartContext { body: string; key: string; bpm: number; lyricFormat?: LyricFormat; wordCues?: boolean; cueOnly?: boolean }
export function chartContext(song: Song, prepared = false, wordCues = false, cueOnly = song.kind === "chart"): ChartContext | undefined {
  return (prepared || song.kind !== "starter") && chordTimeline(song.body).length
    ? { body: song.body, key: song.key, bpm: song.bpm, lyricFormat: LYRIC_FORMAT, ...(wordCues ? { wordCues: true } : {}), ...(cueOnly ? { cueOnly: true } : {}) } : undefined;
}
export function validChartContext(value: unknown): value is ChartContext {
  const v = value as ChartContext | null;
  return !!v && typeof v.body === "string" && v.body.length <= MAX_BODY &&
    typeof v.key === "string" && KEY_RE.test(v.key) &&
    (v.lyricFormat === undefined || v.lyricFormat === LYRIC_FORMAT) &&
    (v.wordCues === undefined || typeof v.wordCues === "boolean") &&
    (v.cueOnly === undefined || typeof v.cueOnly === "boolean") &&
    Number.isFinite(v.bpm) && v.bpm >= 30 && v.bpm <= 240 && chordTimeline(v.body).length > 0;
}
