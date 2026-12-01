// Practice charts for catalog songs: the song's sections and chords bar by bar,
// with at most a three-word cue per section. No lyrics, melody or riff tab, and
// never copied from chord sites. Keys and voicings are practice settings and may
// differ from the recording.
//
// Body format: {time: 4/4}, {section: Name}, an optional cue line ending in "…",
// then bar lines like "| [C] [G] | [Am] [F] |" (chords in a bar share its beats).
export interface Chart {
  title: string;
  artist: string;
  key: string;
  capo: number;
  bpm: number;
  body: string;
}
export const CHARTS: Chart[] = [
  {
    title: "Knockin’ on Heaven’s Door",
    artist: "Bob Dylan",
    key: "G",
    capo: 0,
    bpm: 68,
    body: `{time: 4/4}
{section: Verse 1}
Mama, take this…
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |

{section: Chorus}
Knock, knock, knockin'…
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |

{section: Verse 2}
Mama, put my…
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |

{section: Chorus}
Knock, knock, knockin'…
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Am] | [Am] |
| [G] | [D] | [C] | [C] |`,
  },
  {
    title: "Stand by Me",
    artist: "Ben E. King",
    key: "G",
    capo: 2,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 1}
When the night…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Chorus}
So darlin', darlin'…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
If the sky…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Chorus}
So darlin', darlin'…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "Wonderwall",
    artist: "Oasis",
    key: "Em",
    capo: 2,
    bpm: 87,
    body: `{time: 4/4}
{section: Intro}
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |

{section: Verse 1}
Today is gonna…
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |

{section: Verse 2}
Backbeat the word…
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |

{section: Pre-chorus}
And all the…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [A7sus4] | [A7sus4] |

{section: Chorus}
Because maybe…
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |

{section: Verse 3}
Today was gonna…
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |
| [Em7] | [G] | [Dsus4] | [A7sus4] |

{section: Pre-chorus}
And all the…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
| [Cadd9] | [Dsus4] | [A7sus4] | [A7sus4] |

{section: Chorus}
I said maybe…
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |

{section: Chorus}
I said maybe…
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |

{section: Outro}
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Cadd9] | [Em7] | [G] | [Em7] |
| [Em7] |`,
  },
  {
    title: "Let It Be",
    artist: "The Beatles",
    key: "C",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Verse 1}
When I find…
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Verse 2}
And when the…
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Interlude}
| [F] [C/E] [Dm] [C] | [Bb] [F/A] | [G] | [F] [C] |

{section: Solo}
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Verse 3}
And when the…
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Chorus}
Let it be…
| [Am] [G] | [F] [C] | [C] [G] | [F] [C] |

{section: Outro}
| [F] [C/E] [Dm] [C] | [Bb] [F/A] | [G] | [F] [C] |
| [C] |`,
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    key: "G",
    capo: 1,
    bpm: 63,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Em] | [C] | [D] |

{section: Verse 1}
I found a…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Pre-chorus}
Cause we were…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Pre-chorus}
But darling just…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
Baby I'm dancing…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] [D] | [G] |

{section: Verse 2}
Well I found…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Pre-chorus}
I'll share my…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Pre-chorus}
But darling just…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
Baby I'm dancing…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] [D] | [G] |

{section: Interlude}
| [G] | [Em] | [C] | [D] |

{section: Chorus}
Baby I'm dancing…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] [D] | [G] |

{section: Outro}
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "Take Me Home, Country Roads",
    artist: "John Denver",
    key: "G",
    capo: 2,
    bpm: 82,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] |

{section: Verse 1}
Almost heaven…
| [G] | [Em] | [D] | [C] [G] |
| [G] | [Em] | [D] | [C] [G] |

{section: Chorus}
Country roads…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [G] |

{section: Verse 2}
All my memories…
| [G] | [Em] | [D] | [C] [G] |
| [G] | [Em] | [D] | [C] [G] |

{section: Chorus}
Country roads…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [G] |

{section: Bridge}
| [Em] | [D] | [G] | [G] |
| [F] | [C] | [G] | [G] |
| [Em] | [F] | [C] | [G] |
| [D] | [D] |

{section: Chorus}
Country roads…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [G] |

{section: Chorus}
Country roads…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [G] |

{section: Outro}
| [D] | [G] | [D] | [G] |`,
  },
  {
    title: "Riptide",
    artist: "Vance Joy",
    key: "Am",
    capo: 1,
    bpm: 102,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Verse 1}
I was scared…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Pre-chorus}
Oh all my…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Chorus}
Lady running down…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Verse 2}
There's this movie…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Pre-chorus}
Oh all my…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Chorus}
Lady running down…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Bridge}
I just wanna…
| [Am] | [G] | [C] | [F] |
| [Am] | [G] | [C] | [F] |

{section: Verse 3}
I swear she's…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Chorus}
Lady running down…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |

{section: Chorus}
Lady running down…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [C] | [C] |`,
  },
  {
    title: "Hallelujah",
    artist: "Leonard Cohen",
    key: "C",
    capo: 0,
    bpm: 60,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Am] | [C] | [Am] |

{section: Verse 1}
Now I've heard…
| [C] | [Am] | [C] | [Am] |
| [F] | [G] | [C] | [G] |
| [C] [F] [G] | [Am] [F] | [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] | [Am] | [F] | [C] [G] |
| [C] |

{section: Verse 2}
Your faith was…
| [C] | [Am] | [C] | [Am] |
| [F] | [G] | [C] | [G] |
| [C] [F] [G] | [Am] [F] | [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] | [Am] | [F] | [C] [G] |
| [C] |

{section: Verse 3}
You say I…
| [C] | [Am] | [C] | [Am] |
| [F] | [G] | [C] | [G] |
| [C] [F] [G] | [Am] [F] | [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] | [Am] | [F] | [C] [G] |
| [C] |

{section: Verse 4}
I did my…
| [C] | [Am] | [C] | [Am] |
| [F] | [G] | [C] | [G] |
| [C] [F] [G] | [Am] [F] | [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] | [Am] | [F] | [C] [G] |
| [C] |

{section: Outro}
| [C] | [Am] | [C] | [Am] |`,
  },
  {
    title: "I'm Yours",
    artist: "Jason Mraz",
    key: "G",
    capo: 4,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Em] | [C] |

{section: Verse 1}
Well you done…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Pre-chorus}
But I won't…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
Well open up…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Verse 2}
I've been spending…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Pre-chorus}
But I won't…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
Well open up…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Bridge}
Do you want…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Pre-chorus}
I won't hesitate…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Outro}
| [G] | [D] | [Em] | [C] |
| [G] |`,
  },
  {
    title: "Someone Like You",
    artist: "Adele",
    key: "G",
    capo: 2,
    bpm: 67,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Verse 1}
I heard that…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Pre-chorus}
I hate to…
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [D] |

{section: Chorus}
Never mind I'll…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Verse 2}
You know how…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Pre-chorus}
I hate to…
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [D] |

{section: Chorus}
Never mind I'll…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Bridge}
Nothing compares…
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [C] |
| [D] | [Em] | [C] | [C] |

{section: Chorus}
Never mind I'll…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
Never mind I'll…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |`,
  },
  {
    title: "Yellow",
    artist: "Coldplay",
    key: "G",
    capo: 4,
    bpm: 87,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [C] | [G] |

{section: Verse 1}
Look at the…
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Verse 2}
I came along…
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Interlude}
| [G] | [D] | [C] | [G] |

{section: Verse 3}
So then I…
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
Your skin…
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |

{section: Chorus}
You know you…
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |
| [C] | [Em] | [D] | [D] |

{section: Interlude}
| [G] | [D] | [C] | [G] |

{section: Bridge}
It's true…
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Outro}
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |`,
  },
  {
    title: "Hey Jude",
    artist: "The Beatles",
    key: "D",
    capo: 3,
    bpm: 74,
    body: `{time: 4/4}
{section: Verse 1}
Hey Jude don't…
| [D] | [A] | [A7] | [D] |
| [G] | [D] | [A7] | [D] |

{section: Verse 2}
Hey Jude don't…
| [D] | [A] | [A7] | [D] |
| [G] | [D] | [A7] | [D] |

{section: Bridge}
And anytime you…
| [D7] | [G] | [Em] [A7] | [D] |
| [D7] | [G] | [Em] [A7] | [D] |
| [D7] | [A] | [A7] |

{section: Verse 3}
Hey Jude don't…
| [D] | [A] | [A7] | [D] |
| [G] | [D] | [A7] | [D] |

{section: Bridge}
So let it…
| [D7] | [G] | [Em] [A7] | [D] |
| [D7] | [G] | [Em] [A7] | [D] |
| [D7] | [A] | [A7] |

{section: Verse 4}
Hey Jude don't…
| [D] | [A] | [A7] | [D] |
| [G] | [D] | [A7] | [D] |

{section: Outro}
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |
| [D] | [C] | [G] | [D] |`,
  },
  {
    title: "Yesterday",
    artist: "The Beatles",
    key: "F",
    capo: 0,
    bpm: 97,
    body: `{time: 4/4}
{section: Intro}
| [F] | [F] |

{section: Verse 1}
Yesterday…
| [F] | [Em7] [A7] | [Dm] [Dm/C] | [Bb] [C7] |
| [F] [C/E] | [Dm] [G7] | [Bb] [F] |

{section: Verse 2}
Suddenly…
| [F] | [Em7] [A7] | [Dm] [Dm/C] | [Bb] [C7] |
| [F] [C/E] | [Dm] [G7] | [Bb] [F] |

{section: Bridge}
Why she had…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |

{section: Verse 3}
Yesterday love was…
| [F] | [Em7] [A7] | [Dm] [Dm/C] | [Bb] [C7] |
| [F] [C/E] | [Dm] [G7] | [Bb] [F] |

{section: Bridge}
Why she had…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |

{section: Verse 4}
Yesterday love was…
| [F] | [Em7] [A7] | [Dm] [Dm/C] | [Bb] [C7] |
| [F] [C/E] | [Dm] [G7] | [Bb] [F] |

{section: Outro}
| [Dm] [G7] | [Bb] [F] |`,
  },
  {
    title: "Here Comes the Sun",
    artist: "The Beatles",
    key: "D",
    capo: 7,
    bpm: 129,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [G] | [A7] |
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
| [D] | [D] | [G] | [A7] |

{section: Verse 1}
Little darling it's…
| [D] | [D] | [G] | [A7] |
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
| [D] | [D] | [G] | [A7] |

{section: Verse 2}
Little darling the…
| [D] | [D] | [G] | [A7] |
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
| [D] | [D] | [G] | [A7] |

{section: Bridge}
Sun sun sun…
| [F] [C] | [G] [D] | [A7] | [F] [C] |
| [G] [D] | [A7] | [F] [C] | [G] [D] |
| [A7] | [F] [C] | [G] [D] | [A7] |
| [F] [C] | [G] [D] | [A7] |

{section: Verse 3}
Little darling I…
| [D] | [D] | [G] | [A7] |
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
| [D] | [D] | [G] | [A7] |

{section: Outro}
| [D] | [G] | [A7] | [D] |`,
  },
  {
    title: "Something",
    artist: "The Beatles",
    key: "C",
    capo: 0,
    bpm: 66,
    body: `{time: 4/4}
{section: Intro}
| [F] | [Eb] [G] |

{section: Verse 1}
Something in the…
| [C] | [Cmaj7] | [C7] | [F] |
| [D7] | [G] | [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
| [F] | [Eb] [G] |

{section: Verse 2}
Somewhere in her…
| [C] | [Cmaj7] | [C7] | [F] |
| [D7] | [G] | [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
| [F] | [Eb] [G] |

{section: Bridge}
You're asking me…
| [A] | [C#m] | [F#m] | [A] |
| [D] | [G] | [A] | [A] |
| [A] | [C#m] | [F#m] | [A] |
| [D] | [G] | [A] | [A] |

{section: Solo}
| [C] | [Cmaj7] | [C7] | [F] |
| [D7] | [G] | [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
| [F] | [Eb] [G] |

{section: Verse 3}
Something in the…
| [C] | [Cmaj7] | [C7] | [F] |
| [D7] | [G] | [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
| [F] | [Eb] [G] |

{section: Outro}
| [F] | [Eb] [G] | [C] | [C] |`,
  },
  {
    title: "Norwegian Wood",
    artist: "The Beatles",
    key: "D",
    capo: 2,
    bpm: 180,
    body: `{time: 3/4}
{section: Intro}
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Verse 1}
I once had…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Bridge}
She asked me…
| [Dm] | [Dm] | [G] | [G] |
| [Dm] | [Dm] | [Em] | [Em] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
I sat on…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Interlude}
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Bridge}
She told me…
| [Dm] | [Dm] | [G] | [G] |
| [Dm] | [Dm] | [Em] | [Em] |
| [A] | [A] | [A] | [A] |

{section: Verse 3}
And when I…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Outro}
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |`,
  },
  {
    title: "In My Life",
    artist: "The Beatles",
    key: "A",
    capo: 0,
    bpm: 103,
    body: `{time: 4/4}
{section: Intro}
| [A] | [E] | [A] | [E] |

{section: Verse 1}
There are places…
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
All these places…
| [F#m] | [D] | [G] | [A] |
| [F#m] | [B] | [Dm] | [A] |

{section: Interlude}
| [A] | [E] | [A] | [E] |

{section: Verse 2}
But of all…
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
Though I know…
| [F#m] | [D] | [G] | [A] |
| [F#m] | [B] | [Dm] | [A] |

{section: Solo}
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
Though I know…
| [F#m] | [D] | [G] | [A] |
| [F#m] | [B] | [Dm] | [A] |

{section: Outro}
| [Dm] | [A] | [Dm] | [A] |`,
  },
  {
    title: "A Hard Day's Night",
    artist: "The Beatles",
    key: "G",
    capo: 0,
    bpm: 139,
    body: `{time: 4/4}
{section: Intro}
| [Gsus4] |

{section: Verse 1}
It's been a…
| [G] | [C] [G] | [F] | [G] |
| [G] | [C] [G] | [F] | [G] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
You know I…
| [G] | [C] [G] | [F] | [G] |
| [G] | [C] [G] | [F] | [G] |
| [C] | [D] | [G] | [G] |

{section: Bridge}
When I'm home…
| [Bm] | [Em] | [Bm] | [G] |
| [Em] | [C] | [D] | [D] |

{section: Verse 3}
It's been a…
| [G] | [C] [G] | [F] | [G] |
| [G] | [C] [G] | [F] | [G] |
| [C] | [D] | [G] | [G] |

{section: Solo}
| [G] | [C] [G] | [F] | [G] |
| [G] | [C] [G] | [F] | [G] |
| [C] | [D] | [G] | [G] |

{section: Bridge}
When I'm home…
| [Bm] | [Em] | [Bm] | [G] |
| [Em] | [C] | [D] | [D] |

{section: Verse 4}
It's been a…
| [G] | [C] [G] | [F] | [G] |
| [G] | [C] [G] | [F] | [G] |
| [C] | [D] | [G] | [G] |

{section: Outro}
| [G] | [F] [G] | [G] | [F] [G] |`,
  },
  {
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    key: "G",
    capo: 0,
    bpm: 60,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [G] | [Em] | [G] |
| [Em] | [A] | [Em] | [A] |
| [G] | [G] | [Em] | [G] |
| [Em] | [G] | [Em] | [A] |
| [Em] | [A] | [G] | [G] |

{section: Verse 1}
So so you…
| [C] | [D/F#] | [Am] | [G] |
| [D/F#] | [C] | [Am] | [G] |

{section: Interlude}
| [Em] | [G] | [Em] | [G] |
| [Em] | [A] | [Em] | [A] |
| [G] | [G] |

{section: Verse 2}
How I wish…
| [C] | [D/F#] | [Am] | [G] |
| [D/F#] | [C] | [Am] | [G] |
| [C] | [D/F#] | [Am] | [G] |
| [D/F#] | [C] | [Am] | [G] |

{section: Outro}
| [Em] | [G] | [Em] | [G] |
| [Em] | [A] | [Em] | [A] |
| [G] | [G] | [Em] | [G] |
| [Em] | [G] | [Em] | [A] |
| [Em] | [A] | [G] | [G] |`,
  },
  {
    title: "Comfortably Numb",
    artist: "Pink Floyd",
    key: "Bm",
    capo: 0,
    bpm: 64,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [Bm] |

{section: Verse 1}
Hello…
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |

{section: Chorus}
There is no…
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |

{section: Solo}
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |

{section: Verse 2}
Okay…
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |

{section: Chorus}
There is no…
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |
| [D] | [A] | [D] | [A] |
| [C] | [G] | [D] | [D] |

{section: Solo}
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [Em] | [Bm] |`,
  },
  {
    title: "Hotel California",
    artist: "Eagles",
    key: "Am",
    capo: 2,
    bpm: 74,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 1}
On a dark…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 2}
There she stood…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Chorus}
Welcome to the…
| [F] | [C] | [E7] | [Am] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 3}
Her mind is…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 4}
So I called…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Chorus}
Welcome to the…
| [F] | [C] | [E7] | [Am] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 5}
Mirrors on the…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Verse 6}
Last thing I…
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |

{section: Solo}
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |
| [Am] | [E7] | [G] | [D] |
| [F] | [C] | [Dm] | [E7] |`,
  },
  {
    title: "Take It Easy",
    artist: "Eagles",
    key: "G",
    capo: 0,
    bpm: 139,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [G] | [G] |

{section: Verse 1}
Well I'm a-runnin'…
| [G] | [G] | [G] | [G] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
Take it easy…
| [Em] | [C] | [G] | [D] |
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Verse 2}
Well I'm a-standin'…
| [G] | [G] | [G] | [G] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
Take it easy…
| [Em] | [C] | [G] | [D] |
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Solo}
| [G] | [G] | [G] | [G] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Verse 3}
Well I'm a-runnin'…
| [G] | [G] | [G] | [G] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
Take it easy…
| [Em] | [C] | [G] | [D] |
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Outro}
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |`,
  },
  {
    title: "Dreams",
    artist: "Fleetwood Mac",
    key: "F",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [F] | [G] | [F] | [G] |

{section: Verse 1}
Now here you…
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Chorus}
Thunder only happens…
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Verse 2}
Now here I…
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Chorus}
Thunder only happens…
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Interlude}
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Chorus}
Thunder only happens…
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |

{section: Outro}
| [F] | [G] | [F] | [G] |
| [F] | [G] | [F] | [G] |`,
  },
  {
    title: "Have You Ever Seen the Rain",
    artist: "Creedence Clearwater Revival",
    key: "C",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [C] | [G] |
| [C] | [C] |

{section: Verse 1}
Someone told me…
| [C] | [C] | [C] | [C] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] | [C] |

{section: Verse 2}
Yesterday and days…
| [C] | [C] | [C] | [C] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
| [F] | [G] | [C] | [C] |`,
  },
  {
    title: "Bad Moon Rising",
    artist: "Creedence Clearwater Revival",
    key: "D",
    capo: 0,
    bpm: 179,
    body: `{time: 4/4}
{section: Intro}
| [D] | [A] [G] | [D] | [D] |

{section: Verse 1}
I see the…
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 2}
I hear hurricanes…
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Solo}
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |

{section: Verse 3}
Hope you got…
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |`,
  },
  {
    title: "Proud Mary",
    artist: "Creedence Clearwater Revival",
    key: "D",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [C] [A] | [C] [A] | [C] [A] | [G] [F] |
| [D] | [D] |

{section: Verse 1}
Left a good…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |

{section: Verse 2}
Cleaned a lot…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |

{section: Solo}
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |

{section: Verse 3}
If you come…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |

{section: Outro}
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |`,
  },
  {
    title: "Who'll Stop the Rain",
    artist: "Creedence Clearwater Revival",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [C] | [G] |

{section: Verse 1}
Long as I…
| [G] | [G] | [C] | [G] |
| [G] | [G] | [C] | [D] |

{section: Chorus}
And I wonder…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
I went down…
| [G] | [G] | [C] | [G] |
| [G] | [G] | [C] | [D] |

{section: Chorus}
And I wonder…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Solo}
| [G] | [G] | [C] | [G] |
| [G] | [G] | [C] | [D] |

{section: Verse 3}
Heard the singers…
| [G] | [G] | [C] | [G] |
| [G] | [G] | [C] | [D] |

{section: Chorus}
And I wonder…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "Blowin' in the Wind",
    artist: "Bob Dylan",
    key: "G",
    capo: 0,
    bpm: 88,
    body: `{time: 4/4}
{section: Intro}
| [G] [C] | [G] | [G] [C] | [D] |

{section: Verse 1}
How many roads…
| [G] [C] | [G] | [G] [C] | [G] |
| [G] [C] | [G] | [G] [C] | [D] |
| [G] [C] | [G] | [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] | [C] [D] | [G] |

{section: Interlude}
| [G] [C] | [G] | [G] [C] | [D] |

{section: Verse 2}
Yes and how…
| [G] [C] | [G] | [G] [C] | [G] |
| [G] [C] | [G] | [G] [C] | [D] |
| [G] [C] | [G] | [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] | [C] [D] | [G] |

{section: Interlude}
| [G] [C] | [G] | [G] [C] | [D] |

{section: Verse 3}
Yes and how…
| [G] [C] | [G] | [G] [C] | [G] |
| [G] [C] | [G] | [G] [C] | [D] |
| [G] [C] | [G] | [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] | [C] [D] | [G] |

{section: Outro}
| [G] [C] | [G] | [G] [C] | [D] |`,
  },
  {
    title: "Like a Rolling Stone",
    artist: "Bob Dylan",
    key: "C",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [C] | [F] | [G] | [G] |

{section: Verse 1}
Once upon a…
| [C] | [Dm] | [Em] | [F] |
| [G] | [G] | [C] | [Dm] |
| [Em] | [F] | [G] | [G] |

{section: Pre-chorus}
You used to…
| [F] | [G] | [F] | [G] |
| [F] | [Em] | [Dm] | [C] |
| [F] | [Em] | [Dm] | [C] |
| [Dm] | [F] | [G] | [G] |

{section: Chorus}
How does it…
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |

{section: Verse 2}
You've gone to…
| [C] | [Dm] | [Em] | [F] |
| [G] | [G] | [C] | [Dm] |
| [Em] | [F] | [G] | [G] |

{section: Pre-chorus}
You said you'd…
| [F] | [G] | [F] | [G] |
| [F] | [Em] | [Dm] | [C] |
| [F] | [Em] | [Dm] | [C] |
| [Dm] | [F] | [G] | [G] |

{section: Chorus}
How does it…
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |

{section: Verse 3}
You never turned…
| [C] | [Dm] | [Em] | [F] |
| [G] | [G] | [C] | [Dm] |
| [Em] | [F] | [G] | [G] |

{section: Pre-chorus}
Ain't it hard…
| [F] | [G] | [F] | [G] |
| [F] | [Em] | [Dm] | [C] |
| [F] | [Em] | [Dm] | [C] |
| [Dm] | [F] | [G] | [G] |

{section: Chorus}
How does it…
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |

{section: Verse 4}
Princess on the…
| [C] | [Dm] | [Em] | [F] |
| [G] | [G] | [C] | [Dm] |
| [Em] | [F] | [G] | [G] |

{section: Pre-chorus}
Go to him…
| [F] | [G] | [F] | [G] |
| [F] | [Em] | [Dm] | [C] |
| [F] | [Em] | [Dm] | [C] |
| [Dm] | [F] | [G] | [G] |

{section: Chorus}
How does it…
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |
| [C] | [F] | [G] | [G] |

{section: Outro}
| [C] | [F] | [G] | [G] |`,
  },
  {
    title: "Make You Feel My Love",
    artist: "Bob Dylan",
    key: "G",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Verse 1}
When the rain…
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |

{section: Verse 2}
When the evening…
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |

{section: Bridge}
I know you…
| [C] | [G] | [B7] | [Em] |
| [C] | [G] | [A7] | [D7] |

{section: Verse 3}
I'd go hungry…
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |

{section: Interlude}
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |

{section: Bridge}
The storms are…
| [C] | [G] | [B7] | [Em] |
| [C] | [G] | [A7] | [D7] |

{section: Verse 4}
I could make…
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |`,
  },
  {
    title: "The Sound of Silence",
    artist: "Simon & Garfunkel",
    key: "Am",
    capo: 6,
    bpm: 107,
    body: `{time: 4/4}
{section: Intro}
| [Am] |

{section: Verse 1}
Hello darkness my…
| [Am] | [G] | [G] | [Am] |
| [C] | [F] [C] | [C] | [F] [C] |
| [F] | [F] | [C] | [C] [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 2}
In restless dreams…
| [Am] | [G] | [G] | [Am] |
| [C] | [F] [C] | [C] | [F] [C] |
| [F] | [F] | [C] | [C] [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 3}
And in the…
| [Am] | [G] | [G] | [Am] |
| [C] | [F] [C] | [C] | [F] [C] |
| [F] | [F] | [C] | [C] [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 4}
Fools said I…
| [Am] | [G] | [G] | [Am] |
| [C] | [F] [C] | [C] | [F] [C] |
| [F] | [F] | [C] | [C] [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 5}
And the people…
| [Am] | [G] | [G] | [Am] |
| [C] | [F] [C] | [C] | [F] [C] |
| [F] | [F] | [C] | [C] [Am] |
| [C] | [G] | [Am] | [Am] |`,
  },
  {
    title: "The Boxer",
    artist: "Simon & Garfunkel",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
I am just…
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Verse 2}
When I left…
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Chorus}
Lie la lie…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [G] | [G] |
| [F] | [F] | [C] | [C] |

{section: Verse 3}
Asking only workman's…
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Chorus}
Lie la lie…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [G] | [G] |
| [F] | [F] | [C] | [C] |

{section: Instrumental}
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Verse 4}
Then I'm laying…
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Verse 5}
In the clearing…
| [C] | [C] | [Am] | [Am] |
| [G] | [G] | [C] | [C] |
| [C] | [C] | [Am] | [Am] |
| [G] | [F] | [C] | [C] |

{section: Chorus}
Lie la lie…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [G] | [G] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
Lie la lie…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [G] | [G] |
| [F] | [F] | [C] | [C] |`,
  },
  {
    title: "Mrs. Robinson",
    artist: "Simon & Garfunkel",
    key: "E",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Verse 1}
We'd like to…
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [A] | [A7] |
| [D] | [G] | [C] | [Am] |
| [E] | [E] | [D] | [D] |

{section: Chorus}
And here's to…
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [Am] | [E] |

{section: Verse 2}
Hide it in…
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [A] | [A7] |
| [D] | [G] | [C] | [Am] |
| [E] | [E] | [D] | [D] |

{section: Chorus 2}
And here's to…
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [Am] | [E] |

{section: Verse 3}
Sitting on a…
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [A] | [A7] |
| [D] | [G] | [C] | [Am] |
| [E] | [E] | [D] | [D] |

{section: Chorus 3}
Where have you…
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [Em] | [G] | [Em] |
| [C] | [C] | [Am] | [E] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Cecilia",
    artist: "Simon & Garfunkel",
    key: "G",
    capo: 2,
    bpm: 104,
    body: `{time: 4/4}
{section: Chorus}
Cecilia, you're breaking…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Refrain}
Oh Cecilia, I'm…
| [C] | [G] | [C] | [G] |
| [C] | [D] | [G] | [G] |

{section: Chorus 2}
Cecilia, you're breaking…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Refrain 2}
Oh Cecilia, I'm…
| [C] | [G] | [C] | [G] |
| [C] | [D] | [G] | [G] |

{section: Verse 1}
Making love in…
| [G] | [C] | [G] | [D] |
| [C] | [G] | [D] | [G] |

{section: Chorus 3}
Cecilia, you're breaking…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Refrain 3}
Oh Cecilia, I'm…
| [C] | [G] | [C] | [G] |
| [C] | [D] | [G] | [G] |

{section: Instrumental}
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [C] | [G] | [C] | [G] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Jubilation, she loves…
| [G] | [C] | [G] | [D] |
| [C] | [G] | [D] | [G] |

{section: Outro}
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [G] | [G] | [G] |`,
  },
  {
    title: "Fire and Rain",
    artist: "James Taylor",
    key: "A",
    capo: 3,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [A] | [Em] | [D] | [A] |

{section: Verse 1}
Just yesterday morning…
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |

{section: Chorus}
I've seen fire…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [F#m] | [F#m] | [E] | [E] |

{section: Verse 2}
Won't you look…
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |

{section: Chorus 2}
I've seen fire…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [F#m] | [F#m] | [E] | [E] |

{section: Verse 3}
Been walking my…
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |
| [A] | [Em] | [D] | [A] |
| [A] | [Em] | [D] | [E] |

{section: Chorus 3}
I've seen fire…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [F#m] | [F#m] | [E] | [E] |

{section: Outro}
| [A] | [Em] | [D] | [A] |`,
  },
  {
    title: "You've Got a Friend",
    artist: "James Taylor",
    key: "G",
    capo: 1,
    bpm: 86,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [C] |

{section: Verse 1}
When you're down…
| [Em] | [B7] | [Em] | [B7] |
| [Em] | [B7] | [Em] | [Em] |
| [Am] | [D] | [G] | [C] |
| [Am] | [D] | [D] | [D] |

{section: Chorus}
You just call…
| [G] | [G] | [C] | [C] |
| [G] | [G] | [Am] | [D] |
| [G] | [G] | [C] | [C] |
| [Em] | [Em] | [Am] | [D] |
| [G] | [G] |

{section: Verse 2}
If the sky…
| [Em] | [B7] | [Em] | [B7] |
| [Em] | [B7] | [Em] | [Em] |
| [Am] | [D] | [G] | [C] |
| [Am] | [D] | [D] | [D] |

{section: Chorus 2}
You just call…
| [G] | [G] | [C] | [C] |
| [G] | [G] | [Am] | [D] |
| [G] | [G] | [C] | [C] |
| [Em] | [Em] | [Am] | [D] |
| [G] | [G] |

{section: Bridge}
Ain't it good…
| [F] | [F] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Chorus 3}
You just call…
| [G] | [G] | [C] | [C] |
| [G] | [G] | [Am] | [D] |
| [G] | [G] | [C] | [C] |
| [Em] | [Em] | [Am] | [D] |
| [G] | [G] |

{section: Outro}
| [G] | [C] | [G] | [G] |`,
  },
  {
    title: "Big Yellow Taxi",
    artist: "Joni Mitchell",
    key: "A",
    capo: 0,
    bpm: 88,
    body: `{time: 4/4}
{section: Verse 1}
They paved paradise…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus}
Don't it always…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
They took all…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 2}
Don't it always…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 3}
Hey farmer, farmer…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 3}
Don't it always…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 4}
Late last night…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 4}
Don't it always…
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Outro}
| [D] | [E] | [A] | [A] |`,
  },
  {
    title: "Heart of Gold",
    artist: "Neil Young",
    key: "Em",
    capo: 0,
    bpm: 85,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [D] | [Em] | [Em] |

{section: Verse 1}
I want to…
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [G] | [C] | [G] |
| [Em] | [G] | [C] | [G] |

{section: Interlude}
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [D] | [Em] | [Em] |

{section: Verse 2}
I've been to…
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [G] | [C] | [G] |
| [Em] | [G] | [C] | [G] |

{section: Interlude 2}
| [Em] | [C] | [D] | [G] |
| [Em] | [C] | [D] | [G] |
| [Em] | [D] | [Em] | [Em] |

{section: Outro}
| [Em] | [G] | [C] | [G] |
| [Em] | [G] | [C] | [G] |
| [Em] | [D] | [Em] | [Em] |`,
  },
  {
    title: "Rockin' in the Free World",
    artist: "Neil Young",
    key: "Em",
    capo: 0,
    bpm: 128,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |

{section: Verse 1}
There's colors on…
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |

{section: Chorus}
Keep on rockin'…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Verse 2}
I see a…
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |

{section: Chorus 2}
Keep on rockin'…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Solo}
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |

{section: Verse 3}
We got a…
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |
| [Em] | [Em] | [D] | [C] |

{section: Chorus 3}
Keep on rockin'…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Outro}
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |
| [Em] | [Em] | [Em] | [Em] |`,
  },
  {
    title: "Wild World",
    artist: "Cat Stevens",
    key: "Am",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |

{section: Verse 1}
Now that I've…
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |

{section: Chorus}
Oh, baby, baby…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [Dm] | [E] |

{section: Verse 2}
You know I've…
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |

{section: Chorus 2}
Oh, baby, baby…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [Dm] | [E] |

{section: Instrumental}
| [Am] | [D7] | [G] | [Cmaj7] |
| [F] | [Dm] | [E] | [E] |

{section: Chorus 3}
Oh, baby, baby…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [Dm] | [E] |

{section: Outro}
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |`,
  },
  {
    title: "Father and Son",
    artist: "Cat Stevens",
    key: "G",
    capo: 0,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [C] | [Am] |

{section: Verse 1}
It's not time…
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Verse 2}
How can I…
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [D] | [C] | [G] | [G] |

{section: Verse 3}
It's not time…
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Verse 4}
All the times…
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [D] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [G] | [Bm] | [C] | [Am] |
| [G] | [Em] | [Am] | [D] |
| [D] | [C] | [G] | [G] |

{section: Outro}
| [D] | [C] | [G] | [G] |`,
  },
  {
    title: "The First Cut Is the Deepest",
    artist: "Cat Stevens",
    key: "G",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [C] | [D] |

{section: Verse 1}
I would have…
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Chorus}
The first cut…
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Verse 2}
I still want…
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Chorus 2}
The first cut…
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Solo}
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Chorus 3}
The first cut…
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Outro}
| [G] | [D] | [C] | [D] |
| [G] | [G] |`,
  },
  {
    title: "Fast Car",
    artist: "Tracy Chapman",
    key: "C",
    capo: 2,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Verse 1}
You got a…
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Verse 2}
You see my…
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Verse 3}
You got a…
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Chorus}
So I remember…
| [F] | [C] | [G] | [Em] |
| [F] | [C] | [G] | [Em] |
| [F] | [C] | [G] | [D] |

{section: Verse 4}
You got a…
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Chorus 2}
So I remember…
| [F] | [C] | [G] | [Em] |
| [F] | [C] | [G] | [Em] |
| [F] | [C] | [G] | [D] |

{section: Verse 5}
You got a…
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |

{section: Outro}
| [C] | [G] | [Em] | [D] |
| [C] | [G] | [Em] | [D] |`,
  },
  {
    title: "Talkin' 'bout a Revolution",
    artist: "Tracy Chapman",
    key: "G",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |

{section: Verse 1}
Don't you know…
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |

{section: Verse 2}
While they're standing…
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |

{section: Chorus}
Poor people gonna…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Chorus 2}
And finally the…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 3}
Don't you know…
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |

{section: Outro}
| [G] | [C] | [Em] | [D] |
| [G] | [C] | [Em] | [D] |`,
  },
  {
    title: "Give Me One Reason",
    artist: "Tracy Chapman",
    key: "E",
    capo: 2,
    bpm: 95,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Verse 1}
Give me one…
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Verse 2}
I don't want…
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Verse 3}
This youthful heart…
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Solo}
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Verse 4}
Give me one…
| [E] | [E] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B] | [A] | [E] | [B] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Folsom Prison Blues",
    artist: "Johnny Cash",
    key: "E",
    capo: 0,
    bpm: 105,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
I hear the…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Verse 2}
When I was…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Solo}
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Verse 3}
I bet there's…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Verse 4}
Well if they…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Ring of Fire",
    artist: "Johnny Cash",
    key: "G",
    capo: 0,
    bpm: 105,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [G] | [G] |

{section: Verse 1}
Love is a…
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |

{section: Chorus}
I fell into…
| [D] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |
| [G] | [G] | [D] | [G] |
| [D] | [G] | [G] | [G] |

{section: Instrumental}
| [G] | [D] | [G] | [G] |

{section: Verse 2}
The taste of…
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |

{section: Chorus 2}
I fell into…
| [D] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |
| [G] | [G] | [D] | [G] |
| [D] | [G] | [G] | [G] |

{section: Chorus 3}
I fell into…
| [D] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |
| [G] | [G] | [D] | [G] |
| [D] | [G] | [G] | [G] |

{section: Outro}
| [D] | [G] | [G] | [G] |`,
  },
  {
    title: "I Walk the Line",
    artist: "Johnny Cash",
    key: "E",
    capo: 1,
    bpm: 104,
    body: `{time: 4/4}
{section: Verse 1}
I keep a…
| [B7] | [B7] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Verse 2}
I find it…
| [E7] | [E7] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |

{section: Verse 3}
As sure as…
| [A7] | [A7] | [D] | [D] |
| [A7] | [A7] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A7] | [A7] | [D] | [D] |

{section: Verse 4}
You've got a…
| [E7] | [E7] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |

{section: Verse 5}
I keep a…
| [B7] | [B7] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Outro}
| [E] | [E] |`,
  },
  {
    title: "Hurt",
    artist: "Johnny Cash",
    key: "Am",
    capo: 0,
    bpm: 93,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [C] | [D] | [Am] |

{section: Verse 1}
I hurt myself…
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [G] |

{section: Chorus}
What have I…
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [G] |

{section: Verse 2}
I wear this…
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [Am] |
| [Am] | [C] | [D] | [G] |

{section: Chorus 2}
What have I…
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [G] |

{section: Chorus 3}
If I could…
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [Am] | [F] | [C] |
| [G] | [G] |

{section: Outro}
| [Am] | [C] | [D] | [Am] |`,
  },
  {
    title: "Leaving on a Jet Plane",
    artist: "John Denver",
    key: "G",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Verse 1}
All my bags…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Chorus}
So kiss me…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Verse 2}
There's so many…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Chorus 2}
So kiss me…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Verse 3}
Now the time…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Chorus 3}
So kiss me…
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |
| [G] | [C] | [G] | [C] |
| [G] | [C] | [D] | [D] |

{section: Outro}
| [G] | [G] | [G] | [G] |`,
  },
  {
    title: "Jolene",
    artist: "Dolly Parton",
    key: "Am",
    capo: 4,
    bpm: 111,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [Am] | [Am] |

{section: Chorus}
Jolene, Jolene, Jolene…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Verse 1}
Your beauty is…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Verse 2}
He talks about…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Chorus 2}
Jolene, Jolene, Jolene…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Verse 3}
You could have…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Chorus 3}
Jolene, Jolene, Jolene…
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |
| [Am] | [C] | [G] | [Am] |
| [G] | [Em] | [Am] | [Am] |

{section: Outro}
| [Am] | [C] | [G] | [Am] |
| [Am] | [Am] | [Am] | [Am] |`,
  },
  {
    title: "I Will Always Love You",
    artist: "Dolly Parton",
    key: "G",
    capo: 2,
    bpm: 68,
    body: `{time: 4/4}
{section: Verse 1}
If I should…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus}
And I will…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Verse 2}
Bittersweet memories…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus 2}
And I will…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Bridge}
I hope life…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus 3}
And I will…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Outro}
| [G] | [Em] | [C] | [D] |
| [G] | [G] |`,
  },
  {
    title: "On the Road Again",
    artist: "Willie Nelson",
    key: "C",
    capo: 4,
    bpm: 115,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
On the road…
| [C] | [C] | [E7] | [E7] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [F] | [G] | [C] | [C] |

{section: Verse 2}
On the road…
| [C] | [C] | [E7] | [E7] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [F] | [G] | [C] | [C] |

{section: Bridge}
On the road…
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [G] | [G] |

{section: Verse 3}
On the road…
| [C] | [C] | [E7] | [E7] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [F] | [G] | [C] | [C] |

{section: Solo}
| [C] | [C] | [E7] | [E7] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [F] | [G] | [C] | [C] |

{section: Bridge 2}
On the road…
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [G] | [G] |

{section: Verse 4}
On the road…
| [C] | [C] | [E7] | [E7] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [F] | [G] | [C] | [C] |

{section: Outro}
| [C] | [C] | [C] | [C] |`,
  },
  {
    title: "Blue Eyes Crying in the Rain",
    artist: "Willie Nelson",
    key: "E",
    capo: 0,
    bpm: 98,
    body: `{time: 4/4}
{section: Intro}
| [B7] | [E] |

{section: Verse 1}
In the twilight…
| [E] | [E] | [B7] | [E] |
| [E] | [E] | [B7] | [E] |

{section: Bridge}
Love is like…
| [A] | [E] | [B7] | [E] |
| [A] | [E] | [B7] | [E] |

{section: Solo}
| [E] | [E] | [B7] | [E] |
| [E] | [E] | [B7] | [E] |

{section: Verse 2}
Someday when we…
| [E] | [E] | [B7] | [E] |
| [E] | [E] | [B7] | [E] |

{section: Outro}
| [B7] | [E] |`,
  },
  {
    title: "Tennessee Whiskey",
    artist: "Chris Stapleton",
    key: "G",
    capo: 2,
    bpm: 48,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Am] | [G] | [Am] |

{section: Verse 1}
Used to spend…
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Chorus}
You're as smooth…
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Verse 2}
I've looked for…
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Chorus 2}
You're as smooth…
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Solo}
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Chorus 3}
You're as smooth…
| [G] | [Am] | [G] | [Am] |
| [G] | [Am] | [G] | [Am] |

{section: Outro}
| [G] | [Am] | [G] | [Am] |
| [G] | [G] |`,
  },
  {
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    key: "D",
    capo: 0,
    bpm: 79,
    body: `{time: 4/4}
{section: Intro}
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Verse 1}
When your legs…
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Pre-chorus}
And I'm thinking…
| [Em] | [A] | [D] | [Bm] |
| [Em] | [A] | [D] | [A] |

{section: Chorus}
So honey now…
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Verse 2}
When my hair's…
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Pre-chorus 2}
And I'm thinking…
| [Em] | [A] | [D] | [Bm] |
| [Em] | [A] | [D] | [A] |

{section: Chorus 2}
So honey now…
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Solo}
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Chorus 3}
So honey now…
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |

{section: Outro}
| [D] [D/F#] | [G] [A] | [D] [D/F#] | [G] [A] |
| [D] |`,
  },
  {
    title: "Shape of You",
    artist: "Ed Sheeran",
    key: "Am",
    capo: 4,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Dm] | [F] | [G] |

{section: Verse 1}
The club isn't…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Pre-chorus}
Girl, you know…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Chorus}
I'm in love…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Post-chorus}
Oh I oh…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Verse 2}
One week in…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Pre-chorus 2}
Girl, you know…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Chorus 2}
I'm in love…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Post-chorus 2}
Oh I oh…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Bridge}
Come on, be…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Chorus 3}
I'm in love…
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |
| [Am] | [Dm] | [F] | [G] |

{section: Outro}
| [Am] | [Dm] | [F] | [G] |`,
  },
  {
    title: "Love Story",
    artist: "Taylor Swift",
    key: "D",
    capo: 0,
    bpm: 119,
    body: `{time: 4/4}
{section: Intro}
| [D] | [A] | [Bm] | [G] |

{section: Verse 1}
We were both…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Pre-chorus}
That you were…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus}
Romeo, take me…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Verse 2}
So I sneak…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Pre-chorus 2}
'Cause you were…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus 2}
Romeo, take me…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Bridge}
I got tired…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus 3}
Romeo, save me…
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [C#m] | [A] |

{section: Outro}
| [E] | [B] | [C#m] | [A] |
| [E] |`,
  },
  {
    title: "You Belong with Me",
    artist: "Taylor Swift",
    key: "D",
    capo: 4,
    bpm: 130,
    body: `{time: 4/4}
{section: Intro}
| [D] | [A] | [Em] | [G] |

{section: Verse 1}
You're on the…
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |

{section: Pre-chorus}
But she wears…
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |

{section: Chorus}
If you could…
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [D] |

{section: Verse 2}
Walking the streets…
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |
| [D] | [A] | [Em] | [G] |

{section: Pre-chorus 2}
She wears high…
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |

{section: Chorus 2}
If you could…
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [D] |

{section: Bridge}
Oh, I remember…
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Chorus 3}
If you could…
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [A] |
| [G] | [A] | [D] | [D] |

{section: Outro}
| [D] | [A] | [Em] | [G] |
| [D] |`,
  },
];
