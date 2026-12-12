import type { Song } from "./song";

export interface PlaybackPrefs {
  shift: number;
  // Percent of the song's own tempo; fractional, so any whole BPM can be kept.
  rate: number;
  source?: "beats" | "saved";
  // Display/metronome grouping only; the music's tick clock is unchanged.
  pulse?: number;
}
// Playback tempo limits, in percent of the song's own tempo.
export const MIN_RATE = 25;
export const MAX_RATE = 200;
// The tempo shown for a rate; pulse is how many of the song's beats one count holds.
export const shownBpm = (song: Song, rate: number, pulse: number) =>
  Math.round(Math.round((song.bpm * rate) / 100) / pulse);
// The rate that shows 1 BPM more or less, or null past the limits.
export function stepTempo(song: Song, rate: number, pulse: number, by: 1 | -1): number | null {
  const target = shownBpm(song, rate, pulse) + by;
  const next = target === shownBpm(song, 100, pulse) ? 100 : ((target * pulse) / song.bpm) * 100;
  return next >= MIN_RATE && next <= MAX_RATE ? next : null;
}
export type SongPlayback = Record<string, PlaybackPrefs>;

export function validPlayback(value: unknown): value is SongPlayback {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every((p) =>
    p && typeof p === "object" && Number.isInteger(p.shift) &&
    Math.abs(p.shift) < 12 && Number.isFinite(p.rate) &&
    p.rate >= MIN_RATE && p.rate <= MAX_RATE &&
    (p.source === undefined || p.source === "beats" || p.source === "saved") &&
    (p.pulse === undefined || Number.isInteger(p.pulse) && p.pulse >= 1 && p.pulse <= 12),
  );
}

export function playbackDefaults(song: Song): PlaybackPrefs {
  return { shift: song.shift ?? 0, rate: 100 };
}

export function songPlayback(
  preferences: SongPlayback, identity: string, song: Song,
): PlaybackPrefs {
  return Object.prototype.hasOwnProperty.call(preferences, identity)
    ? preferences[identity]
    : playbackDefaults(song);
}
