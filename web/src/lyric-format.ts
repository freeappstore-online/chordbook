// Kept lightweight: request snapshots are also read by the initial app shell.
export const LYRIC_FORMAT = "occurrence-text-v1" as const;
export type LyricFormat = typeof LYRIC_FORMAT;
