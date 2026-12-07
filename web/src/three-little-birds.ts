// Source checks, 2026-12-08:
// Hal Leonard / Musicnotes MN0092983 preview: A major, 4/4, quarter = 76;
// four A intro bars, then A/A/D/A refrain phrase. The first vocal pickup
// falls on intro beat 4&, "worry" on the next downbeat, and "every" on D.
// The preview's fleeting G/D colour in that D bar is omitted in this
// beginner A/D/E harmonic reduction, as in Musical Futures' guitar lesson.
// Ry Naylor's own teaching sheet independently confirms the four-A intro,
// eight-bar refrain, eight-bar verse, 74 BPM practice pulse and section order.
// Only harmonic facts inform this original plain root-position chart; none
// of the sources' accompaniment patterns or complete lyric sheets is copied.
export const THREE_LITTLE_BIRDS_KEY = "A";
export const THREE_LITTLE_BIRDS_BPM = 74;

const phrase = (chords: string[], cues: string[] = []) =>
  `| ${chords.map((chord, i) => `[${chord}] ${cues[i] ?? "—"}`).join(" | ")} |`;
const chorus = (name: string) => `{section: ${name}}\n${[
  phrase(["A", "A", "D", "A"], ["worry", "—", "every"]),
  phrase(["A", "A", "D", "A"]),
].join("\n")}`;
const verse = (name: string) => `{section: ${name}}\n${[
  phrase(["A", "E", "A", "D"]),
  phrase(["A", "E", "D", "A"]),
].join("\n")}`;

export const THREE_LITTLE_BIRDS_BODY = [
  "{time: 4/4}",
  "{comment: Beginner three-chord practice form in A: dots and BPM count quarter-note beats, not offbeat reggae strumming strokes. Four A intro bars; eight-bar choruses and verses. The brief G/D colour in the published refrain is omitted; all boxes last one full bar. Only the opening vocal pickup and checked refrain word anchors are shown; other pickups and verse lyrics are omitted. — means no new word cue. The closing refrain is a finite practice outro, not a transcription of the recording's fade. Sources: https://www.musicnotes.com/sheetmusic/bob-marley/three-little-birds/MN0092983 ; https://www.musicalfuturesonline.org/resources/songbook-guitar-three-little-birds/ ; https://static1.squarespace.com/static/535140c0e4b0ae193f882ca8/t/577aba675016e1115c6ca678/1467660903735/Marley%2C%2BBob%2B-%2BThree%2BLittle%2BBirds.pdf .}",
  `{section: Intro}\n${phrase(["A", "A", "A", "A"], ["—", "—", "—", "(beat 4&) Don't"])}`,
  chorus("Chorus"),
  verse("Verse 1"),
  chorus("Chorus 2"),
  verse("Verse 2"),
  chorus("Chorus 3"),
  `{section: Outro}\n${[
    phrase(["A", "A", "D", "A"]),
    phrase(["A", "A", "D", "A"]),
  ].join("\n")}`,
].join("\n\n");

export const THREE_LITTLE_BIRDS_NOTE = "Bob Marley; source-checked beginner cue chart in A, 4/4. Default 74 quarter-note BPM retains the existing practice setting and agrees with Ry Naylor's teaching sheet; the Hal Leonard published edition marks 76. Chord boxes show the underlying full-bar harmony, while a player may strum offbeats. Publisher-checked intro and refrain anchors; the existing verse harmony is checked against Naylor's lesson and the A/D/E reduction against Musical Futures. Two verse cycles and three choruses lead to an eight-bar practice outro. Passing colour, organ melody, detailed strumming and the recording fade are omitted; this is not a recording-synchronized transcription. Full lyrics are not included. Counting, simplifications and source links are retained in the ChordPro comment.";
