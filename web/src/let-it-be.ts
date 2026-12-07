// Beginner harmonic reduction of the Let It Be album arrangement, not a
// recording-synchronised transcription. Quarter note = 72; boxes begin each
// bar or chord change. Colour tones and eighth-note bass fills are omitted.
// Sources checked 2026-12-07:
// - Official Sony/ATV Musicnotes MN0062453 recorded-version preview: C, 4/4,
//   quarter = 73; verse anchors F on "comes", C on "speaking", G on "wisdom",
//   F on "be". MN0283112 confirms the simplified chord/word anchors.
// - Alan W. Pollack, Notes on Let It Be (1999), sections Intro/Refrain/Coda:
//   https://beatlesnotes.fyi/note-lib . His pulse is twice this chart's pulse;
//   two of his bars make one slow 4/4 bar here. Album adds a final refrain to
//   his Get Back form. The pre-solo coda repeats; the outro uses it once.
// Existing repository phrase-start cues are retained/repositioned, not full
// lyrics. For example, Mary starts offbeat, so it is not moved onto beat 2.
const pair = (chord: string, cue = "—") => `[${chord}] ${cue}`;
const bar = (a: string, b: string, ca?: string, cb?: string) =>
  `| ${pair(a, ca)} ${pair(b, cb)} |`;
// Preserve musical phrases as rows; the sheet wraps these rows to fit the page.
const row = (...measures: string[]) => measures.join(" ").replace(/\|\s+\|/g, "|");
const versePhrase = (cues: string[] = []) => row(
  bar("C", "G", cues[0], cues[1]),
  bar("Am", "F", cues[2], cues[3]),
  bar("C", "G", cues[4], cues[5]),
  bar("F", "C", cues[6]),
);
const chorus = (answer = false) => [
  row(bar("Am", "G", "be", "be"), bar("F", "C", "be", "be")),
  row(bar("C", "G", answer ? "there" : "whisper", answer ? "answer" : "wisdom"), bar("F", "C", "be")),
].join("\n");
const coda = `{beats: 2,2,1,1,2}\n${row(bar("F", "C"), "| [G] — [F] — [C] — |")}`;
const section = (name: string, body: string) => `{section: ${name}}\n${body}`;

export const LET_IT_BE_BODY = [
  "{time: 4/4}",
  "{comment: Album-form beginner chart. Boxes start each bar or chord change; dots count beats. — means continue chord. Word cues mark phrase starts; other pickups omitted.}",
  // The published preview places these two pickup syllables on intro beat 16.
  section("Intro", versePhrase().replace(/\[C\] — \|$/, "[C] (beat 4) When I |")),
  section("Verse 1", [
    versePhrase(["find", "times", "Mother", "comes", "speaking", "wisdom", "be"]),
    versePhrase(["hour", "darkness", "standing", "front", "speaking", "wisdom", "be"]),
  ].join("\n")),
  section("Chorus", chorus()),
  section("Verse 2", [
    versePhrase(["broken", "people", "living", "agree", "there", "answer", "be"]),
    versePhrase(["though", "parted", "still", "see", "there", "answer", "be"]),
  ].join("\n")),
  section("Chorus", chorus(true)),
  section("Chorus", chorus()),
  section("Interlude", `${coda}\n${coda}`),
  section("Solo", `${versePhrase()}\n${versePhrase()}`),
  section("Chorus", chorus()),
  section("Verse 3", [
    versePhrase(["night", "cloudy", "still", "shines", "shine", "tomorrow", "be"]),
    versePhrase(["wake", "sound", "Mother", "comes", "speaking", "wisdom", "be"]),
  ].join("\n")),
  section("Chorus", chorus(true)),
  section("Chorus", chorus()),
  section("Chorus", chorus()),
  section("Outro", `${coda}\n| [C] — |`),
].join("\n\n");
