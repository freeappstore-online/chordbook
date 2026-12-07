// Traditional melody checked against Richards Liederseiten's vocal lead sheet:
// https://www.liederseiten.de/lieder/115/AuldLangSyne-G1S.pdf
// The inspected score has 4/4, a one-quarter pickup and eight bars per verse
// or chorus. Its G/D7/G/C and G/D7/G2+Am2/G changes are a simple guitar setting.
// The independent North Atlantic Tune List ABC confirms the melody's bar grid:
// https://natunelist.net/auld-lang-syne/
// Our existing lyric selection is retained, including its second-verse variant.
// "And we'll" shares that verse's line-three pickup beat as two eighths.
// The last G of a section includes the next section's pickup: do not insert an
// extra unchanged chord inside the bar just because a lyric/section line ends.
const section = (name: string, lines: string[], durations: string[]) =>
  `{section: ${name}}\n${lines.map((line, i) => `{beats: ${durations[i]}}\n${line}`).join("\n")}`;

export const AULD_LANG_SYNE_BODY = "{time: 4/4}\n{pickup: 1}\n" + [
  section("Verse 1", [
    "[G]Should [G]auld acquaintance [D7]be forgot,",
    "And [G]never brought to [C]mind?",
    "Should [G]auld acquaintance [D7]be forgot,",
    "And [G]auld [Am]lang [G]syne?",
  ], ["1,4,4", "4,4", "4,4", "2,2,4"]),
  section("Chorus", [
    "For [G]auld lang [D7]syne, my dear,",
    "For [G]auld lang [C]syne,",
    "We'll [G]take a cup of [D7]kindness yet,",
    "For [G]auld [Am]lang [G]syne.",
  ], ["4,4", "4,4", "4,4", "2,2,4"]),
  section("Verse 2", [
    "And [G]surely ye'll be [D7]your pint-stowp,",
    "And [G]surely I'll be [C]mine!",
    "And we'll [G]tak a cup o' [D7]kindness yet,",
    "For [G]auld [Am]lang [G]syne.",
  ], ["4,4", "4,4", "4,4", "2,2,3"]),
].join("\n\n");

export const AULD_LANG_SYNE_KEY = "G";
export const AULD_LANG_SYNE_BPM = 90;
export const AULD_LANG_SYNE_NOTE = "Words: Robert Burns, 1788; traditional Scottish melody. Existing verse and chorus selection, in a simple G/D7/C/Am guitar setting. 4/4 with a quarter-note pulse, one-beat opening pickup and matching three-beat final bar. Section-ending boxes carry the following pickup without adding a chord inside an unchanged bar. Melody/bar timing and harmony checked against Richards Liederseiten; melody independently checked against the North Atlantic Tune List ABC. Sources: https://www.liederseiten.de/lieder/115/AuldLangSyne-G1S.pdf ; https://natunelist.net/auld-lang-syne/ . A practice setting, not a recording transcription.";
