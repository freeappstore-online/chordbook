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
// The verse/refrain
// form is our beginner practice cycle, not a synchronized recording transcript.
// Each clock tick is one eighth note; each displayed dot is three ticks.
// 168 ticks/min = displayed dotted-quarter tempo 56; timing stays unchanged.
export const HALLELUJAH_KEY = "C";
export const HALLELUJAH_BPM = 168;

// Landing words of verses 1-4 and the refrain, checked 2026-12-12 against the
// word under each chord at
// https://tabs.ultimate-guitar.com/tab/leonard-cohen/hallelujah-chords-64977
// (G shapes, capo 5 = C; same progression) and the two main beats each
// six-eighth chord holds. Verse 4 has "fool" where the page is one word later,
// as the same line of the other verses has it. "—": a held chord with no word.
const row = (cue: string, chords: string, durations: string) =>
  `{beats: ${durations}}\n${cue ? `${cue}… ` : ""}${chords}`;
const verse = (name: string, words: string, cues: string[] = []) => {
  const [a, b, c, d, e, f, g, h, i, j, k, l, m, n] = words.split(" ");
  return `{section: ${name}}\n${[
    row(cues[0], `| [C] ${a} [Am] ${b} |`, "6,6"),
    row(cues[1], `| [C] ${c} [Am] ${d} |`, "6,6"),
    row("", `| [F] ${e} [G] ${f} | [C] ${g} [G] — |`, "6,6,6,6"),
    row("", `| [C] ${h} [F] ${i} [G] ${j} |`, "6,3,3"),
    row("", `| [Am] ${k} [F] ${l} |`, "6,6"),
    row("", `| [G] ${m} [E7] ${n} | [Am] — |`, "6,6,12"),
  ].join("\n")}`;
};
// The last word is held over three chords: Hallelu-u-jah.
const chorus = `{section: Chorus}
| [F] Hallelujah | [Am] Hallelujah |
{beats: 12,6,6,12}
| [F] Hallelujah | [C] Hallelujah [G] -u- | [C] -jah |`;

export const HALLELUJAH_BODY = [
  "{time: 12/8}",
  "{pulse: 3}",
  "{comment: Main-beat counting: one dot and metronome click per dotted-quarter beat (three eighth notes); four main beats per 12/8 bar. ChordPro tempo and beat durations remain in eighth-note clock ticks; divide the tempo by three for the displayed main-beat BPM.}",
  "{section: Intro}",
  row("", "| [C] — [G] (eighths 11–12) Now I've |", "6,6"),
  verse("Verse 1", "heard secret David pleased you care do goes fourth fifth minor major baffled composing"),
  chorus,
  verse("Verse 2", "— needed saw on beauty moonlight overthrew tied kitchen chair broke cut from drew", ["Your faith was"]),
  chorus,
  verse("Verse 3", "— name — know if really to blaze every word doesn't which holy broken", ["You say I", "I don't"]),
  chorus,
  verse("Verse 4", "— wasn't couldn't tried told didn't fool even all wrong stand Lord nothing tongue", ["I did my"]),
  chorus,
  "{section: Outro}",
  row("", "| [C] — [Am] — | [C] — [Am] — | [C] — |", "6,6,6,6,12"),
].join("\n\n");

// Every chord with a landing word, for the AI import: 2 intro chords, then 16
// verse and 6 refrain chords four times.
export const HALLELUJAH_ANCHORS = [
  2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21,
  25, 26, 27, 28, 29, 30, 32, 33, 34, 35, 36, 37, 38, 40, 41, 42, 43,
  47, 49, 50, 51, 52, 54, 55, 56, 57, 58, 59, 60, 62, 63, 64, 65,
  69, 70, 71, 72, 73, 74, 76, 77, 78, 79, 80, 81, 82, 84, 85, 86, 87,
];
export const HALLELUJAH_NOTE = "Leonard Cohen; beginner cue-only practice chart in C. 12/8: each dot, displayed BPM beat and metronome click counts one main dotted-quarter beat (three eighth notes); count 1-and-a, 2-and-a, 3-and-a, 4-and-a. A six-eighth-note chord has two dots, a full bar four, and each short F/G change one. The internal clock and ChordPro tempo retain eighth-note units (168 ticks/min = 56 dotted-quarter pulses/min), so the arrangement plays at the same speed. The publisher-checked C/G intro and opening verse include the 6+3+3 C/F/G bar. In that first-verse bar C starts on its checked inline cue after a pickup under the preceding G; F and G start on the fourth/fifth word cues, each for one main beat. Four existing verse selections and five-bar refrain cycles are retained as a practice form; the outro finishes on C. The word under a chord is where that chord starts; these were checked against a published chord page for all four verses and the refrain, and are not a recording-synchronization claim. The album repeats the refrain more times at the end than this chart does. Full lyrics are not included. Sources: Musicnotes Sony/ATV MN0053359 and MN0115783; Ukulele Magazine's Cohen lesson; chord placement: https://tabs.ultimate-guitar.com/tab/leonard-cohen/hallelujah-chords-64977 ; https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0053359 ; https://www.musicnotes.com/sheetmusic/leonard-cohen/hallelujah/MN0115783 ; https://ukulelemagazine.com/lessons/watch-sarah-maisel-perform-leonard-cohens-hallelujah .";
