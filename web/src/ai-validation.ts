// Static structural reasons only. Never put provider text in diagnostic details.
export const VALIDATION_CODES = [
  "unknown", "song_shape", "song_empty", "song_too_large", "placement_shape", "placement_count",
  "placement_missing", "placement_duplicate", "placement_order", "placement_text", "placement_too_large", "placement_position",
  "lyrics_empty", "lyrics_too_large", "word_cue_ambiguous", "phrase_cue_ambiguous", "onset_cue_ambiguous",
  "cue_pickup", "cue_order", "cue_content", "onset_shape", "chord_count", "chord_changed",
  "section_changed", "meter_boundary", "printed_bar_boundary", "partial_bar_boundary", "bar_boundary", "timing_changed",
] as const;
export type ValidationCode = typeof VALIDATION_CODES[number];
export interface ValidationDetails { expected?: number; actual?: number; occurrence?: number }
export class ArrangementValidationError extends Error {
  constructor(readonly code: ValidationCode, message: string, readonly details: ValidationDetails = {}) { super(message); }
}
export function validationReason(error: unknown): { code: ValidationCode } & ValidationDetails {
  return error instanceof ArrangementValidationError ? { code: error.code, ...error.details } : { code: "unknown" };
}
