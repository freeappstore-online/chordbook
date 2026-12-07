import { meterOf, type Song } from "./music";
import { EXTRA_TRADITIONAL } from "./traditional-extra";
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
// The old bundled sheet is kept only to recognize and upgrade its unchanged
// copies. Personal arrangements with different chords or lyrics are preserved.
const LEGACY_AMAZING_GRACE_BODY = `{section: Verse 1}
[G]Amazing grace, how [C]sweet the [G]sound,
That saved a wretch like [D]me!
I [G]once was lost, but [C]now am [G]found,
Was [Em]blind, but [D]now I [G]see.

{section: Verse 2}
'Twas [G]grace that taught my [C]heart to [G]fear,
And grace my fears re[D]lieved;
How [G]precious did that [C]grace ap[G]pear
The [Em]hour I [D]first be[G]lieved!

{section: Verse 3}
Through [G]many dangers, [C]toils and [G]snares,
I have already [D]come;
'Tis [G]grace hath brought me [C]safe thus [G]far,
And [Em]grace will [D]lead me [G]home.

{section: Verse 4}
The [G]Lord has promised [C]good to [G]me,
His word my hope se[D]cures;
He [G]will my shield and [C]portion [G]be,
As [Em]long as [D]life en[G]dures.`;

// A simple guitar reduction of Excell's public-domain NEW BRITAIN setting.
// G/B and G/D are played as G, and D7/C as D7. Quarter-note durations follow
// the score, including its one-beat pickup and the held phrase endings.
const graceBody = (verses: string[], beats: string[]) => "{time: 3/4}\n{pickup: 1}\n" +
  verses.map((verse, i) => `{section: Verse ${i + 1}}\n${verse.split("\n").map((line, n) => `{beats: ${beats[n]}}\n${line}`).join("\n")}`).join("\n\n");
// Retain the previously shipped long-hold version only for saved-copy migration.
const PREVIOUS_AMAZING_GRACE_BODY = graceBody([
  `[G]Amazing grace, [D7]how [Em]sweet [C]the [G]sound,
That saved a wretch [D7]like [G]me!
[G]I once was lost, but [C]now am [G]found,
[G]Was [Em]blind, [G]but now [D7]I [G]see.`,
  `[G]'Twas grace that taught [D7]my [Em]heart [C]to [G]fear,
And grace my fears [D7]re[G]lieved;
[G]How precious did that [C]grace ap[G]pear
[G]The [Em]hour [G]I first [D7]be[G]lieved!`,
  `[G]Through many dan[D7]gers, [Em]toils [C]and [G]snares,
I have alrea[D7]dy [G]come;
[G]'Tis grace hath brought me [C]safe thus [G]far,
[G]And [Em]grace [G]will lead [D7]me [G]home.`,
  `[G]The Lord has pro[D7]mised [Em]good [C]to [G]me,
His word my hope [D7]se[G]cures;
[G]He will my shield and [C]portion [G]be,
[G]As [Em]long [G]as life [D7]en[G]dures.`
], ["6,1,2,1,8", "1,5", "7,3,2", "1,2,3,1,5"]);

// Every bar now starts a new box, even when its harmony repeats. A dash holds
// the previous lyric across the bar; shorter boxes retain within-bar changes.
export const AMAZING_GRACE_BODY = graceBody([
  `[G]A-[G]mazing [G]grace, [D7]how [Em]sweet [C]the [G]sound,
That [G]saved a [G]wretch [D7]like [G]me! [G]—
[G]I [G]once was [G]lost, but [C]now am [G]found,
[G]Was [Em]blind, [G]but [G]now [D7]I [G]see. [G]—`,
  `[G]'Twas [G]grace that [G]taught [D7]my [Em]heart [C]to [G]fear,
And [G]grace my [G]fears [D7]re-[G]lieved; [G]—
[G]How [G]precious [G]did that [C]grace ap-[G]pear
[G]The [Em]hour [G]I [G]first [D7]be-[G]lieved! [G]—`,
  `[G]Through [G]many [G]dan-[D7]gers, [Em]toils [C]and [G]snares,
I [G]have al-[G]rea-[D7]dy [G]come; [G]—
[G]'Tis [G]grace hath [G]brought me [C]safe thus [G]far,
[G]And [Em]grace [G]will [G]lead [D7]me [G]home. [G]—`,
  `[G]The [G]Lord has [G]pro-[D7]mised [Em]good [C]to [G]me,
His [G]word my [G]hope [D7]se-[G]cures; [G]—
[G]He [G]will my [G]shield and [C]portion [G]be,
[G]As [Em]long [G]as [G]life [D7]en-[G]dures. [G]—`
], ["1,3,2,1,2,1,3", "3,2,1,3,2", "1,3,3,3,2", "1,2,1,2,1,3,2"]);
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
    "Words: John Newton, 1779. NEW BRITAIN, Excell setting (public domain), beginner bar-by-bar guitar harmony in G; repeated chords mark each bar and — means hold the previous word; bass inversions omitted. Sources: https://openhymnal.org/Pdf/Amazing_Grace-New_Britain.pdf and https://openhymnal.org/Abc/Amazing_Grace-New_Britain.abc",
  ),
  traditional(
    "scarborough-fair",
    "Scarborough Fair",
    "Am",
    90,
    `{section: Verse 1}
[Am]Are you going to [G]Scarborough [Am]Fair?
[C]Parsley, [Am]sage, rose[C]mary and [G]thyme.
Re[Am]member [C]me to [G]one who lives [Am]there,
She [G]once was a [Em]true love of [Am]mine.

{section: Verse 2}
[Am]Tell her to make me a [G]cambric [Am]shirt,
[C]Parsley, [Am]sage, rose[C]mary and [G]thyme.
With[Am]out any [C]seam nor [G]needle[Am]work,
Then [G]she'll be a [Em]true love of [Am]mine.

{section: Instrumental}
[Am]    [G]    [Am]    [C]
[Am]    [G]    [Em]    [Am]`,
    "Traditional English ballad. Traditional verses only; no modern counter-melody or arrangement.",
  ),
  traditional(
    "greensleeves",
    "Greensleeves",
    "Am",
    85,
    `{section: Verse}
A[Am]las, my [C]love, you [G]do me [Em]wrong,
To [Am]cast me off dis[E]courteously.
For [Am]I have [C]loved you [G]well and [Em]long,
De[Am]lighting in your [E]compa[Am]ny.

{section: Chorus}
[C]Greensleeves was [G]all my [Em]joy,
[Am]Greensleeves was my [E]delight,
[C]Greensleeves was my [G]heart of [Em]gold,
And [Am]who but my [E]lady [Am]Greensleeves.

{section: Instrumental}
[Am]    [C]    [G]    [Em]
[Am]    [E]    [Am]`,
    "Traditional English song, first published in 1580. Simple practice arrangement.",
  ),
  traditional(
    "auld-lang-syne",
    "Auld Lang Syne",
    "G",
    90,
    `{section: Verse 1}
Should [G]auld acquaintance [D]be forgot,
And [G]never brought to [C]mind?
Should [G]auld acquaintance [D]be forgot,
And [C]auld lang [G]syne?

{section: Chorus}
For [G]auld lang [D]syne, my dear,
For [G]auld lang [C]syne,
We'll [G]take a cup of [D]kindness yet,
For [C]auld lang [G]syne.

{section: Verse 2}
And [G]surely ye'll be [D]your pint-stowp,
And [G]surely I'll be [C]mine!
And [G]we'll tak a cup o' [D]kindness yet,
For [C]auld lang [G]syne.`,
    "Words: Robert Burns, 1788. Traditional melody. Simple practice arrangement.",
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
    `{section: Verse}
Oh, when the [G]saints go marching in,
Oh, when the saints go marching [D]in,
Oh [G]Lord, I want to [C]be in that number,
When the [G]saints go [D]marching [G]in.

{section: Verse 2}
Oh, when the [G]sun refuses to shine,
Oh, when the sun refuses to [D]shine,
Oh [G]Lord, I want to [C]be in that number,
When the [G]sun re[D]fuses to [G]shine.

{section: Instrumental}
[G]    [G]    [D]    [D]
[G]    [C]    [G] [D] [G]`,
    "Traditional spiritual. Simple practice arrangement; not a transcription of a recording.",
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
    body: `{section: Chord practice}\n${item.chords.map((c) => "[" + c + "]").join("    ")}\n\n{section: Verse}\n\n{section: Chorus}\n`,
  };
}

// Recognize the old bundled arrangement, with or without the later meter fix.
// Never replace a personalized arrangement merely because its title matches.
export function withBuiltinUpdates(song: Song): Song {
  if (song.id !== "amazing-grace") return song;
  const oldBody = song.body.replace(/\r/g, "").replace(/^\{time:\s*3\/4\}\n?/i, "").trim();
  if (song.key === "G" && (oldBody === LEGACY_AMAZING_GRACE_BODY || oldBody === PREVIOUS_AMAZING_GRACE_BODY.replace("{time: 3/4}\n", "")))
    return correctedAmazingGrace(song);
  return !song.body.split("\n").some(meterOf)
    ? { ...song, body: "{time: 3/4}\n" + song.body }
    : song;
}
