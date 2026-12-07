// Traditional melody checked 2026-12-07 against Carnegie Hall SG14:
// https://www.carnegiehall.org/uploadedFiles/Resources_and_Components/PDF/WMI/SG_14.pdf
// Its quarter-note 4/4 version has the three-note pickup, long first phrase,
// and C/C7/F (here G/G7/C) on want/be/number. Our beginner reduction omits
// its passing diminished chord. The existing traditional verses are retained.
// Musica Viva's melody independently supplies the balanced ending:
// https://trillian.mit.edu/~jc/music/abc/mirror/musicaviva.com/usa/when-the-saints.abc
// Pickup 3 + fifteen full bars + final one-beat breath = 64 quarter beats.
// At section joins the breath and following pickup share one unchanged G bar.
// Pickup words at the next lyric line continue under the previous blank box;
// the quarter rests before those words remain part of that box's four ticks.
const verse = (name: string, lines: string[], opening = false, ending = false) => {
  const durations = [opening ? "3,4,4,4,4" : "4,4,4,4", "4,4,4,4", "4,4,4,4", `4,2,2,4,${ending ? 1 : 4}`];
  return `{section: ${name}}\n${lines.map((line, n) => `{beats: ${durations[n]}}\n${line}`).join("\n")}`;
};

export const WHEN_THE_SAINTS_BODY = "{time: 4/4}\n{pickup: 3}\n" + [
  verse("Verse", [
    "[G]Oh, when the [G]saints [G]go marching [G]in,[G]",
    "Oh, when the [G]saints go [G]marching [D7]in,[D7]",
    "Oh Lord, I [G]want to [G7]be in that [C]number,[C]",
    "When the [G]saints go [C]march[D7]ing [G]in.[G]",
  ], true),
  verse("Verse 2", [
    "Oh, when the [G]sun [G]refuses to [G]shine,[G]",
    "Oh, when the [G]sun re[G]fuses to [D7]shine,[D7]",
    "Oh Lord, I [G]want to [G7]be in that [C]number,[C]",
    "When the [G]sun re[C]fuses [D7]to [G]shine.[G]",
  ]),
  verse("Instrumental", [
    "[G] [G] [G] [G]",
    "[G] [G] [D7] [D7]",
    "[G] [G7] [C] [C]",
    "[G] [C] [D7] [G] [G]",
  ], false, true),
].join("\n\n");

export const WHEN_THE_SAINTS_NOTE = "Traditional spiritual. Beginner guitar reduction in G of the quarter-note 4/4 melody; one box per bar or chord change. Three-beat opening pickup and one-beat closing breath balance the 64-beat cycles; section joins carry the next pickup inside the preceding unchanged G box. Blank-text boxes count held words, rests and following pickups; passing diminished harmony omitted. Melody/placement checked against Carnegie Hall SG14 and the Musica Viva ABC: https://www.carnegiehall.org/uploadedFiles/Resources_and_Components/PDF/WMI/SG_14.pdf ; https://trillian.mit.edu/~jc/music/abc/mirror/musicaviva.com/usa/when-the-saints.abc . Not a recording transcription.";
