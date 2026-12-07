// Original beginner harmonic reduction of Ben E. King's recording form.
// Sources checked 2026-12-08, without copying an accompaniment or bass riff:
// - Trevor de Clercq, Sections and Successions in Successful Songs (Eastman,
//   2012), printed pp.60-61 / PDF pp.73-74, examples3.3.01-02: original A;
//   I2 / vi2 / IV1 / V1 / I2 eight-bar cycle; complete section-length table.
//   https://www.midside.com/publications/declercq_2012_diss.pdf
// - Sony/ATV Musicnotes MN0150432 preview independently shows the eight-bar
//   intro, verse harmony and "night" on the first verse downbeat. MN0059969
//   prints both verse openings, confirming "sky" at the same downbeat.
//   Passing dominant colour in the minor chord and the bass riff are omitted.
// - David Pots, Song Notes lesson308, confirms G shapes/capo2 sound in A.
//   https://songnotes.net/lessons/308/
// Tempo118 is the existing comfortable quarter-note practice setting, not a
// claim of exact recording synchronisation. The recording fades; the chart
// ends after the source's final two eight-bar chorus cycles, without a coda.

export const STAND_BY_ME_KEY = "G";
export const STAND_BY_ME_CAPO = 2;
export const STAND_BY_ME_BPM = 118;

const cycle = (cue = "") => [
  `| [G] ${cue || "—"} | [G] — | [Em] — | [Em] — |`,
  "| [C] — | [D] — | [G] — | [G] — |",
].join("\n");
const section = (name: string, ...cycles: string[]) =>
  `{section: ${name}}\n${cycles.join("\n")}`;

export const STAND_BY_ME_BODY = [
  "{time: 4/4}",
  "{comment: Ben E. King recording-form beginner reduction: one box at every bar start; each dot and BPM beat is a quarter note. Four-bar phrase rows wrap to fit the screen. Only the two publisher-checked verse-opening downbeat cues are shown; vocal pickups and other unchecked word placements are omitted. — means no new word cue. The original recording fades; this chart stops after two final chorus cycles.}",
  section("Intro", cycle()),
  section("Verse 1", cycle("night"), cycle()),
  section("Chorus 1", cycle()),
  section("Verse 2", cycle("sky"), cycle()),
  section("Chorus 2", cycle()),
  section("Instrumental solo", cycle(), cycle()),
  section("Final chorus", cycle(), cycle()),
].join("\n\n");

export const STAND_BY_ME_NOTE = "Ben E. King; words and music by Ben E. King, Jerry Leiber and Mike Stoller. Original beginner root-position reduction in G shapes with capo 2, sounding A. Quarter-note practice tempo 118 BPM; one dot counts one quarter-note beat. Source-checked recording form: 8-bar intro, 16-bar first verse, 8-bar chorus, 16-bar second verse, 8-bar chorus, 16-bar instrumental solo and 16-bar final chorus (88 bars / 352 quarter-note ticks). The earlier doubled first/second choruses are corrected; the instrumental and final chorus are included. The original recording fades; playback stops after the final two chorus cycles, without an invented coda or a recording-sync claim. The publisher-checked downbeat cues are deliberately sparse; vocal pickups and other unchecked landing words are omitted. — means no new cue. This chart omits the bass riff, passing dominant colour and accompaniment details; no full lyrics are included. Sources: Trevor de Clercq, Sections and Successions in Successful Songs (Eastman School of Music, 2012), printed pp.60-61, examples 3.3.01-02: https://www.midside.com/publications/declercq_2012_diss.pdf ; Sony/ATV Musicnotes MN0150432 and MN0059969: https://www.musicnotes.com/sheetmusic/ben-e-king/stand-by-me/MN0150432 ; https://www.musicnotes.com/sheetmusic/ben-e-king/stand-by-me/MN0059969 ; David Pots, Song Notes lesson 308 (key/capo): https://songnotes.net/lessons/308/ .";
