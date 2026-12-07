// Checked 2026-12-07 against the publisher's public previews:
// Musicnotes MN0243216 (Bitesize Piano, accompaniment), 6/8, dotted quarter73:
// https://www.musicnotes.com/sheetmusic/bitesize-piano/the-house-of-the-rising-sun-accompaniment-only/MN0243216
// Sony/ATV MN0153306 (PVG), 12/8, dotted quarter78:
// https://www.musicnotes.com/sheetmusic/the-animals/the-house-of-the-rising-sun/MN0153306
// Splitting each PVG12/8 measure into two6/8 bars preserves its harmonic pulse.
// The previews agree on the eight-bar intro; the old chart's C/E/E ending was
// wrong. The PVG preview checks the first two vocal phrases, including There
// as an eighth-note pickup in the final intro E bar, then Am/is, C/house,
// D/New, F/rest, Am/call, C/Rising, E/Sun. We omit suspended/passing colours.
// Remaining section counts and phrase reminders are retained from the existing
// beginner practice form, not asserted to synchronize to the Animals recording.
// No full lyrics, melody or picking-pattern transcription are reproduced.
const row = (chords: string[], words: string[] = []) =>
  `| ${chords.map((chord, i) => `[${chord}] ${words[i] ?? "—"}`).join(" | ")} |`;
const progression = [
  ["Am", "C", "D", "F"], ["Am", "C", "E", "E"],
  ["Am", "C", "D", "F"], ["Am", "E", "Am", "E"],
];
const section = (name: string, body: string) => `{section: ${name}}\n${body}`;
const verse = (name: string, cues: string[]) => section(name, progression
  .map((chords, i) => `${cues[i]}…\n${row(chords)}`).join("\n"));

export const HOUSE_OF_THE_RISING_SUN_KEY = "Am";
// The player counts the denominator's unit. Six eighth-note ticks at219/min
// equal two dotted-quarter beats at73/min;76 ticks would be about25 main beats.
export const HOUSE_OF_THE_RISING_SUN_BPM = 219;
export const HOUSE_OF_THE_RISING_SUN_BODY = [
  "{time: 6/8}",
  section("Intro", [
    row(["Am", "C", "D", "F"]),
    row(["Am", "E", "Am", "E"], ["—", "—", "—", "(eighth 6) There"]),
  ].join("\n")),
  section("Verse 1", [
    row(progression[0], ["is", "house", "New", "—"]),
    `They ${row(progression[1], ["call", "Rising", "Sun", "—"])}`,
    `And…\n${row(progression[2])}`,
    `And…\n${row(progression[3])}`,
  ].join("\n")),
  verse("Verse 2", ["My mother was", "She", "My", "Down"]),
  verse("Verse 3", ["Now the only", "Is", "And", "Is"]),
  verse("Verse 4", ["Oh, mother, tell", "Not", "Spend", "In"]),
  section("Organ solo", progression.map((chords) => row(chords)).join("\n")),
  verse("Verse 5", ["Well, I got", "The", "I'm", "To"]),
  verse("Verse 6", ["Well, there is", "They", "And", "And"]),
  section("Outro", [
    row(["Am", "C", "D", "F"]), row(["Am", "E", "Am", "Am"]),
  ].join("\n")),
].join("\n\n");

export const HOUSE_OF_THE_RISING_SUN_NOTE = "Beginner practice form in Am: one chord box per 6/8 bar, six eighth-note dots per box. Default 219 eighth-note ticks/min = dotted quarter 73; count 1–2–3, 4–5–6. Intro and opening verse placements checked against Musicnotes publisher previews MN0243216 and MN0153306 (the latter's 12/8 bars split in two). Later cues and six-verse/solo section count retain the existing practice form, not a recording-synchronized transcription. Sparse word reminders only; suspended/passing colours omitted. Sources: https://www.musicnotes.com/sheetmusic/bitesize-piano/the-house-of-the-rising-sun-accompaniment-only/MN0243216 ; https://www.musicnotes.com/sheetmusic/the-animals/the-house-of-the-rising-sun/MN0153306 .";
