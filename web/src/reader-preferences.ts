export interface ReaderPrefs {
  size: number;
  flats: boolean;
  wake: boolean;
  // Sound each chord's bass note, and a click on every beat, while playing.
  bass: boolean;
  metronome: boolean;
}
export const DEFAULT_PREFS: ReaderPrefs = {
  size: 19,
  flats: false,
  wake: false,
  bass: false,
  metronome: false,
};
// Settings saved before an option existed lack it; App fills in the default.
export function validPrefs(value: unknown): value is Partial<ReaderPrefs> {
  const p = value as Partial<ReaderPrefs> | null;
  const flag = (v: unknown) => v === undefined || typeof v === "boolean";
  return (
    !!p &&
    Number.isInteger(p.size) &&
    p.size! >= 14 &&
    p.size! <= 34 &&
    flag(p.flats) &&
    flag(p.wake) &&
    flag(p.bass) &&
    flag(p.metronome)
  );
}

