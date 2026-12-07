// Traditional melody/bar grid checked against the University of Oxford's
// unaccompanied traditional-song score, p. 9 (Scarborough Fair):
// https://www.music.ox.ac.uk/sites/g/files/vzsiac2616/files/music/documents/media/traditional_song_scores.pdf
// Its first verse has 17 complete 3/4 bars: Are(2) you(1), going(2) to(1),
// Scarborough(3), Fair(3), rest(1) Parsley(2), sage/rose(3), mary/and(3),
// thyme(3), thyme(2) Re(1), member(3), me/to(3), one/who/lives(3),
// there(3), She/once(3), was/a(3), true/love/of(3), mine(3).
// This is our beginner A-Dorian harmony, not the Simon & Garfunkel arrangement.
// D major supports the melody's raised sixth; passing melody notes do not
// require extra harmony changes. The eight-bar instrumental is a practice
// break retained from the existing selection, not a claim about a recording.
const verse = (name: string, lines: string[]) => `{section: ${name}}\n${lines.map((line) =>
  `{beats: ${Array.from(line.matchAll(/\[[^\]]+\]/g), () => 3).join(",")}}\n${line}`,
).join("\n")}`;

export const SCARBOROUGH_FAIR_BODY = "{time: 3/4}\n" + [
  verse("Verse 1", [
    "[Am]Are you [Am]going to [G]Scarborough [Am]Fair?[C]",
    "Parsley, [Am]sage, rose[D]mary and [Am]thyme.[Am]",
    "Re[Am]member [C]me to [C]one who lives [G]there,",
    "[Am]She once [G]was a [Em]true love of [Am]mine.",
  ]),
  verse("Verse 2", [
    "[Am]Tell her to [Am]make me a [G]cambric [Am]shirt,[C]",
    "Parsley, [Am]sage, rose[D]mary and [Am]thyme.[Am]",
    "With[Am]out a[C]ny seam [C]nor needle[G]work,",
    "[Am]Then she'll [G]be a [Em]true love of [Am]mine.",
  ]),
  verse("Instrumental", [
    "[Am]    [G]    [Am]    [C]",
    "[Am]    [G]    [Em]    [Am]",
  ]),
].join("\n\n");

export const SCARBOROUGH_FAIR_KEY = "Am";
export const SCARBOROUGH_FAIR_BPM = 90;
export const SCARBOROUGH_FAIR_NOTE = "Traditional English ballad; existing verse selection. Original beginner A-Dorian practice harmony in 3/4, with a quarter-note pulse and an eight-bar practice instrumental. Melody/bar timing follows the University of Oxford traditional-song score, p. 9; not a transcription of a modern recording or counter-melody. Blank lyric boxes continue a held word or rest. Source: https://www.music.ox.ac.uk/sites/g/files/vzsiac2616/files/music/documents/media/traditional_song_scores.pdf";
