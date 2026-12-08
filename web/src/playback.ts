import type { Song } from "./music";

export interface PlaybackPrefs {
  shift: number;
  rate: number;
  source?: "beats" | "saved";
  // Display/metronome grouping only; the music's tick clock is unchanged.
  pulse?: number;
}
export type SongPlayback = Record<string, PlaybackPrefs>;

export function validPlayback(value: unknown): value is SongPlayback {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every((p) =>
    p && typeof p === "object" && Number.isInteger(p.shift) &&
    Math.abs(p.shift) < 12 && Number.isInteger(p.rate) &&
    p.rate >= 50 && p.rate <= 150 &&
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
