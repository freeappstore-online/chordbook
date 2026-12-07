// Only register individually checked arrangements. Unreviewed catalog entries
// retain their existing personal/import workflow instead of gaining a guessed
// standard chart. Versions are per song, so a batch never changes an approved
// chart's diagnostic identity.
export const PREPARED_CHARTS: Readonly<Record<string, { version: number; cueOnly: boolean }>> = {
  "amazing-grace": { version: 3, cueOnly: false },
  "the-beatles-let-it-be": { version: 3, cueOnly: true },
  "scarborough-fair": { version: 1, cueOnly: false },
  "greensleeves": { version: 1, cueOnly: false },
  "when-the-saints": { version: 1, cueOnly: false },
  "auld-lang-syne": { version: 1, cueOnly: false },
  "the-animals-house-of-the-rising-sun": { version: 1, cueOnly: true },
};
