import type { Song } from "./music";
import { EXTRA_TRADITIONAL } from "./traditional-extra";
import { SCARBOROUGH_FAIR_BODY, SCARBOROUGH_FAIR_NOTE } from "./scarborough-fair";
import { GREENSLEEVES_BODY, GREENSLEEVES_NOTE, GREENSLEEVES_BPM } from "./greensleeves";
import { WHEN_THE_SAINTS_BODY, WHEN_THE_SAINTS_NOTE } from "./when-the-saints";
import { AULD_LANG_SYNE_BODY, AULD_LANG_SYNE_NOTE } from "./auld-lang-syne";
const traditional = (
  id: string,
  title: string,
  key: string,
  bpm: number,
  body: string,
  note: string,
): Song => ({
  id,
  title,
  artist: "Traditional · Public domain",
  key,
  capo: 0,
  bpm,
  body,
  favorite: false,
  kind: "traditional",
  note,
});
// Preserve the hymn's four natural lyric lines. Chord durations cross a line
// break where needed: That/I/Was are pickups under the previous bar's chord.
// Empty-text G boxes keep the held ending's next bar without inventing words.
const GRACE_DURATIONS = ["1,3,2,1,2,1,3", "3,2,1,3,3", "3,3,3,3", "2,1,2,1,3,2"];
export const AMAZING_GRACE_BODY = "{time: 3/4}\n{pickup: 1}\n" + [
  `[G]A[G]mazing [G]grace, [(D7)]how [Em]sweet [C]the [G]sound,
That [G]saved a [G]wretch [D7]like [G]me![G]
I [G]once was [G]lost, but [C]now am [G]found,
Was [Em]blind, [G]but [G]now [D7]I [G]see.[G]`,
  `[G]'Twas [G]grace that [G]taught [(D7)]my [Em]heart [C]to [G]fear,
And [G]grace my [G]fears [D7]re[G]lieved;[G]
How [G]precious [G]did that [C]grace ap[G]pear
The [Em]hour [G]I [G]first [D7]be[G]lieved![G]`,
  `[G]Through [G]many [G]dan[(D7)]gers, [Em]toils [C]and [G]snares,
I [G]have al[G]rea[D7]dy [G]come;[G]
'Tis [G]grace hath [G]brought me [C]safe thus [G]far,
And [Em]grace [G]will [G]lead [D7]me [G]home.[G]`,
  `[G]The [G]Lord has [G]pro[(D7)]mised [Em]good [C]to [G]me,
His [G]word my [G]hope [D7]se[G]cures;[G]
He [G]will my [G]shield and [C]portion [G]be,
As [Em]long [G]as [G]life [D7]en[G]dures.[G]`
].map((verse, v) => `{section: Verse ${v + 1}}\n${verse.split("\n").map((line, n) => `{beats: ${GRACE_DURATIONS[n]}}\n${line}`).join("\n")}`).join("\n\n");
export const correctedAmazingGrace = (song: Song): Song => ({
  ...song, key: "G", body: AMAZING_GRACE_BODY,
});

export const LIBRARY: Song[] = [
  traditional(
    "amazing-grace",
    "Amazing Grace",
    "G",
    80,
    AMAZING_GRACE_BODY,
    "Words: John Newton, 1779. NEW BRITAIN, Excell setting (public domain), beginner bar-by-bar guitar harmony in G; extra boxes mark chord changes within a bar and dots count beats; lyric lines remain intact and blank-text boxes continue held words; bass inversions omitted. Optional-chord trial: parentheses mark only the one-beat passing change in the first lyric line of each verse (how/my/gers/mised). You may keep the preceding chord for that beat instead; keep counting and play the following chord on time. Later cadential changes are retained. Playback plays the full written arrangement, including optional chords. In the base G arrangement this omits D7: the melody's A over a held G is a mild ninth before Em. Whole-chord parentheses commonly indicate optional/alternate harmony; this legend defines them as skippable here. Sources: https://openhymnal.org/Pdf/Amazing_Grace-New_Britain.pdf ; https://openhymnal.org/Abc/Amazing_Grace-New_Britain.abc ; https://www.churchofjesuschrist.org/study/manual/using-the-songbook/using-the-songbook?lang=eng",
  ),
  traditional(
    "scarborough-fair",
    "Scarborough Fair",
    "Am",
    90,
    SCARBOROUGH_FAIR_BODY,
    SCARBOROUGH_FAIR_NOTE,
  ),
  traditional(
    "greensleeves",
    "Greensleeves",
    "Am",
    GREENSLEEVES_BPM,
    GREENSLEEVES_BODY,
    GREENSLEEVES_NOTE,
  ),
  traditional(
    "auld-lang-syne",
    "Auld Lang Syne",
    "G",
    90,
    AULD_LANG_SYNE_BODY,
    AULD_LANG_SYNE_NOTE,
  ),
  traditional(
    "oh-susanna",
    "Oh! Susanna",
    "C",
    110,
    `{section: Verse}
I [C]come from Alabama
With my banjo on my [G]knee,
I'm [C]going to Louisiana,
My [G]true love for to [C]see.

{section: Chorus}
[F]Oh! Susanna,
Oh [C]don't you cry for [G]me,
For I [C]come from Alabama
With my [G]banjo on my [C]knee.`,
    "Stephen Foster, 1848. Selected verse and chorus; simple practice arrangement.",
  ),
  traditional(
    "when-the-saints",
    "When the Saints Go Marching In",
    "G",
    105,
    WHEN_THE_SAINTS_BODY,
    WHEN_THE_SAINTS_NOTE,
  ),
  ...EXTRA_TRADITIONAL,
];
export interface PopularSong {
  title: string;
  artist: string;
  key: string;
  chords: string[];
  capo: number;
}
export const POPULAR: PopularSong[] = [
  {
    title: "Wonderwall",
    artist: "Oasis",
    key: "Em",
    chords: ["Em", "G", "D", "A7"],
    capo: 2,
  },
  {
    title: "Let It Be",
    artist: "The Beatles",
    key: "C",
    chords: ["C", "G", "Am", "F"],
    capo: 0,
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    key: "G",
    chords: ["G", "Em", "C", "D"],
    capo: 1,
  },
  {
    title: "Take Me Home, Country Roads",
    artist: "John Denver",
    key: "G",
    chords: ["G", "Em", "D", "C"],
    capo: 2,
  },
  {
    title: "Riptide",
    artist: "Vance Joy",
    key: "Am",
    chords: ["Am", "G", "C"],
    capo: 1,
  },
  {
    title: "Stand by Me",
    artist: "Ben E. King",
    key: "G",
    chords: ["G", "Em", "C", "D"],
    capo: 2,
  },
  {
    title: "Hallelujah",
    artist: "Leonard Cohen",
    key: "C",
    chords: ["C", "Am", "F", "G", "Em"],
    capo: 0,
  },
  {
    title: "Knockin’ on Heaven’s Door",
    artist: "Bob Dylan",
    key: "G",
    chords: ["G", "D", "Am", "C"],
    capo: 0,
  },
  {
    title: "I'm Yours",
    artist: "Jason Mraz",
    key: "G",
    chords: ["G", "D", "Em", "C"],
    capo: 4,
  },
  {
    title: "Someone Like You",
    artist: "Adele",
    key: "G",
    chords: ["G", "D", "Em", "C"],
    capo: 2,
  },
  {
    title: "Yellow",
    artist: "Coldplay",
    key: "G",
    chords: ["G", "D", "C", "Em"],
    capo: 4,
  },
  {
    title: "Hey Jude",
    artist: "The Beatles",
    key: "D",
    chords: ["D", "A", "G", "D7"],
    capo: 3,
  },
];
export function popularStarterBody(item: PopularSong): string {
  return `{section: Chord practice}\n${item.chords.map((c) => "[" + c + "]").join("    ")}\n\n{section: Verse}\n\n{section: Chorus}\n`;
}
export function popularStarter(item: PopularSong): Song {
  return {
    id: crypto.randomUUID(),
    title: item.title,
    artist: item.artist,
    key: item.key,
    capo: item.capo,
    bpm: 90,
    favorite: false,
    kind: "starter",
    note: "Simplified practice chord palette, not a complete transcription. Key and capo are practice settings, not a claim about the recording. Add your own lyrics and arrangement.",
    body: popularStarterBody(item),
  };
}
