// Publisher previews inspected 2026-12-07:
// Sony/ATV Musicnotes MN0053359: C major, 12/8, dotted-quarter = 56.
// https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0053359
// Its short intro is C6/G6, with the two pickup syllables on eighths 11–12.
// The opening verse uses C6/Am6, C6/Am6, F6/G6, C6/G6. The next bar
// is C6/F3/G3: the F/G move is one dotted-quarter pulse each, not equal
// thirds of a four-beat bar. MN0115783's 6/8 edition independently shows
// the same opening harmonic rhythm with each 12/8 bar split in half.
// https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0115783
// Ukulele Magazine's own Cohen lesson confirms 12/8 and the short F/G move:
// https://ukulelemagazine.com/lessons/watch-sarah-maisel-perform-leonard-cohens-hallelujah
// MN0053359 also places the first verse's C on "goes", with "It" picked up
// under the previous G; F/G begin on "fourth"/"fifth", not the preceding "the".
// Earlier C/F downbeats use their checked words, leaving the preceding
// phrase's pickup under Am rather than binding it to the new bar.
// Ukulele Magazine also explicitly checks the following Am on "minor".
// Only sparse word/phrase cues are retained. The later verse/refrain
// form is our beginner practice cycle, not a synchronized recording transcript.
// Each clock tick is one eighth note; each displayed dot is three ticks.
// 168 ticks/min = displayed dotted-quarter tempo 56; timing stays unchanged.
export const HALLELUJAH_KEY = "C";
export const HALLELUJAH_BPM = 168;

const row = (cue: string, chords: string, durations: string) =>
  `{beats: ${durations}}\n${cue ? `${cue}… ` : ""}${chords}`;
const verse = (name: string, cues: string[], checkedOpening = false) =>
  `{section: ${name}}\n${[
    row(checkedOpening ? "" : cues[0], `| [C] ${checkedOpening ? "heard" : "—"} [Am] — |`, "6,6"),
    row(checkedOpening ? "" : cues[1], checkedOpening ? "| [C] David… [Am] — |" : "| [C] — [Am] — |", "6,6"),
    row(checkedOpening ? "" : cues[2], checkedOpening ? "| [F] you… [G] care… | [C] — [G] — |" : "| [F] — [G] — | [C] — [G] — |", "6,6,6,6"),
    row(checkedOpening ? "" : cues[3], checkedOpening ? "| [C] goes… [F] fourth… [G] fifth… |" : "| [C] — [F] — [G] — |", "6,3,3"),
    row(checkedOpening ? "" : cues[4], checkedOpening ? "| [Am] minor… [F] — |" : "| [Am] — [F] — |", "6,6"),
    row(cues[5], "| [G] — [E7] — | [Am] — |", "6,6,12"),
  ].join("\n")}`;
const chorus = `{section: Chorus}
Hallelujah… | [F] — | [Am] — |
{beats: 12,6,6,12}
Hallelujah… | [F] — | [C] — [G] — | [C] — |`;

export const HALLELUJAH_BODY = [
  "{time: 12/8}",
  "{pulse: 3}",
  "{comment: Main-beat counting: one dot and metronome click per dotted-quarter beat (three eighth notes); four main beats per 12/8 bar. ChordPro tempo and beat durations remain in eighth-note clock ticks; divide the tempo by three for the displayed main-beat BPM.}",
  "{section: Intro}",
  row("", "| [C] — [G] (eighths 11–12) Now I've |", "6,6"),
  verse("Verse 1", ["Now I've heard", "That", "But", "It", "The", "The"], true),
  chorus,
  verse("Verse 2", ["Your faith was", "You", "Her", "She", "She", "And"]),
  chorus,
  verse("Verse 3", ["You say I", "I", "But", "There's", "It", "The"]),
  chorus,
  verse("Verse 4", ["I did my", "I", "I've", "And", "I'll", "With"]),
  chorus,
  "{section: Outro}",
  row("", "| [C] — [Am] — | [C] — [Am] — | [C] — |", "6,6,6,6,12"),
].join("\n\n");

export const HALLELUJAH_NOTE = "Leonard Cohen; beginner cue-only practice chart in C. 12/8: each dot, displayed BPM beat and metronome click counts one main dotted-quarter beat (three eighth notes); count 1-and-a, 2-and-a, 3-and-a, 4-and-a. A six-eighth-note chord has two dots, a full bar four, and each short F/G change one. The internal clock and ChordPro tempo retain eighth-note units (168 ticks/min = 56 dotted-quarter pulses/min), so the arrangement plays at the same speed. The publisher-checked C/G intro and opening verse include the 6+3+3 C/F/G bar. In that first-verse bar C starts on its checked inline cue after a pickup under the preceding G; F and G start on the fourth/fifth word cues, each for one main beat. Four existing verse selections and five-bar refrain cycles are retained as a practice form; the outro finishes on C. Later phrase cues are reminders, not verified word-by-word placements or a recording-synchronization claim. Full lyrics are not included. Sources: Musicnotes Sony/ATV MN0053359 and MN0115783; Ukulele Magazine's Cohen lesson: https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0053359 ; https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0115783 ; https://ukulelemagazine.com/lessons/watch-sarah-maisel-perform-leonard-cohens-hallelujah .";
