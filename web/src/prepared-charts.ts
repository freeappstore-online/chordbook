import { HALLELUJAH_ANCHORS } from "./hallelujah";

// Only register individually checked arrangements. Unreviewed catalog entries
// retain their existing personal/import workflow instead of gaining a guessed
// standard chart. Versions are per song, so a batch never changes an approved
// chart's diagnostic identity.
interface PreparedChart {
  version: number;
  cueOnly: boolean;
  // Reviewed inline word cues are exact lyric onset anchors for AI merging.
  wordCues?: boolean;
  // Only these source-checked occurrences have exact word/syllable anchors.
  onsetAnchors?: readonly number[];
  // Match only an unchanged old built-in arrangement/default. Personal tempo
  // edits and customized bodies keep their own BPM when viewing the standard.
  legacyTempo?: { bpm: number; bodyHash: number };
}
export const PREPARED_CHARTS: Readonly<Record<string, PreparedChart>> = {
  "amazing-grace": { version: 4, cueOnly: false },
  "the-beatles-let-it-be": { version: 3, cueOnly: true, wordCues: true },
  "adele-someone-like-you": { version: 1, cueOnly: true },
  "ben-e-king-stand-by-me": { version: 1, cueOnly: true },
  "bob-marley-the-wailers-three-little-birds": { version: 1, cueOnly: true },
  "scarborough-fair": { version: 1, cueOnly: false },
  "greensleeves": { version: 1, cueOnly: false },
  "when-the-saints": { version: 1, cueOnly: false },
  "auld-lang-syne": { version: 1, cueOnly: false },
  "the-animals-house-of-the-rising-sun": { version: 1, cueOnly: true },
  "leonard-cohen-hallelujah": { version: 4, cueOnly: true, onsetAnchors: HALLELUJAH_ANCHORS,
    legacyTempo: { bpm: 60, bodyHash: 3141846127 } },
};
