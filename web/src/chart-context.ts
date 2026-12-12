import { LYRIC_FORMAT, type LyricFormat } from "./lyric-format";
import { inlineWordCues } from "./lyric-placement";
import { chordTimeline } from "./timeline";
import { KEY_RE, MAX_BODY, type Song } from "./song";

// Snapshot the selected arrangement, independently of the personal save target.
// The landing words a chord chart marks are its checked onsets (#122); prepared
// charts register theirs one by one.
export interface ChartContext { body: string; key: string; bpm: number; lyricFormat?: LyricFormat; wordCues?: boolean; cueOnly?: boolean; onsetAnchors?: readonly number[] }
export function chartContext(song: Song, prepared = false, wordCues = false, cueOnly = song.kind === "chart", onsetAnchors?: readonly number[]): ChartContext | undefined {
  if (!prepared && cueOnly) onsetAnchors = inlineWordCues(song.body).map(({ id }) => id);
  return (prepared || song.kind !== "starter") && chordTimeline(song.body).length
    ? { body: song.body, key: song.key, bpm: song.bpm, lyricFormat: LYRIC_FORMAT, ...(wordCues ? { wordCues: true } : {}), ...(cueOnly ? { cueOnly: true } : {}), ...(onsetAnchors?.length ? { onsetAnchors: [...onsetAnchors] } : {}) } : undefined;
}
export function validChartContext(value: unknown): value is ChartContext {
  const v = value as ChartContext | null;
  return !!v && typeof v.body === "string" && v.body.length <= MAX_BODY &&
    typeof v.key === "string" && KEY_RE.test(v.key) &&
    (v.lyricFormat === undefined || v.lyricFormat === LYRIC_FORMAT) &&
    (v.wordCues === undefined || typeof v.wordCues === "boolean") &&
    (v.cueOnly === undefined || typeof v.cueOnly === "boolean") &&
    (v.onsetAnchors === undefined || Array.isArray(v.onsetAnchors) && v.onsetAnchors.length > 0 && v.onsetAnchors.every((id, i, ids) => Number.isInteger(id) && id >= 0 && id < chordTimeline(v.body).length && (i === 0 || id > ids[i - 1]))) &&
    Number.isFinite(v.bpm) && v.bpm >= 30 && v.bpm <= 240 && chordTimeline(v.body).length > 0;
}
