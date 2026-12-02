// Practice charts for catalog songs: the song's sections and chords bar by bar,
// with short line cues. No other lyrics, no melody or riff tab, and never copied
// from chord sites. Keys and voicings are practice settings and may differ from
// the recording.
//
// Body format: {time: 4/4} (repeat it before the bars where the meter changes;
// beats are the denominator's unit), {section: Name}, then bar lines like
// "| [C] [G] | [Am] [F] |" (chords in a bar share its beats). In a sung section,
// a cue line ending in "…" sits above the bar where each lyric line starts: at
// most three words for the section's first line, one word for every other line.
// A chord in a bar may be followed by the one word it lands on, shown under
// the chord: "| [Am] | [C] late |", "| [C] find [G] times |". Where every
// chord in a row has its word, the row has no cue line: the words sung before
// its first chord lead the row instead, "When I | [C] find [G] times |".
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
I…
| [G] | [D] | [C] | [C] |
It's…
| [G] | [D] | [Am] | [Am] |
I…
| [G] | [D] | [C] | [C] |

{section: Chorus}
Knock, knock, knockin'…
| [G] | [D] | [Am] | [Am] |
Knock…
| [G] | [D] | [C] | [C] |
Knock…
| [G] | [D] | [Am] | [Am] |
Knock…
| [G] | [D] | [C] | [C] |

{section: Verse 2}
Mama, put my…
| [G] | [D] | [Am] | [Am] |
I…
| [G] | [D] | [C] | [C] |
That…
| [G] | [D] | [Am] | [Am] |
I…
| [G] | [D] | [C] | [C] |

{section: Chorus}
Knock, knock, knockin'…
| [G] | [D] | [Am] | [Am] |
Knock…
| [G] | [D] | [C] | [C] |
Knock…
| [G] | [D] | [Am] | [Am] |
Knock…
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
| [G] | [G] |
And…
| [Em] | [Em] |
And…
| [C] | [D] | [G] | [G] |
No…
| [G] | [G] |
Oh…
| [Em] | [Em] |
Just…
| [C] | [D] | [G] | [G] |

{section: Chorus}
So darlin', darlin'…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
Oh…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
If the sky…
| [G] | [G] |
Should…
| [Em] | [Em] |
Or…
| [C] | [D] | [G] | [G] |
I…
| [G] | [G] |
No…
| [Em] | [Em] |
Just…
| [C] | [D] | [G] | [G] |

{section: Chorus}
So darlin', darlin'…
| [G] | [G] | [Em] | [Em] |
| [C] | [D] | [G] | [G] |
Oh…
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
| [Em7] | [G] |
That…
| [Dsus4] | [A7sus4] |
By…
| [Em7] | [G] |
Realised…
| [Dsus4] | [A7sus4] |
I…
| [Em7] | [G] |
Feels…
| [Dsus4] | [A7sus4] |

{section: Verse 2}
Backbeat the word…
| [Em7] | [G] |
That…
| [Dsus4] | [A7sus4] |
I'm…
| [Em7] | [G] |
But…
| [Dsus4] | [A7sus4] |
I…
| [Em7] | [G] |
Feels…
| [Dsus4] | [A7sus4] |

{section: Pre-chorus}
And all the…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
And…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
There…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
But…
| [Cadd9] | [Dsus4] | [A7sus4] | [A7sus4] |

{section: Chorus}
Because maybe…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |
And…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |

{section: Verse 3}
Today was gonna…
| [Em7] | [G] |
But…
| [Dsus4] | [A7sus4] |
By…
| [Em7] | [G] |
Realised…
| [Dsus4] | [A7sus4] |
I…
| [Em7] | [G] |
Feels…
| [Dsus4] | [A7sus4] |

{section: Pre-chorus}
And all the…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
And…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
There…
| [Cadd9] | [Dsus4] | [Em7] | [Em7] |
But…
| [Cadd9] | [Dsus4] | [A7sus4] | [A7sus4] |

{section: Chorus}
I said maybe…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |
And…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |

{section: Chorus}
I said maybe…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |
And…
| [Cadd9] | [Em7] |
You're…
| [G] | [Em7] |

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
When I | [C] find [G] times | [Am] Mother [F] Mary | [C] comes [G] speaking | [F] wisdom [C] be |
And in my | [C] hour [G] darkness | [Am] standing [F] right | [C] front [G] speaking | [F] wisdom [C] be |

{section: Chorus}
Let it | [Am] be [G] be | [F] be [C] be |
| [C] whisper [G] wisdom | [F] be [C] |

{section: Verse 2}
And when the | [C] broken [G] people | [Am] living [F] world | [C] agree [G] there | [F] answer [C] be |
For | [C] though [G] parted | [Am] still [F] they | [C] see [G] there | [F] answer [C] be |

{section: Chorus}
Let it | [Am] be [G] be | [F] be [C] be |
| [C] there [G] answer | [F] be [C] |

{section: Chorus}
Let it | [Am] be [G] be | [F] be [C] be |
| [C] whisper [G] wisdom | [F] be [C] |

{section: Interlude}
| [F] [C/E] [Dm] [C] | [Bb] [F/A] | [G] | [F] [C] |

{section: Solo}
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |
| [C] [G] | [Am] [F] | [C] [G] | [F] [C] |

{section: Chorus}
Let it | [Am] be [G] be | [F] be [C] be |
| [C] whisper [G] wisdom | [F] be [C] |

{section: Verse 3}
And when the | [C] night [G] cloudy | [Am] still [F] light | [C] shines [G] shine | [F] tomorrow [C] be |
I | [C] wake [G] sound | [Am] Mother [F] Mary | [C] comes [G] speaking | [F] wisdom [C] be |

{section: Chorus}
Let it | [Am] be [G] be | [F] be [C] be |
| [C] there [G] answer | [F] be [C] |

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
| [G] | [Em] |
Blue…
| [D] | [C] [G] |
Life…
| [G] | [Em] |
Younger…
| [D] | [C] [G] |

{section: Chorus}
Country roads…
| [G] | [D] |
To…
| [Em] | [C] |
West…
| [G] | [D] |
Take…
| [C] | [G] |

{section: Verse 2}
All my memories…
| [G] | [Em] |
Miner's…
| [D] | [C] [G] |
Dark…
| [G] | [Em] |
Misty…
| [D] | [C] [G] |

{section: Chorus}
Country roads…
| [G] | [D] |
To…
| [Em] | [C] |
West…
| [G] | [D] |
Take…
| [C] | [G] |

{section: Bridge}
I hear her…
| [Em] | [D] | [G] | [G] |
The…
| [F] | [C] | [G] | [G] |
And…
| [Em] | [F] | [C] | [G] |
| [D] | [D] |

{section: Chorus}
Country roads…
| [G] | [D] |
To…
| [Em] | [C] |
West…
| [G] | [D] |
Take…
| [C] | [G] |

{section: Chorus}
Country roads…
| [G] | [D] |
To…
| [Em] | [C] |
West…
| [G] | [D] |
Take…
| [C] | [G] |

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
| [C] | [Am] |
That…
| [C] | [Am] |
But…
| [F] | [G] | [C] | [G] |
It…
| [C] [F] [G] |
The…
| [Am] [F] |
The…
| [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] |
Hallelujah…
| [Am] |
Hallelujah…
| [F] |
Hallelujah…
| [C] [G] |
| [C] |

{section: Verse 2}
Your faith was…
| [C] | [Am] |
You…
| [C] | [Am] |
Her…
| [F] | [G] | [C] | [G] |
She…
| [C] [F] [G] |
She…
| [Am] [F] |
And…
| [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] |
Hallelujah…
| [Am] |
Hallelujah…
| [F] |
Hallelujah…
| [C] [G] |
| [C] |

{section: Verse 3}
You say I…
| [C] | [Am] |
I…
| [C] | [Am] |
But…
| [F] | [G] | [C] | [G] |
There's…
| [C] [F] [G] |
It…
| [Am] [F] |
The…
| [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] |
Hallelujah…
| [Am] |
Hallelujah…
| [F] |
Hallelujah…
| [C] [G] |
| [C] |

{section: Verse 4}
I did my…
| [C] | [Am] |
I…
| [C] | [Am] |
I've…
| [F] | [G] | [C] | [G] |
And…
| [C] [F] [G] |
I'll…
| [Am] [F] |
With…
| [G] [E7] | [Am] |

{section: Chorus}
Hallelujah…
| [F] |
Hallelujah…
| [Am] |
Hallelujah…
| [F] |
Hallelujah…
| [C] [G] |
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
| [D] | [A] |
Take…
| [A7] | [D] |
Remember…
| [G] | [D] |
Then…
| [A7] | [D] |

{section: Verse 2}
Hey Jude don't…
| [D] | [A] |
You…
| [A7] | [D] |
The…
| [G] | [D] |
Then…
| [A7] | [D] |

{section: Bridge}
And anytime you…
| [D7] | [G] |
Don't…
| [Em] [A7] | [D] |
For…
| [D7] | [G] |
By…
| [Em] [A7] | [D] |
Na…
| [D7] | [A] | [A7] |

{section: Verse 3}
Hey Jude don't…
| [D] | [A] |
You…
| [A7] | [D] |
Remember…
| [G] | [D] |
Then…
| [A7] | [D] |

{section: Bridge}
So let it…
| [D7] | [G] |
You're…
| [Em] [A7] | [D] |
And…
| [D7] | [G] |
The…
| [Em] [A7] | [D] |
Na…
| [D7] | [A] | [A7] |

{section: Verse 4}
Hey Jude don't…
| [D] | [A] |
Take…
| [A7] | [D] |
Remember…
| [G] | [D] |
Then…
| [A7] | [D] |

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
| [F] |
All…
| [Em7] [A7] | [Dm] [Dm/C] |
Now…
| [Bb] [C7] |
| [F] [C/E] |
Oh…
| [Dm] [G7] | [Bb] [F] |

{section: Verse 2}
Suddenly…
| [F] |
I'm…
| [Em7] [A7] | [Dm] [Dm/C] |
There's…
| [Bb] [C7] |
| [F] [C/E] |
Oh…
| [Dm] [G7] | [Bb] [F] |

{section: Bridge}
Why she had…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |
I…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |

{section: Verse 3}
Yesterday love was…
| [F] | [Em7] [A7] | [Dm] [Dm/C] |
Now…
| [Bb] [C7] |
| [F] [C/E] |
Oh…
| [Dm] [G7] | [Bb] [F] |

{section: Bridge}
Why she had…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |
I…
| [Em7] [A7] | [Dm] [C] [Bb] | [Gm] [C7] | [F] |

{section: Verse 4}
Yesterday love was…
| [F] | [Em7] [A7] | [Dm] [Dm/C] |
Now…
| [Bb] [C7] |
| [F] [C/E] |
Oh…
| [Dm] [G7] | [Bb] [F] |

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
Here…
| [D] | [D] | [G] | [A7] |

{section: Verse 1}
Little darling it's…
| [D] | [D] | [G] | [A7] |
Little…
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
Here…
| [D] | [D] | [G] | [A7] |

{section: Verse 2}
Little darling the…
| [D] | [D] | [G] | [A7] |
Little…
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
Here…
| [D] | [D] | [G] | [A7] |

{section: Bridge}
Sun sun sun…
| [F] [C] | [G] [D] | [A7] |
Sun…
| [F] [C] |
| [G] [D] | [A7] |
Sun…
| [F] [C] | [G] [D] |
| [A7] |
Sun…
| [F] [C] | [G] [D] | [A7] |
Sun…
| [F] [C] | [G] [D] | [A7] |

{section: Verse 3}
Little darling I…
| [D] | [D] | [G] | [A7] |
Little…
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
Here…
| [D] | [D] | [G] | [A7] |

{section: Chorus}
Here comes the…
| [D] | [D] | [G] | [E7] |
Here…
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
| [C] | [Cmaj7] |
Attracts…
| [C7] | [F] |
| [D7] | [G] |
Something…
| [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
I…
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
You…
| [F] | [Eb] [G] |

{section: Verse 2}
Somewhere in her…
| [C] | [Cmaj7] |
That…
| [C7] | [F] |
| [D7] | [G] |
Something…
| [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
I…
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
You…
| [F] | [Eb] [G] |

{section: Bridge}
You're asking me…
| [A] | [C#m] | [F#m] | [A] |
I…
| [D] | [G] | [A] | [A] |
You…
| [A] | [C#m] | [F#m] | [A] |
I…
| [D] | [G] | [A] | [A] |

{section: Solo}
| [C] | [Cmaj7] | [C7] | [F] |
| [D7] | [G] | [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
| [F] | [Eb] [G] |

{section: Verse 3}
Something in the…
| [C] | [Cmaj7] |
Attracts…
| [C7] | [F] |
| [D7] | [G] |
Something…
| [C] | [Cmaj7] |
| [C7] | [F] | [D7] | [G] |
I…
| [Am] | [Am/G#] | [Am/G] | [D/F#] |
You…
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
She…
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Bridge}
She asked me…
| [Dm] | [Dm] | [G] | [G] |
So…
| [Dm] | [Dm] | [Em] | [Em] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
I sat on…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
We…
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
I…
| [Dm] | [Dm] | [Em] | [Em] |
| [A] | [A] | [A] | [A] |

{section: Verse 3}
And when I…
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
So…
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
All…
| [D] | [Dm] | [A] | [A] |
Some…
| [A] | [E] | [F#m] | [A7] |
Some…
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
All these places…
| [F#m] | [D] |
With…
| [G] | [A] |
Some…
| [F#m] | [B] |
In…
| [Dm] | [A] |

{section: Interlude}
| [A] | [E] | [A] | [E] |

{section: Verse 2}
But of all…
| [A] | [E] | [F#m] | [A7] |
There…
| [D] | [Dm] | [A] | [A] |
And…
| [A] | [E] | [F#m] | [A7] |
When…
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
Though I know…
| [F#m] | [D] |
For…
| [G] | [A] |
I…
| [F#m] | [B] |
In…
| [Dm] | [A] |

{section: Solo}
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |
| [A] | [E] | [F#m] | [A7] |
| [D] | [Dm] | [A] | [A] |

{section: Chorus}
Though I know…
| [F#m] | [D] |
For…
| [G] | [A] |
I…
| [F#m] | [B] |
In…
| [Dm] | [A] |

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
Warm…
| [F] | [C] | [Dm] | [E7] |
Up…
| [Am] | [E7] | [G] | [D] |
My…
| [F] | [C] | [Dm] | [E7] |

{section: Verse 2}
There she stood…
| [Am] | [E7] | [G] | [D] |
And…
| [F] | [C] | [Dm] | [E7] |
Then…
| [Am] | [E7] | [G] | [D] |
There…
| [F] | [C] | [Dm] | [E7] |

{section: Chorus}
Welcome to the…
| [F] | [C] |
Such…
| [E7] | [Am] |
Plenty…
| [F] | [C] |
Any…
| [Dm] | [E7] |

{section: Verse 3}
Her mind is…
| [Am] | [E7] | [G] | [D] |
She…
| [F] | [C] | [Dm] | [E7] |
How…
| [Am] | [E7] | [G] | [D] |
Some…
| [F] | [C] | [Dm] | [E7] |

{section: Verse 4}
So I called…
| [Am] | [E7] | [G] | [D] |
He…
| [F] | [C] | [Dm] | [E7] |
And…
| [Am] | [E7] | [G] | [D] |
Wake…
| [F] | [C] | [Dm] | [E7] |

{section: Chorus}
Welcome to the…
| [F] | [C] |
Such…
| [E7] | [Am] |
They…
| [F] | [C] |
What…
| [Dm] | [E7] |

{section: Verse 5}
Mirrors on the…
| [Am] | [E7] | [G] | [D] |
And…
| [F] | [C] | [Dm] | [E7] |
And…
| [Am] | [E7] | [G] | [D] |
They…
| [F] | [C] | [Dm] | [E7] |

{section: Verse 6}
Last thing I…
| [Am] | [E7] | [G] | [D] |
I…
| [F] | [C] | [Dm] | [E7] |
Relax…
| [Am] | [E7] | [G] | [D] |
You…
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
| [C] | [C] |
There's…
| [C] | [C] |
I…
| [G] | [G] |
It's…
| [C] | [C] |
When…
| [C] | [C] |
It'll…
| [C] | [C] |
I…
| [G] | [G] |
Shinin'…
| [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
I…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
Comin'…
| [F] | [G] | [C] | [C] |

{section: Verse 2}
Yesterday and days…
| [C] | [C] |
Sun…
| [C] | [C] |
I…
| [G] | [G] |
Been…
| [C] | [C] |
'Til…
| [C] | [C] |
Through…
| [C] | [C] |
I…
| [G] | [G] |
It…
| [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
I…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
Comin'…
| [F] | [G] | [C] | [C] |

{section: Chorus}
I wanna know…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
I…
| [F] | [G] | [C] [C/B] | [Am] [Am/G] |
Comin'…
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
I…
| [D] | [A] [G] | [D] | [D] |
I…
| [D] | [A] [G] | [D] | [D] |
I…
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] |
Well…
| [D] | [D] |
There's…
| [A] | [G] | [D] | [D] |

{section: Verse 2}
I hear hurricanes…
| [D] | [A] [G] | [D] | [D] |
I…
| [D] | [A] [G] | [D] | [D] |
I…
| [D] | [A] [G] | [D] | [D] |
I…
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] |
Well…
| [D] | [D] |
There's…
| [A] | [G] | [D] | [D] |

{section: Solo}
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |
| [D] | [A] [G] | [D] | [D] |

{section: Verse 3}
Hope you got…
| [D] | [A] [G] | [D] | [D] |
Hope…
| [D] | [A] [G] | [D] | [D] |
Looks…
| [D] | [A] [G] | [D] | [D] |
One…
| [D] | [A] [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] |
Well…
| [D] | [D] |
There's…
| [A] | [G] | [D] | [D] |

{section: Chorus}
Don't go around…
| [G] | [G] |
Well…
| [D] | [D] |
There's…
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
| [D] | [D] |
Workin'…
| [D] | [D] |
And…
| [D] | [D] |
Worryin'…
| [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] |
Proud…
| [Bm] | [Bm] |
Rollin'…
| [D] | [D] | [D] | [D] |

{section: Verse 2}
Cleaned a lot…
| [D] | [D] |
Pumped…
| [D] | [D] |
But…
| [D] | [D] |
'Til…
| [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] |
Proud…
| [Bm] | [Bm] |
Rollin'…
| [D] | [D] | [D] | [D] |

{section: Solo}
| [D] | [D] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [A] | [A] | [Bm] | [Bm] |
| [D] | [D] | [D] | [D] |

{section: Verse 3}
If you come…
| [D] | [D] |
Bet…
| [D] | [D] |
You…
| [D] | [D] |
People…
| [D] | [D] |

{section: Chorus}
Big wheel keep…
| [A] | [A] |
Proud…
| [Bm] | [Bm] |
Rollin'…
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
| [G] [C] | [G] |
Before…
| [G] [C] | [G] |
Yes…
| [G] [C] | [G] |
Before…
| [G] [C] | [D] |
Yes…
| [G] [C] | [G] |
Before…
| [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] |
The…
| [C] [D] | [G] |

{section: Interlude}
| [G] [C] | [G] | [G] [C] | [D] |

{section: Verse 2}
Yes and how…
| [G] [C] | [G] |
Before…
| [G] [C] | [G] |
Yes…
| [G] [C] | [G] |
Before…
| [G] [C] | [D] |
Yes…
| [G] [C] | [G] |
And…
| [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] |
The…
| [C] [D] | [G] |

{section: Interlude}
| [G] [C] | [G] | [G] [C] | [D] |

{section: Verse 3}
Yes and how…
| [G] [C] | [G] |
Before…
| [G] [C] | [G] |
Yes…
| [G] [C] | [G] |
Before…
| [G] [C] | [D] |
Yes…
| [G] [C] | [G] |
That…
| [C] | [D] |

{section: Chorus}
The answer my…
| [C] [D] | [G] [Em] |
The…
| [C] [D] | [G] |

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
| [G] | [D] |
And…
| [F] | [C] |
I…
| [Cm] | [G] |
To…
| [A7] [D7] | [G] |

{section: Verse 2}
When the evening…
| [G] | [D] |
And…
| [F] | [C] |
I…
| [Cm] | [G] |
To…
| [A7] [D7] | [G] |

{section: Bridge}
I know you…
| [C] | [G] |
But…
| [B7] | [Em] |
I've…
| [C] | [G] |
No…
| [A7] | [D7] |

{section: Verse 3}
I'd go hungry…
| [G] | [D] |
I'd…
| [F] | [C] |
No…
| [Cm] | [G] |
To…
| [A7] [D7] | [G] |

{section: Interlude}
| [G] | [D] | [F] | [C] |
| [Cm] | [G] | [A7] [D7] | [G] |

{section: Bridge}
The storms are…
| [C] | [G] |
And…
| [B7] | [Em] |
The…
| [C] | [G] |
You…
| [A7] | [D7] |

{section: Verse 4}
I could make…
| [G] | [D] |
Nothing…
| [F] | [C] |
Go…
| [Cm] | [G] |
To…
| [A7] [D7] | [G] |`,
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
| [Am] | [G] |
I've…
| [G] | [Am] |
Because…
| [C] | [F] [C] |
Left…
| [C] | [F] [C] |
And…
| [F] | [F] | [C] |
Still…
| [C] [Am] |
Within…
| [C] | [G] | [Am] | [Am] |

{section: Verse 2}
In restless dreams…
| [Am] | [G] |
Narrow…
| [G] | [Am] |
'Neath…
| [C] | [F] [C] |
I…
| [C] | [F] [C] |
When…
| [F] | [F] | [C] |
That…
| [C] [Am] |
And…
| [C] | [G] | [Am] | [Am] |

{section: Verse 3}
And in the…
| [Am] | [G] |
Ten…
| [G] | [Am] |
People…
| [C] | [F] [C] |
People…
| [C] | [F] [C] |
People…
| [F] | [F] | [C] |
And…
| [C] [Am] |
Disturb…
| [C] | [G] | [Am] | [Am] |

{section: Verse 4}
Fools said I…
| [Am] | [G] |
Silence…
| [G] | [Am] |
Hear…
| [C] | [F] [C] |
Take…
| [C] | [F] [C] |
But…
| [F] | [F] | [C] |
And…
| [C] [Am] |
In…
| [C] | [G] | [Am] | [Am] |

{section: Verse 5}
And the people…
| [Am] | [G] |
To…
| [G] | [Am] |
And…
| [C] | [F] [C] |
In…
| [C] | [F] [C] |
And…
| [F] | [F] | [C] |
And…
| [C] [Am] |
And…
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
We'd…
| [A] | [A] | [A] | [A7] |
Look…
| [D] | [G] | [C] | [Am] |
Stroll…
| [E] | [E] | [D] | [D] |

{section: Chorus}
And here's to…
| [G] | [Em] | [G] | [Em] |
Jesus…
| [C] | [C] | [D] | [D] |
God…
| [G] | [Em] | [G] | [Em] |
Heaven…
| [C] | [C] | [Am] | [E] |

{section: Verse 2}
Hide it in…
| [E] | [E] | [E] | [E7] |
Put…
| [A] | [A] | [A] | [A7] |
It's…
| [D] | [G] | [C] | [Am] |
Most…
| [E] | [E] | [D] | [D] |

{section: Chorus 2}
And here's to…
| [G] | [Em] | [G] | [Em] |
Jesus…
| [C] | [C] | [D] | [D] |
God…
| [G] | [Em] | [G] | [Em] |
Heaven…
| [C] | [C] | [Am] | [E] |

{section: Verse 3}
Sitting on a…
| [E] | [E] | [E] | [E7] |
Going…
| [A] | [A] | [A] | [A7] |
Laugh…
| [D] | [G] | [C] | [Am] |
Every…
| [E] | [E] | [D] | [D] |

{section: Chorus 3}
Where have you…
| [G] | [Em] | [G] | [Em] |
A…
| [C] | [C] | [D] | [D] |
What's…
| [G] | [Em] | [G] | [Em] |
Joltin'…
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
Suzanne…
| [A] | [Em] | [D] | [E] |
I…
| [A] | [Em] | [D] | [A] |
I…
| [A] | [Em] | [D] | [E] |

{section: Chorus}
I've seen fire…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
But…
| [F#m] | [F#m] | [E] | [E] |

{section: Verse 2}
Won't you look…
| [A] | [Em] | [D] | [A] |
You've…
| [A] | [Em] | [D] | [E] |
You've…
| [A] | [Em] | [D] | [A] |
My…
| [A] | [Em] | [D] | [E] |

{section: Chorus 2}
I've seen fire…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
But…
| [F#m] | [F#m] | [E] | [E] |

{section: Verse 3}
Been walking my…
| [A] | [Em] | [D] | [A] |
Lord…
| [A] | [Em] | [D] | [E] |
Well…
| [A] | [Em] | [D] | [A] |
Sweet…
| [A] | [Em] | [D] | [E] |

{section: Chorus 3}
I've seen fire…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
I've…
| [D] | [D] | [A] | [A] |
But…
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
With…
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus}
Don't it always…
| [D] | [D] | [A] | [A] |
That…
| [D] | [D] | [A] | [A] |
They…
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
They took all…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
And…
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 2}
Don't it always…
| [D] | [D] | [A] | [A] |
That…
| [D] | [D] | [A] | [A] |
They…
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 3}
Hey farmer, farmer…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
Give…
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 3}
Don't it always…
| [D] | [D] | [A] | [A] |
That…
| [D] | [D] | [A] | [A] |
They…
| [D] | [D] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 4}
Late last night…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
And…
| [A] | [A] | [D] | [D] |
| [E] | [E] | [A] | [A] |

{section: Chorus 4}
Don't it always…
| [D] | [D] | [A] | [A] |
That…
| [D] | [D] | [A] | [A] |
They…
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
And…
| [E] | [E] | [E] | [E7] |
I'm…
| [A] | [A] | [E] | [E] |
But…
| [B7] | [B7] | [E] | [E] |

{section: Verse 2}
When I was…
| [E] | [E] | [E] | [E] |
Always…
| [E] | [E] | [E] | [E7] |
But…
| [A] | [A] | [E] | [E] |
When…
| [B7] | [B7] | [E] | [E] |

{section: Solo}
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E7] |
| [A] | [A] | [E] | [E] |
| [B7] | [B7] | [E] | [E] |

{section: Verse 3}
I bet there's…
| [E] | [E] | [E] | [E] |
They're…
| [E] | [E] | [E] | [E7] |
Well…
| [A] | [A] | [E] | [E] |
But…
| [B7] | [B7] | [E] | [E] |

{section: Verse 4}
Well if they…
| [E] | [E] | [E] | [E] |
I…
| [E] | [E] | [E] | [E7] |
Far…
| [A] | [A] | [E] | [E] |
And…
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
And…
| [G] | [D] | [G] | [G] |
Bound…
| [G] | [C] | [G] | [G] |
I…
| [G] | [D] | [G] | [G] |

{section: Chorus}
I fell into…
| [D] | [C] | [G] | [G] |
I…
| [D] | [C] | [G] | [G] |
And…
| [G] | [G] | [D] | [G] |
The…
| [D] | [G] | [G] | [G] |

{section: Instrumental}
| [G] | [D] | [G] | [G] |

{section: Verse 2}
The taste of…
| [G] | [C] | [G] | [G] |
When…
| [G] | [D] | [G] | [G] |
I…
| [G] | [C] | [G] | [G] |
Oh…
| [G] | [D] | [G] | [G] |

{section: Chorus 2}
I fell into…
| [D] | [C] | [G] | [G] |
I…
| [D] | [C] | [G] | [G] |
And…
| [G] | [G] | [D] | [G] |
The…
| [D] | [G] | [G] | [G] |

{section: Chorus 3}
I fell into…
| [D] | [C] | [G] | [G] |
I…
| [D] | [C] | [G] | [G] |
And…
| [G] | [G] | [D] | [G] |
The…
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
I…
| [B7] | [B7] | [E] | [E] |
I…
| [A] | [A] | [E] | [E] |
Because…
| [B7] | [B7] | [E] | [E] |

{section: Verse 2}
I find it…
| [E7] | [E7] | [A] | [A] |
I…
| [E7] | [E7] | [A] | [A] |
Yes…
| [D] | [D] | [A] | [A] |
Because…
| [E7] | [E7] | [A] | [A] |

{section: Verse 3}
As sure as…
| [A7] | [A7] | [D] | [D] |
I…
| [A7] | [A7] | [D] | [D] |
And…
| [G] | [G] | [D] | [D] |
Because…
| [A7] | [A7] | [D] | [D] |

{section: Verse 4}
You've got a…
| [E7] | [E7] | [A] | [A] |
You…
| [E7] | [E7] | [A] | [A] |
For…
| [D] | [D] | [A] | [A] |
Because…
| [E7] | [E7] | [A] | [A] |

{section: Verse 5}
I keep a…
| [B7] | [B7] | [E] | [E] |
I…
| [B7] | [B7] | [E] | [E] |
I…
| [A] | [A] | [E] | [E] |
Because…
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
| [Am] | [C] |
To…
| [D] | [Am] |
I…
| [Am] | [C] |
The…
| [D] | [Am] |
The…
| [Am] | [C] |
The…
| [D] | [Am] |
Try…
| [Am] | [C] |
But…
| [D] | [G] |

{section: Chorus}
What have I…
| [G] | [Am] |
My…
| [F] | [C] |
Everyone…
| [G] | [Am] | [F] | [C] |
And…
| [G] | [Am] |
My…
| [F] | [C] |
I…
| [G] | [Am] |
I…
| [F] | [C] |
| [G] | [G] |

{section: Verse 2}
I wear this…
| [Am] | [C] |
Upon…
| [D] | [Am] |
Full…
| [Am] | [C] |
I…
| [D] | [Am] |
Beneath…
| [Am] | [C] |
The…
| [D] | [Am] |
You…
| [Am] | [C] |
I…
| [D] | [G] |

{section: Chorus 2}
What have I…
| [G] | [Am] |
My…
| [F] | [C] |
Everyone…
| [G] | [Am] | [F] | [C] |
And…
| [G] | [Am] |
My…
| [F] | [C] |
I…
| [G] | [Am] |
I…
| [F] | [C] |
| [G] | [G] |

{section: Chorus 3}
If I could…
| [G] | [Am] | [F] | [C] |
A…
| [G] | [Am] | [F] | [C] |
I…
| [G] | [Am] | [F] | [C] |
I…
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
| [G] | [C] |
I'm…
| [G] | [C] |
I…
| [G] | [C] | [D] | [D] |
But…
| [G] | [C] |
The…
| [G] | [C] |
Already…
| [G] | [C] | [D] | [D] |

{section: Chorus}
So kiss me…
| [G] | [C] |
Tell…
| [G] | [C] |
Hold…
| [G] | [C] | [D] | [D] |
'Cause…
| [G] | [C] |
Don't…
| [G] | [C] |
Oh…
| [G] | [C] | [D] | [D] |

{section: Verse 2}
There's so many…
| [G] | [C] |
So…
| [G] | [C] |
I…
| [G] | [C] | [D] | [D] |
Every…
| [G] | [C] |
Every…
| [G] | [C] |
When…
| [G] | [C] | [D] | [D] |

{section: Chorus 2}
So kiss me…
| [G] | [C] |
Tell…
| [G] | [C] |
Hold…
| [G] | [C] | [D] | [D] |
'Cause…
| [G] | [C] |
Don't…
| [G] | [C] |
Oh…
| [G] | [C] | [D] | [D] |

{section: Verse 3}
Now the time…
| [G] | [C] |
One…
| [G] | [C] |
Then…
| [G] | [C] | [D] | [D] |
Dream…
| [G] | [C] |
When…
| [G] | [C] |
About…
| [G] | [C] | [D] | [D] |

{section: Chorus 3}
So kiss me…
| [G] | [C] |
Tell…
| [G] | [C] |
Hold…
| [G] | [C] | [D] | [D] |
'Cause…
| [G] | [C] |
Don't…
| [G] | [C] |
Oh…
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
I'm…
| [G] | [Em] | [Am] | [Am] |
Jolene…
| [Am] | [C] | [G] | [Am] |
Please…
| [G] | [Em] | [Am] | [Am] |

{section: Verse 1}
Your beauty is…
| [Am] | [C] |
With…
| [G] | [Am] |
With…
| [G] | [Em] | [Am] | [Am] |
Your…
| [Am] | [C] |
Your…
| [G] | [Am] |
And…
| [G] | [Em] | [Am] | [Am] |

{section: Verse 2}
He talks about…
| [Am] | [C] |
There's…
| [G] | [Am] |
From…
| [G] | [Em] | [Am] | [Am] |
And…
| [Am] | [C] |
How…
| [G] | [Am] |
But…
| [G] | [Em] | [Am] | [Am] |

{section: Chorus 2}
Jolene, Jolene, Jolene…
| [Am] | [C] | [G] | [Am] |
I'm…
| [G] | [Em] | [Am] | [Am] |
Jolene…
| [Am] | [C] | [G] | [Am] |
Please…
| [G] | [Em] | [Am] | [Am] |

{section: Verse 3}
You could have…
| [Am] | [C] |
But…
| [G] | [Am] |
He's…
| [G] | [Em] | [Am] | [Am] |
I…
| [Am] | [C] |
My…
| [G] | [Am] |
And…
| [G] | [Em] | [Am] | [Am] |

{section: Chorus 3}
Jolene, Jolene, Jolene…
| [Am] | [C] | [G] | [Am] |
I'm…
| [G] | [Em] | [Am] | [Am] |
Jolene…
| [Am] | [C] | [G] | [Am] |
Please…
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
| [E] | [E] |
Blue…
| [B7] | [E] |
When…
| [E] | [E] |
I…
| [B7] | [E] |

{section: Bridge}
Love is like…
| [A] | [E] |
Only…
| [B7] | [E] |
Through…
| [A] | [E] |
Blue…
| [B7] | [E] |

{section: Solo}
| [E] | [E] | [B7] | [E] |
| [E] | [E] | [B7] | [E] |

{section: Verse 2}
Someday when we…
| [E] | [E] |
We'll…
| [B7] | [E] |
In…
| [E] | [E] |
Blue…
| [B7] | [E] |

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
  {
    title: "Rolling in the Deep",
    artist: "Adele",
    key: "Am",
    capo: 3,
    bpm: 105,
    body: `{time: 4/4}
{section: Verse 1}
There's a fire…
| [Am] | [Am] | [Em] | [Em] |
| [G] | [G] | [Em] | [G] |
| [Am] | [Am] | [Em] | [Em] |
| [G] | [G] | [Em] | [G] |

{section: Pre-chorus}
The scars of…
| [F] | [G] | [Em] | [F] |
| [F] | [G] | [Em] | [G] |

{section: Chorus}
We could have…
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |

{section: Verse 2}
Baby I have…
| [Am] | [Am] | [Em] | [Em] |
| [G] | [G] | [Em] | [G] |
| [Am] | [Am] | [Em] | [Em] |
| [G] | [G] | [Em] | [G] |

{section: Pre-chorus 2}
The scars of…
| [F] | [G] | [Em] | [F] |
| [F] | [G] | [Em] | [G] |

{section: Chorus 2}
We could have…
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |

{section: Bridge}
Throw your soul…
| [Am] | [Am] | [G] | [G] |
| [F] | [F] | [G] | [G] |

{section: Chorus 3}
We could have…
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |

{section: Outro}
| [Am] |`,
  },
  {
    title: "Hello",
    artist: "Adele",
    key: "Em",
    capo: 1,
    bpm: 79,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [G] | [D] | [C] |

{section: Verse 1}
Hello it's me…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Verse 2}
Hello can you…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Pre-chorus}
There's such a…
| [Em] | [D] | [C] | [C] |
| [Em] | [D] | [C] | [C] |

{section: Chorus}
Hello from the…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Verse 3}
Hello how are…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Pre-chorus 2}
There's such a…
| [Em] | [D] | [C] | [C] |
| [Em] | [D] | [C] | [C] |

{section: Chorus 2}
Hello from the…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Bridge}
Ooh anymore…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Chorus 3}
Hello from the…
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |
| [Em] | [G] | [D] | [C] |

{section: Outro}
| [Em] |`,
  },
  {
    title: "Just the Way You Are",
    artist: "Bruno Mars",
    key: "D",
    capo: 3,
    bpm: 109,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [Bm] | [Bm] |

{section: Verse 1}
Oh her eyes…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Pre-chorus}
Yeah I know…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Chorus}
When I see…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Verse 2}
Her lips her…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Pre-chorus 2}
I know I…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Chorus 2}
When I see…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Bridge}
The way you…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Chorus 3}
When I see…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |

{section: Outro}
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [D] | [D] |`,
  },
  {
    title: "Count on Me",
    artist: "Bruno Mars",
    key: "C",
    capo: 0,
    bpm: 89,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Em] | [Am] [G] | [F] |

{section: Verse 1}
If you ever…
| [C] | [Em] |
I'll…
| [Am] [G] | [F] |
If…
| [C] | [Em] |
I'll…
| [Am] [G] | [F] |

{section: Pre-chorus}
Find out what…
| [Dm] | [Em] |
When…
| [F] | [G] |

{section: Chorus}
You can count…
| [F] | [G] |
I'll…
| [C] | [Am] |
And…
| [F] | [G] |
And…
| [C] | [Am] |
'Cause…
| [F] | [G] | [C] | [C] |

{section: Verse 2}
If you're tossin'…
| [C] | [Em] |
I'll…
| [Am] [G] | [F] |
And…
| [C] | [Em] |
Every…
| [Am] [G] | [F] |

{section: Pre-chorus 2}
Find out what…
| [Dm] | [Em] |
When…
| [F] | [G] |

{section: Chorus 2}
You can count…
| [F] | [G] |
I'll…
| [C] | [Am] |
And…
| [F] | [G] |
And…
| [C] | [Am] |
'Cause…
| [F] | [G] | [C] | [C] |

{section: Bridge}
You'll always have…
| [Dm] | [Em] | [F] | [G] |
I'll…
| [Dm] | [Em] | [F] | [G] |

{section: Chorus 3}
You can count…
| [F] | [G] |
I'll…
| [C] | [Am] |
And…
| [F] | [G] |
And…
| [C] | [Am] |
'Cause…
| [F] | [G] | [C] | [C] |

{section: Outro}
| [C] | [Em] | [Am] [G] | [F] |
| [C] |`,
  },
  {
    title: "The Scientist",
    artist: "Coldplay",
    key: "Dm",
    capo: 0,
    bpm: 74,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Bb] | [F] | [F] |
| [Dm] | [Bb] | [F] | [F] |

{section: Verse 1}
Come up to…
| [Dm] | [Bb] |
You…
| [F] | [F] |
I…
| [Dm] | [Bb] |
Tell…
| [F] | [F] |
Tell…
| [Dm] | [Bb] |
Oh…
| [F] | [F] |
Running…
| [Dm] | [Bb] |
Heads…
| [F] | [F] |

{section: Chorus}
Nobody said it…
| [Bb] | [F] |
It's…
| [Bb] | [F] |
Nobody…
| [Bb] | [F] |
No…
| [C] | [C] |
Oh…
| [Dm] | [Bb] | [F] | [F] |

{section: Verse 2}
I was just…
| [Dm] | [Bb] |
Pulling…
| [F] | [F] |
Questions…
| [Dm] | [Bb] |
Do…
| [F] | [F] |
Tell…
| [Dm] | [Bb] |
Oh…
| [F] | [F] |
Running…
| [Dm] | [Bb] |
Coming…
| [F] | [F] |

{section: Chorus 2}
Nobody said it…
| [Bb] | [F] |
It's…
| [Bb] | [F] |
Nobody…
| [Bb] | [F] |
No…
| [C] | [C] |
I'm…
| [Dm] | [Bb] | [F] | [F] |

{section: Interlude}
| [Dm] | [Bb] | [F] | [F] |
| [Dm] | [Bb] | [F] | [F] |

{section: Coda}
Running in circles…
| [Dm] | [Bb] | [F] | [F] |
| [Dm] | [Bb] | [F] | [F] |
| [Dm] | [Bb] | [F] | [F] |
| [Dm] | [Bb] | [F] | [F] |
| [F] |`,
  },
  {
    title: "Fix You",
    artist: "Coldplay",
    key: "C",
    capo: 3,
    bpm: 69,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Em] | [Am] | [G] |

{section: Verse 1}
When you try…
| [C] | [Em] | [Am] | [G] |
When…
| [C] | [Em] | [Am] | [G] |
When…
| [C] | [Em] | [Am] | [G] |
Stuck…
| [F] | [F] |

{section: Chorus}
Lights will guide…
| [F] | [C] | [G] | [G] |
And…
| [F] | [C] | [G] | [G] |
And…
| [F] | [G] | [C] | [C] |

{section: Verse 2}
And the tears…
| [C] | [Em] | [Am] | [G] |
When…
| [C] | [Em] | [Am] | [G] |
When…
| [C] | [Em] | [Am] | [G] |
Could…
| [F] | [F] |

{section: Chorus 2}
Lights will guide…
| [F] | [C] | [G] | [G] |
And…
| [F] | [C] | [G] | [G] |
And…
| [F] | [G] | [C] | [C] |

{section: Interlude}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Bridge}
Tears stream down…
| [C] | [G] |
When…
| [Am] | [F] |
Tears…
| [C] | [G] |
And…
| [Am] | [F] |

{section: Chorus 3}
Lights will guide…
| [F] | [C] | [G] | [G] |
And…
| [F] | [C] | [G] | [G] |
And…
| [F] | [G] | [C] | [C] |

{section: Outro}
| [C] |`,
  },
  {
    title: "Viva la Vida",
    artist: "Coldplay",
    key: "G",
    capo: 1,
    bpm: 138,
    body: `{time: 4/4}
{section: Intro}
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Verse 1}
I used to…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Pre-chorus}
One minute I…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Chorus}
I hear Jerusalem…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [B7] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Interlude}
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Verse 2}
It was the…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Pre-chorus 2}
Shattered windows and…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Chorus 2}
I hear Jerusalem…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [B7] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Interlude 2}
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Chorus 3}
I hear Jerusalem…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [B7] | [Em] |
| [C] | [D] | [G] | [Em] |

{section: Outro}
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "I Won't Give Up",
    artist: "Jason Mraz",
    key: "C",
    capo: 4,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [F] |

{section: Verse 1}
When I look…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus}
I won't give…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Verse 2}
And when you're…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 2}
I won't give…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Bridge}
I don't wanna…
| [Am] | [G] | [F] | [C] |
| [Am] | [G] | [F] | [G] |

{section: Chorus 3}
I won't give…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Outro}
| [C] | [G] | [Am] | [F] |
| [C] |`,
  },
  {
    title: "Slow Dancing in a Burning Room",
    artist: "John Mayer",
    key: "Am",
    capo: 4,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 1}
It's not a…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 2}
We're going down…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
Don't you think…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 3}
We're going down…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Solo}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus 2}
Don't you think…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Outro}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] |`,
  },
  {
    title: "Someone You Loved",
    artist: "Lewis Capaldi",
    key: "C",
    capo: 1,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [F] |

{section: Verse 1}
I'm going under…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus}
Now the day…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Verse 2}
I'm going under…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 2}
Now the day…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Bridge}
And I tend…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 3}
Now the day…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Outro}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] |`,
  },
  {
    title: "Diamonds",
    artist: "Rihanna",
    key: "Bm",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Verse 1}
Find light in…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Pre-chorus}
You're a shooting…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus}
Shine bright like…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Verse 2}
Palms rise to…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Pre-chorus 2}
You're a shooting…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus 2}
Shine bright like…
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Outro}
| [Bm] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [Bm] |`,
  },
  {
    title: "Halo",
    artist: "Beyoncé",
    key: "A",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [A] | [Bm] | [F#m] | [D] |

{section: Verse 1}
Remember those walls…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Pre-chorus}
It's like I've…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Chorus}
Everywhere I'm looking…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Verse 2}
Hit me like…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Pre-chorus 2}
It's like I've…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Chorus 2}
Everywhere I'm looking…
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |

{section: Outro}
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] | [Bm] | [F#m] | [D] |
| [A] |`,
  },
  {
    title: "Don't Look Back in Anger",
    artist: "Oasis",
    key: "C",
    capo: 0,
    bpm: 82,
    body: `{time: 4/4}
{section: Intro}
| [C] | [F] | [C] | [F] |

{section: Verse 1}
Slip inside the…
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Pre-chorus}
So I start…
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [G] | [E] | [Am] | [G] |

{section: Chorus}
So Sally can…
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Verse 2}
Take me to…
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Pre-chorus 2}
So I start…
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [G] | [E] | [Am] | [G] |

{section: Chorus 2}
So Sally can…
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Solo}
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Pre-chorus 3}
So I start…
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |
| [G] | [E] | [Am] | [G] |

{section: Chorus 3}
So Sally can…
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |
| [C] | [G] | [Am] | [E] |
| [F] | [G] | [C] | [Am] [G] |

{section: Outro}
| [F] | [Fm] | [C] | [C] |
| [F] | [Fm] | [C] | [C] |`,
  },
  {
    title: "Creep",
    artist: "Radiohead",
    key: "G",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [G] | [B] | [C] | [Cm] |

{section: Verse 1}
When you were…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Chorus}
But I'm a…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Verse 2}
I don't care…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Chorus 2}
But I'm a…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Bridge}
She's running out…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Verse 3}
Whatever makes you…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Chorus 3}
But I'm a…
| [G] | [B] | [C] | [Cm] |
| [G] | [B] | [C] | [Cm] |

{section: Outro}
| [G] | [B] | [C] | [Cm] |
| [G] |`,
  },
  {
    title: "Mr. Brightside",
    artist: "The Killers",
    key: "D",
    capo: 0,
    bpm: 148,
    body: `{time: 4/4}
{section: Intro}
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |

{section: Verse 1}
Coming out of…
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |

{section: Chorus}
Jealousy turning saints…
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |

{section: Interlude}
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |

{section: Verse 2}
Coming out of…
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |
| [D] | [Dmaj7] | [G] | [G] |

{section: Chorus 2}
Jealousy turning saints…
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |

{section: Coda}
I never…
| [G] | [D] | [Bm] | [A] |
| [G] | [D] | [Bm] | [A] |
| [G] | [D] |`,
  },
  {
    title: "Skinny Love",
    artist: "Bon Iver",
    key: "Am",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [C] | [G] | [G] |

{section: Verse 1}
Come on skinny…
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Verse 2}
I tell my…
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Chorus}
And I told…
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |

{section: Verse 3}
Come on skinny…
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Verse 4}
Sullen load is…
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |
| [Am] | [C] | [G] | [G] |

{section: Chorus 2}
And I told…
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |

{section: Outro}
| [F] | [G] | [C] | [C] |
| [F] | [G] | [C] | [C] |
| [Am] | [C] | [G] | [G] |`,
  },
  {
    title: "Ho Hey",
    artist: "The Lumineers",
    key: "C",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
I've been trying…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [F] | [C] |

{section: Pre-chorus}
So show me…
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
I belong with…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [F] | [F] |

{section: Verse 2}
I've been sleeping…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [F] | [C] |

{section: Pre-chorus 2}
So show me…
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |

{section: Chorus 2}
I belong with…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [F] | [F] |

{section: Bridge}
Love we need…
| [F] | [F] | [C] | [C] |
| [F] | [F] | [C] | [C] |

{section: Chorus 3}
I belong with…
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [F] | [F] |
| [Am] | [G] | [C] | [C] |
| [Am] | [G] | [F] | [F] |

{section: Outro}
| [C] | [C] | [C] | [C] |`,
  },
  {
    title: "Last Kiss",
    artist: "Pearl Jam",
    key: "G",
    capo: 0,
    bpm: 62,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Em] | [C] | [D] |

{section: Refrain}
Oh where oh…
| [G] | [Em] |
The…
| [C] | [D] |
She's…
| [G] | [Em] |
So…
| [C] | [D] |

{section: Verse 1}
We were out…
| [G] | [Em] |
We…
| [C] | [D] |
There…
| [G] | [Em] |
A…
| [C] | [D] |

{section: Verse 2}
I couldn't stop…
| [G] | [Em] |
I'll…
| [C] | [D] |
The…
| [G] | [Em] |
The…
| [C] | [D] |

{section: Refrain 2}
Oh where oh…
| [G] | [Em] |
The…
| [C] | [D] |
She's…
| [G] | [Em] |
So…
| [C] | [D] |

{section: Verse 3}
When I woke…
| [G] | [Em] |
There…
| [C] | [D] |
Something…
| [G] | [Em] |
But…
| [C] | [D] |

{section: Verse 4}
Well I lifted…
| [G] | [Em] |
Hold…
| [C] | [D] |
I…
| [G] | [Em] |
I…
| [C] | [D] |

{section: Verse 5}
Well now she's…
| [G] | [Em] |
I…
| [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Refrain 3}
Oh where oh…
| [G] | [Em] |
The…
| [C] | [D] |
She's…
| [G] | [Em] |
So…
| [C] | [D] |

{section: Outro}
| [G] | [Em] | [C] | [D] |
| [G] |`,
  },
  {
    title: "Good Riddance (Time of Your Life)",
    artist: "Green Day",
    key: "G",
    capo: 0,
    bpm: 95,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Cadd9] | [D] |
| [G] | [G] | [Cadd9] | [D] |

{section: Verse 1}
Another turning point…
| [G] | [G] | [Cadd9] | [D] |
Time…
| [G] | [G] | [Cadd9] | [D] |
So…
| [Em] | [D] | [Cadd9] | [G] |
It's…
| [Em] | [D] | [Cadd9] | [G] |

{section: Chorus}
It's something unpredictable…
| [Em] | [G] |
But…
| [Em] | [G] |
I…
| [Em] | [D] | [G] | [G] |

{section: Interlude}
| [G] | [G] | [Cadd9] | [D] |
| [G] | [G] | [Cadd9] | [D] |

{section: Verse 2}
So take the…
| [G] | [G] | [Cadd9] | [D] |
Hang…
| [G] | [G] | [Cadd9] | [D] |
Tattoos…
| [Em] | [D] | [Cadd9] | [G] |
For…
| [Em] | [D] | [Cadd9] | [G] |

{section: Chorus 2}
It's something unpredictable…
| [Em] | [G] |
But…
| [Em] | [G] |
I…
| [Em] | [D] | [G] | [G] |

{section: Solo}
| [G] | [G] | [Cadd9] | [D] |
| [G] | [G] | [Cadd9] | [D] |
| [Em] | [D] | [Cadd9] | [G] |
| [Em] | [D] | [Cadd9] | [G] |

{section: Chorus 3}
It's something unpredictable…
| [Em] | [G] |
But…
| [Em] | [G] |
I…
| [Em] | [D] | [G] | [G] |
It's…
| [Em] | [G] |
But…
| [Em] | [G] |
I…
| [Em] | [D] | [G] | [G] |

{section: Outro}
| [G] | [G] | [Cadd9] | [D] |
| [G] | [G] | [Cadd9] | [D] |
| [G] |`,
  },
  {
    title: "Boulevard of Broken Dreams",
    artist: "Green Day",
    key: "Em",
    capo: 1,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Verse 1}
I walk a…
| [Em] | [G] |
The…
| [D] | [A] |
Don't…
| [Em] | [G] |
But…
| [D] | [A] |
I…
| [Em] | [G] |
On…
| [D] | [A] |
Where…
| [Em] | [G] |
And…
| [D] | [A] |

{section: Chorus}
My shadow's the…
| [C] | [G] | [D] | [Em] |
My…
| [C] | [G] | [D] | [Em] |
Sometimes…
| [C] | [G] | [D] | [Em] |
'Til…
| [C] | [G] | [D] | [Em] |

{section: Interlude}
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Verse 2}
I'm walking down…
| [Em] | [G] |
That…
| [D] | [A] |
On…
| [Em] | [G] |
And…
| [D] | [A] |
Read…
| [Em] | [G] |
What's…
| [D] | [A] |
Check…
| [Em] | [G] |
To…
| [D] | [A] |

{section: Chorus 2}
My shadow's the…
| [C] | [G] | [D] | [Em] |
My…
| [C] | [G] | [D] | [Em] |
Sometimes…
| [C] | [G] | [D] | [Em] |
'Til…
| [C] | [G] | [D] | [Em] |

{section: Solo}
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |

{section: Verse 3}
I walk this…
| [Em] | [G] |
On…
| [D] | [A] |
Where…
| [Em] | [G] |
And…
| [D] | [A] |

{section: Chorus 3}
My shadow's the…
| [C] | [G] | [D] | [Em] |
My…
| [C] | [G] | [D] | [Em] |
Sometimes…
| [C] | [G] | [D] | [Em] |
'Til…
| [C] | [G] | [D] | [Em] |

{section: Outro}
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |
| [Em] |`,
  },
  {
    title: "Wake Me Up When September Ends",
    artist: "Green Day",
    key: "G",
    capo: 0,
    bpm: 105,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Verse 1}
Summer has come…
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Verse 2}
Seven years has…
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Chorus}
Here comes the…
| [Em] | [Bm] | [C] | [G] |
| [Em] | [Bm] | [C] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Verse 3}
Summer has come…
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Chorus 2}
Here comes the…
| [Em] | [Bm] | [C] | [G] |
| [Em] | [Bm] | [C] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Solo}
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Verse 4}
Summer has come…
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |

{section: Outro}
| [G] | [Bm] | [Em] | [D] |
| [C] | [Cm] | [G] | [G] |`,
  },
  {
    title: "Basket Case",
    artist: "Green Day",
    key: "E",
    capo: 0,
    bpm: 175,
    body: `{time: 4/4}
{section: Intro}
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |

{section: Verse 1}
Do you have…
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |

{section: Chorus}
Sometimes I give…
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [C#m] |
| [A] | [A] | [B] | [B] |

{section: Verse 2}
I went to…
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |

{section: Chorus 2}
Sometimes I give…
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [C#m] |
| [A] | [A] | [B] | [B] |

{section: Solo}
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |

{section: Verse 3}
Grasping to control…
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |
| [E] | [B] | [C#m] | [G#m] |
| [A] | [E] | [B] | [B] |

{section: Chorus 3}
Sometimes I give…
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [C#m] |
| [A] | [A] | [B] | [B] |
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [E] |
| [A] | [B] | [E] | [C#m] |
| [A] | [A] | [B] | [B] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Californication",
    artist: "Red Hot Chili Peppers",
    key: "Am",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [Am] | [F] |

{section: Verse 1}
Psychic spies from…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Verse 2}
It's the edge…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Chorus}
Dream of californication…
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |

{section: Verse 3}
Marry me girl…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Verse 4}
Pay your surgeon…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Chorus 2}
Dream of californication…
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |

{section: Solo}
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Verse 5}
Space may be…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Verse 6}
Born and raised…
| [Am] | [F] | [Am] | [F] |
| [Am] | [F] | [Am] | [F] |

{section: Chorus 3}
Dream of californication…
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |

{section: Bridge}
Destruction leads to…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Chorus 4}
Dream of californication…
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |
| [C] | [G] | [Dm] | [Am] |

{section: Outro}
| [Am] | [F] | [Am] | [F] |
| [Am] |`,
  },
  {
    title: "Ain't No Sunshine",
    artist: "Bill Withers",
    key: "Am",
    capo: 0,
    bpm: 78,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] |

{section: Verse 1}
Ain't no sunshine…
| [Am] | [Em] [G] | [Am] | [Am] |
| [Am] | [Em] [G] | [Am] | [Am] |
| [Em] | [Dm] | [Em] | [Dm] |
| [Am] | [Em] [G] | [Am] | [Am] |

{section: Verse 2}
Wonder this time…
| [Am] | [Em] [G] | [Am] | [Am] |
| [Am] | [Em] [G] | [Am] | [Am] |
| [Em] | [Dm] | [Em] | [Dm] |
| [Am] | [Em] [G] | [Am] | [Am] |

{section: Bridge}
And I know…
| [Am] | [Am] | [Am] | [Am] |
| [Am] | [Am] | [Am] | [Am] |

{section: Verse 3}
Ain't no sunshine…
| [Am] | [Em] [G] | [Am] | [Am] |
| [Am] | [Em] [G] | [Am] | [Am] |
| [Em] | [Dm] | [Em] | [Dm] |
| [Am] | [Em] [G] | [Am] | [Am] |

{section: Verse 4}
Ain't no sunshine…
| [Am] | [Em] [G] | [Am] | [Am] |
| [Am] | [Em] [G] | [Am] | [Am] |
| [Em] | [Dm] | [Em] | [Dm] |
| [Am] | [Em] [G] | [Am] | [Am] |

{section: Outro}
| [Am] | [Am] |`,
  },
  {
    title: "Lean on Me",
    artist: "Bill Withers",
    key: "C",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
Sometimes in our…
| [C] | [C] [Dm] | [Em] [F] | [F] |
We…
| [F] | [F] [Em] | [Dm] [C] | [C] |
But…
| [C] | [C] [Dm] | [Em] [G] | [G] |
We…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Chorus}
Lean on me…
| [C] | [C] [Dm] | [Em] [F] | [F] |
And…
| [F] | [F] [Em] | [Dm] [C] | [C] |
For…
| [C] | [C] [Dm] | [Em] [G] | [G] |
Somebody…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Verse 2}
Please swallow your…
| [C] | [C] [Dm] | [Em] [F] | [F] |
If…
| [F] | [F] [Em] | [Dm] [C] | [C] |
For…
| [C] | [C] [Dm] | [Em] [G] | [G] |
That…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Chorus 2}
Lean on me…
| [C] | [C] [Dm] | [Em] [F] | [F] |
And…
| [F] | [F] [Em] | [Dm] [C] | [C] |
For…
| [C] | [C] [Dm] | [Em] [G] | [G] |
Somebody…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Bridge}
You just call…
| [C] | [C] | [C] | [C] |
We…
| [C] | [C] | [G] | [G] |
I…
| [C] | [C] | [C] | [C] |
We…
| [C] | [C] | [G] | [G] |

{section: Verse 3}
If there is…
| [C] | [C] [Dm] | [Em] [F] | [F] |
That…
| [F] | [F] [Em] | [Dm] [C] | [C] |
I'm…
| [C] | [C] [Dm] | [Em] [G] | [G] |
I'll…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Bridge 2}
You just call…
| [C] | [C] | [C] | [C] |
We…
| [C] | [C] | [G] | [G] |
I…
| [C] | [C] | [C] | [C] |
We…
| [C] | [C] | [G] | [G] |

{section: Chorus 3}
Lean on me…
| [C] | [C] [Dm] | [Em] [F] | [F] |
And…
| [F] | [F] [Em] | [Dm] [C] | [C] |
For…
| [C] | [C] [Dm] | [Em] [G] | [G] |
Somebody…
| [C] | [C] [Dm] | [Em] [Dm] | [C] |

{section: Outro}
| [C] | [C] | [C] | [C] |`,
  },
  {
    title: "Sittin' On the Dock of the Bay",
    artist: "Otis Redding",
    key: "G",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [G] | [B] | [C] | [A] |

{section: Verse 1}
Sittin' in the…
| [G] | [B] |
I'll…
| [C] | [A] |
Watching…
| [G] | [B] |
Then…
| [C] | [A] |

{section: Chorus}
I'm sittin' on…
| [G] | [E] |
Watching…
| [G] | [E] |
I'm…
| [G] | [A] |
Wastin'…
| [G] | [E] |

{section: Verse 2}
I left my…
| [G] | [B] |
Headed…
| [C] | [A] |
'Cause…
| [G] | [B] |
And…
| [C] | [A] |

{section: Chorus 2}
I'm just sittin'…
| [G] | [E] |
Watching…
| [G] | [E] |
I'm…
| [G] | [A] |
Wastin'…
| [G] | [E] |

{section: Bridge}
Looks like nothing's…
| [G] | [D] | [C] | [C] |
Everything…
| [G] | [D] | [C] | [C] |
I…
| [G] | [D] | [C] | [C] |
So…
| [G] | [F] | [D] | [D] |

{section: Verse 3}
Sittin' here resting…
| [G] | [B] |
And…
| [C] | [A] |
It's…
| [G] | [B] |
Just…
| [C] | [A] |

{section: Chorus 3}
Now I'm just…
| [G] | [E] |
Watching…
| [G] | [E] |
Sittin'…
| [G] | [A] |
Wastin'…
| [G] | [E] |

{section: Outro}
| [G] | [E] | [G] | [E] |
| [G] | [E] | [G] | [E] |`,
  },
  {
    title: "Redemption Song",
    artist: "Bob Marley & The Wailers",
    key: "G",
    capo: 0,
    bpm: 90,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Em] | [C] [G] | [Am] |
| [G] | [Em] | [C] | [D] |

{section: Verse 1}
Old pirates yes…
| [G] | [Em] |
Sold…
| [C] [G] | [Am] |
Minutes…
| [G] | [Em] |
From…
| [C] [G] | [Am] |
But…
| [G] | [Em] |
By…
| [C] [G] | [Am] |
We…
| [C] | [D] | [D] | [D] |

{section: Chorus}
Won't you help…
| [C] | [D] |
These…
| [G] | [Em] |
'Cause…
| [C] | [D] |
Redemption…
| [G] | [Em] |
Redemption…
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Emancipate yourselves from…
| [G] | [Em] |
None…
| [C] [G] | [Am] |
Have…
| [G] | [Em] |
'Cause…
| [C] [G] | [Am] |
How…
| [G] | [Em] |
While…
| [C] [G] | [Am] |
Some…
| [C] | [D] |
We've…
| [D] | [D] |

{section: Chorus 2}
Won't you help…
| [C] | [D] |
These…
| [G] | [Em] |
'Cause…
| [C] | [D] |
Redemption…
| [G] | [Em] |
Redemption…
| [C] | [D] | [G] | [G] |

{section: Verse 3}
Emancipate yourselves from…
| [G] | [Em] |
None…
| [C] [G] | [Am] |
Have…
| [G] | [Em] |
'Cause…
| [C] [G] | [Am] |
How…
| [G] | [Em] |
While…
| [C] [G] | [Am] |
Some…
| [C] | [D] |
We've…
| [D] | [D] |

{section: Chorus 3}
Won't you help…
| [C] | [D] |
These…
| [G] | [Em] |
'Cause…
| [C] | [D] |
Redemption…
| [G] | [Em] |
Redemption…
| [C] | [D] | [G] | [G] |
Won't…
| [C] | [D] |
These…
| [G] | [Em] |
'Cause…
| [C] | [D] |
Redemption…
| [G] | [Em] |
Redemption…
| [C] | [D] | [G] | [G] |

{section: Outro}
| [G] | [G] |`,
  },
  {
    title: "Three Little Birds",
    artist: "Bob Marley & The Wailers",
    key: "A",
    capo: 0,
    bpm: 74,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [D] | [A] |

{section: Chorus}
Don't worry about…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Verse 1}
Rise up this…
| [A] | [E] | [A] | [D] |
| [A] | [E] | [D] | [A] |

{section: Chorus 2}
Don't worry about…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Verse 2}
Rise up this…
| [A] | [E] | [A] | [D] |
| [A] | [E] | [D] | [A] |

{section: Chorus 3}
Don't worry about…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Outro}
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |`,
  },
  {
    title: "No Woman, No Cry",
    artist: "Bob Marley & The Wailers",
    key: "C",
    capo: 0,
    bpm: 78,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus}
No woman no…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [F] | [C] | [G] |

{section: Verse 1}
Said I remember…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 2}
No woman no…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [F] | [C] | [G] |

{section: Verse 2}
Said said said…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Bridge}
Everything's gonna be…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 3}
No woman no…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [F] | [C] | [G] |

{section: Solo}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus 4}
No woman no…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [F] | [C] | [G] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [F] | [C] | [G] |

{section: Outro}
| [C] | [G] | [Am] | [F] |
| [C] |`,
  },
  {
    title: "Tears in Heaven",
    artist: "Eric Clapton",
    key: "A",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [A] | [E] | [F#m] | [A] |
| [D] | [A] | [E7] | [A] |

{section: Verse 1}
Would you know…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |
Would…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |

{section: Refrain}
I must be…
| [F#m] | [C#] | [F#m] | [F#m] |
'Cause…
| [D] | [E7] | [A] | [A] |

{section: Verse 2}
Would you hold…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |
Would…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |

{section: Refrain 2}
I'll find my…
| [F#m] | [C#] | [F#m] | [F#m] |
'Cause…
| [D] | [E7] | [A] | [A] |

{section: Bridge}
Time can bring…
| [C] | [G] |
Time…
| [Am] | [D] |
Time…
| [G] | [D] |
Have…
| [Em] | [E7] |

{section: Solo}
| [A] | [E] | [F#m] | [A] |
| [D] | [A] | [E7] | [A] |

{section: Refrain 3}
Beyond the door…
| [F#m] | [C#] | [F#m] | [F#m] |
And…
| [D] | [E7] | [A] | [A] |

{section: Verse 3}
Would you know…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |
Would…
| [A] | [E] | [F#m] | [A] |
If…
| [D] | [A] | [E7] | [A] |

{section: Refrain 4}
I must be…
| [F#m] | [C#] | [F#m] | [F#m] |
'Cause…
| [D] | [E7] | [A] | [A] |

{section: Outro}
| [A] | [E] | [F#m] | [A] |
| [D] | [A] | [E7] | [A] |`,
  },
  {
    title: "Wonderful Tonight",
    artist: "Eric Clapton",
    key: "G",
    capo: 0,
    bpm: 95,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Verse 1}
It's late in…
| [G] | [D] |
She's…
| [C] | [D] |
She…
| [G] | [D] |
And…
| [C] | [D] |

{section: Refrain}
And then she…
| [C] | [D] |
And…
| [G] [D/F#] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Interlude}
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Verse 2}
We go to…
| [G] | [D] |
And…
| [C] | [D] |
This…
| [G] | [D] |
That's…
| [C] | [D] |

{section: Refrain 2}
And then she…
| [C] | [D] |
And…
| [G] [D/F#] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Bridge}
I feel wonderful…
| [C] | [D] | [G] [D/F#] | [Em] |
And…
| [C] | [D] | [G] [D/F#] | [Em] |
How…
| [C] | [D] | [C] | [D] |

{section: Interlude 2}
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |

{section: Verse 3}
It's time to…
| [G] | [D] |
And…
| [C] | [D] |
So…
| [G] | [D] |
She…
| [C] | [D] |

{section: Refrain 3}
And then I…
| [C] | [D] |
I…
| [G] [D/F#] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Outro}
| [G] | [D] | [C] | [D] |
| [G] | [D] | [C] | [D] |
| [G] |`,
  },
  {
    title: "Free Fallin'",
    artist: "Tom Petty",
    key: "D",
    capo: 3,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Verse 1}
She's a good…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Loves…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
She's…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Loves…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Verse 2}
It's a long…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
There's…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
And…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
I'm…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Chorus}
And I'm free…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Yeah…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Verse 3}
All the vampires…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Move…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
And…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
And…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Chorus 2}
And I'm free…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Yeah…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Interlude}
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Bridge}
I wanna glide…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
I…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
I…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Gonna…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Chorus 3}
And I'm free…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Yeah…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Free…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
Free…
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |

{section: Outro}
| [D] [G] | [D] [A] | [D] [G] | [D] [A] |
| [D] |`,
  },
  {
    title: "I Won't Back Down",
    artist: "Tom Petty",
    key: "Em",
    capo: 0,
    bpm: 115,
    body: `{time: 4/4}
{section: Intro}
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Verse 1}
Well I won't…
| [Em] [D] | [G] | [Em] [D] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Verse 2}
No I'll stand…
| [Em] [D] | [G] | [Em] [D] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Chorus}
Hey baby there…
| [C] | [D] | [G] | [G] |
| [C] | [D] | [G] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Verse 3}
Well I know…
| [Em] [D] | [G] | [Em] [D] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Chorus 2}
Hey baby there…
| [C] | [D] | [G] | [G] |
| [C] | [D] | [G] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Solo}
| [Em] [D] | [G] | [Em] [D] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Chorus 3}
Hey baby there…
| [C] | [D] | [G] | [G] |
| [C] | [D] | [G] | [G] |
| [Em] [D] | [G] | [Em] [D] | [G] |

{section: Outro}
| [Em] [D] | [G] | [Em] [D] | [G] |
| [Em] |`,
  },
  {
    title: "Learning to Fly",
    artist: "Tom Petty",
    key: "C",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Verse 1}
Well I started…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Chorus}
I'm learning to…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Verse 2}
Well the good…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Chorus 2}
I'm learning to…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Solo}
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Verse 3}
Well some say…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Chorus 3}
I'm learning to…
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |

{section: Outro}
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [F] | [C] | [Am] | [G] |
| [C] |`,
  },
  {
    title: "With or Without You",
    artist: "U2",
    key: "D",
    capo: 0,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Verse 1}
See the stone…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Verse 2}
Sleight of hand…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Chorus}
With or without…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Refrain}
And you give…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Verse 3}
My hands are…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Refrain 2}
And you give…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Chorus 2}
With or without…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Interlude}
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Chorus 3}
With or without…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Outro}
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |
| [D] |`,
  },
  {
    title: "One",
    artist: "U2",
    key: "Am",
    capo: 0,
    bpm: 91,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [D] | [Fmaj7] | [G] |
| [Am] | [D] | [Fmaj7] | [G] |

{section: Verse 1}
Is it getting…
| [Am] | [D] |
Or…
| [Fmaj7] | [G] |
Will…
| [Am] | [D] |
You…
| [Fmaj7] | [G] |

{section: Chorus}
You say one…
| [C] | [Am] |
When…
| [Fmaj7] | [C] |
One…
| [C] | [Am] |
Leaves…
| [Fmaj7] | [C] |

{section: Verse 2}
Did I disappoint…
| [Am] | [D] |
Or…
| [Fmaj7] | [G] |
You…
| [Am] | [D] |
And…
| [Fmaj7] | [G] |

{section: Chorus 2}
Well it's too…
| [C] | [Am] |
To…
| [Fmaj7] | [C] |
We're…
| [C] | [Am] |
We…
| [Fmaj7] | [C] |

{section: Verse 3}
Have you come…
| [Am] | [D] |
Have…
| [Fmaj7] | [G] |
Have…
| [Am] | [D] |
To…
| [Fmaj7] | [G] |

{section: Chorus 3}
Did I ask…
| [C] | [Am] |
You…
| [Fmaj7] | [C] |
We're…
| [C] | [Am] |
Well…
| [Fmaj7] | [C] |

{section: Bridge}
Love is a…
| [C] | [Am] |
Love…
| [Fmaj7] | [C] |
You…
| [C] | [Am] |
And…
| [Fmaj7] | [C] |

{section: Chorus 4}
One love one…
| [C] | [Am] |
One…
| [Fmaj7] | [C] |
One…
| [C] | [Am] |
Sisters…
| [Fmaj7] | [C] |
One…
| [C] | [Am] |
We…
| [Fmaj7] | [C] |
One…
| [C] | [Am] | [Fmaj7] | [C] |

{section: Outro}
| [Am] | [D] | [Fmaj7] | [G] |
| [Am] | [D] | [Fmaj7] | [G] |
| [Am] |`,
  },
  {
    title: "I Still Haven't Found What I'm Looking For",
    artist: "U2",
    key: "C",
    capo: 1,
    bpm: 101,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |

{section: Verse 1}
I have climbed…
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |

{section: Chorus}
But I still…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 2}
I have kissed…
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |

{section: Chorus 2}
But I still…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 3}
I have spoke…
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |

{section: Chorus 3}
But I still…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 4}
I believe in…
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |

{section: Chorus 4}
But I still…
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Outro}
| [C] | [C] | [F] | [C] |
| [C] | [C] | [F] | [C] |
| [C] |`,
  },
  {
    title: "Sweet Child o' Mine",
    artist: "Guns N' Roses",
    key: "D",
    capo: 0,
    bpm: 125,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Verse 1}
She's got a…
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Chorus}
Sweet child o'…
| [A] | [A] | [C] | [C] |
| [D] | [D] | [D] | [D] |
| [A] | [A] | [C] | [C] |
| [D] | [D] | [D] | [D] |

{section: Verse 2}
She's got eyes…
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Chorus 2}
Sweet child o'…
| [A] | [A] | [C] | [C] |
| [D] | [D] | [D] | [D] |
| [A] | [A] | [C] | [C] |
| [D] | [D] | [D] | [D] |

{section: Solo}
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [C] | [C] |
| [G] | [G] | [D] | [D] |

{section: Bridge}
Where do we…
| [Em] | [G] | [A] | [C] |
| [D] | [D] | [D] | [D] |
| [Em] | [G] | [A] | [C] |
| [D] | [D] | [D] | [D] |

{section: Outro}
| [Em] | [G] | [A] | [C] |
| [D] | [D] | [D] | [D] |
| [Em] | [G] | [A] | [C] |
| [D] | [D] | [D] | [D] |
| [Em] |`,
  },
  {
    title: "Livin' on a Prayer",
    artist: "Bon Jovi",
    key: "Em",
    capo: 0,
    bpm: 123,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |

{section: Verse 1}
Tommy used to…
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |

{section: Pre-chorus}
She says we've…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Chorus}
Whoa we're half…
| [Em] | [C] | [D] | [G] |
| [C] | [D] | [Em] | [Em] |
| [Em] | [C] | [D] | [G] |
| [C] | [D] | [Em] | [Em] |

{section: Verse 2}
Tommy's got his…
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |

{section: Pre-chorus 2}
She says we've…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Chorus 2}
Whoa we're half…
| [Em] | [C] | [D] | [G] |
| [C] | [D] | [Em] | [Em] |
| [Em] | [C] | [D] | [G] |
| [C] | [D] | [Em] | [Em] |

{section: Solo}
| [Em] | [Em] | [C] [D] | [Em] |
| [Em] | [Em] | [C] [D] | [Em] |

{section: Pre-chorus 3}
We've gotta hold…
| [C] | [D] | [Em] | [Em] |
| [C] | [D] | [Em] | [Em] |

{section: Chorus 3}
Whoa we're half…
| [F#m] | [D] | [E] | [A] |
| [D] | [E] | [F#m] | [F#m] |
| [F#m] | [D] | [E] | [A] |
| [D] | [E] | [F#m] | [F#m] |

{section: Outro}
| [F#m] | [F#m] |`,
  },
  {
    title: "Come Together",
    artist: "The Beatles",
    key: "Dm",
    capo: 0,
    bpm: 82,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Verse 1}
Here come old…
| [Dm] | [Dm] |
He…
| [Dm] | [Dm] |
He…
| [A] | [A] | [G] | [G] |

{section: Verse 2}
He wear no…
| [Dm] | [Dm] |
He…
| [Dm] | [Dm] |
He…
| [A] | [A] | [G] | [G] |

{section: Chorus}
Come together…
| [Bm] | [Bm] [A] | [G] | [A] |
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Verse 3}
He bag production…
| [Dm] | [Dm] |
He…
| [Dm] | [Dm] |
He…
| [A] | [A] | [G] | [G] |

{section: Verse 4}
He roller coaster…
| [Dm] | [Dm] |
He…
| [Dm] | [Dm] |
He…
| [A] | [A] | [G] | [G] |

{section: Chorus}
Come together…
| [Bm] | [Bm] [A] | [G] | [A] |
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Solo}
| [Dm] | [Dm] | [Dm] | [Dm] |
| [A] | [A] | [G] | [G] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [A] | [A] | [G] | [G] |

{section: Chorus}
Come together…
| [Bm] | [Bm] [A] | [G] | [A] |
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Outro}
| [Dm] | [Dm] | [Dm] | [Dm] |
| [Dm] | [Dm] | [Dm] | [Dm] |`,
  },
  {
    title: "Help!",
    artist: "The Beatles",
    key: "A",
    capo: 0,
    bpm: 95,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [Bm] | [G] | [G] |
| [E] | [E] | [A] | [A] |

{section: Verse 1}
When I was…
| [A] | [A] | [C#m] | [C#m] |
I…
| [F#m] | [F#m] | [D] [G] | [A] |
But…
| [A] | [A] | [C#m] | [C#m] |
Now…
| [F#m] | [F#m] | [D] [G] | [A] |

{section: Chorus}
Help me if…
| [Bm] | [Bm] |
And…
| [G] | [G] |
Help…
| [E] | [E] |
Won't…
| [A] | [A] |

{section: Verse 2}
And now my…
| [A] | [A] | [C#m] | [C#m] |
My…
| [F#m] | [F#m] | [D] [G] | [A] |
But…
| [A] | [A] | [C#m] | [C#m] |
I…
| [F#m] | [F#m] | [D] [G] | [A] |

{section: Chorus}
Help me if…
| [Bm] | [Bm] |
And…
| [G] | [G] |
Help…
| [E] | [E] |
Won't…
| [A] | [A] |

{section: Verse 3}
When I was…
| [A] | [A] | [C#m] | [C#m] |
I…
| [F#m] | [F#m] | [D] [G] | [A] |
But…
| [A] | [A] | [C#m] | [C#m] |
Now…
| [F#m] | [F#m] | [D] [G] | [A] |

{section: Chorus}
Help me if…
| [Bm] | [Bm] |
And…
| [G] | [G] |
Help…
| [E] | [E] |
Won't…
| [A] | [A] |

{section: Outro}
| [A] | [A] |`,
  },
  {
    title: "While My Guitar Gently Weeps",
    artist: "The Beatles",
    key: "Am",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [Am] [Am/G] | [D/F#] [F] | [Am] [G] | [D] [E] |

{section: Verse 1}
I look at…
| [Am] [Am/G] | [D/F#] [F] |
While…
| [Am] [G] | [D] [E] |
I…
| [Am] [Am/G] | [D/F#] [F] |
Still…
| [Am] [G] | [C] [E] |

{section: Verse 2}
I look at…
| [Am] [Am/G] | [D/F#] [F] |
While…
| [Am] [G] | [D] [E] |
With…
| [Am] [Am/G] | [D/F#] [F] |
Still…
| [Am] [G] | [C] [E] |

{section: Bridge}
I don't know…
| [A] | [A] | [C#m] | [C#m] |
| [F#m] | [F#m] | [C#m] | [C#m] |
| [Bm] | [Bm] | [E] | [E] |

{section: Verse 3}
I look at…
| [Am] [Am/G] | [D/F#] [F] |
While…
| [Am] [G] | [D] [E] |
I…
| [Am] [Am/G] | [D/F#] [F] |
Still…
| [Am] [G] | [C] [E] |

{section: Solo}
| [Am] [Am/G] | [D/F#] [F] | [Am] [G] | [D] [E] |
| [Am] [Am/G] | [D/F#] [F] | [Am] [G] | [C] [E] |

{section: Bridge}
I don't know…
| [A] | [A] | [C#m] | [C#m] |
| [F#m] | [F#m] | [C#m] | [C#m] |
| [Bm] | [Bm] | [E] | [E] |

{section: Verse 4}
I look at…
| [Am] [Am/G] | [D/F#] [F] |
While…
| [Am] [G] | [D] [E] |
Look…
| [Am] [Am/G] | [D/F#] [F] |
Still…
| [Am] [G] | [C] [E] |

{section: Outro}
| [Am] [Am/G] | [D/F#] [F] | [Am] [G] | [D] [E] |
| [Am] [Am/G] | [D/F#] [F] | [Am] [G] | [C] [E] |`,
  },
  {
    title: "Eleanor Rigby",
    artist: "The Beatles",
    key: "Em",
    capo: 0,
    bpm: 136,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [Em] | [Em] |
| [C] | [C] | [Em] | [Em] |

{section: Verse 1}
Eleanor Rigby…
| [Em] | [Em] | [Em] | [C] |
Lives…
| [Em] |
Waits…
| [Em] | [Em] | [Em] |
| [C] |
Who…
| [Em] |

{section: Chorus}
All the lonely…
| [Em] | [Em] | [C] | [Em] |
All…
| [Em] | [Em] | [C] | [Em] |

{section: Verse 2}
Father McKenzie…
| [Em] | [Em] | [Em] | [C] |
No…
| [Em] |
Look…
| [Em] | [Em] | [Em] |
| [C] |
What…
| [Em] |

{section: Chorus}
All the lonely…
| [Em] | [Em] | [C] | [Em] |
All…
| [Em] | [Em] | [C] | [Em] |

{section: Interlude}
| [C] | [C] | [Em] | [Em] |
| [C] | [C] | [Em] | [Em] |

{section: Verse 3}
Eleanor Rigby…
| [Em] | [Em] | [Em] | [C] |
Nobody…
| [Em] |
Father…
| [Em] | [Em] | [Em] |
| [C] |
No…
| [Em] |

{section: Chorus}
All the lonely…
| [Em] | [Em] | [C] | [Em] |
All…
| [Em] | [Em] | [C] | [Em] |`,
  },
  {
    title: "Michelle",
    artist: "The Beatles",
    key: "F",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [Fm] | [Fm/E] | [Fm/Eb] | [Fm/D] |
| [Db] | [C] | [C] | [C] |

{section: Verse 1}
Michelle ma belle…
| [F] | [Bbm7] |
These…
| [Eb6] | [Ddim7] |
| [C] | [C] |
My…
| [Bbm] | [C] |

{section: Verse 2}
Michelle ma belle…
| [F] | [Bbm7] |
Sont…
| [Eb6] | [Ddim7] |
| [C] | [C] |
Très…
| [Bbm] | [C] |

{section: Bridge}
I love you…
| [Fm] | [Fm] | [Ab7] | [Ab7] |
That's…
| [Db] | [C7] | [Fm] | [Fm] |
Until…
| [Fm] | [Fm/Eb] |
I…
| [Fm/D] | [Db] |
| [C] | [C] | [Fm] | [Fm] |

{section: Verse 3}
Michelle ma belle…
| [F] | [Bbm7] |
Sont…
| [Eb6] | [Ddim7] |
| [C] | [C] |
Très…
| [Bbm] | [C] |

{section: Bridge}
I need to…
| [Fm] | [Fm] | [Ab7] | [Ab7] |
I…
| [Db] | [C7] | [Fm] | [Fm] |
Oh…
| [Fm] | [Fm/Eb] |
Until…
| [Fm/D] | [Db] |
| [C] | [C] | [Fm] | [Fm] |

{section: Solo}
| [F] | [Bbm7] | [Eb6] | [Ddim7] |
| [C] | [C] | [Bbm] | [C] |

{section: Bridge}
I want you…
| [Fm] | [Fm] | [Ab7] | [Ab7] |
I…
| [Db] | [C7] | [Fm] | [Fm] |
I'll…
| [Fm] | [Fm/Eb] |
Until…
| [Fm/D] | [Db] |
| [C] | [C] | [Fm] | [Fm] |

{section: Verse 4}
Michelle ma belle…
| [F] | [Bbm7] |
Sont…
| [Eb6] | [Ddim7] |
| [C] | [C] |
Très…
| [Bbm] | [C] |

{section: Outro}
| [Fm] | [Fm/Eb] | [Fm/D] | [Db] |
| [C] | [C] | [F] | [F] |`,
  },
  {
    title: "Eight Days a Week",
    artist: "The Beatles",
    key: "D",
    capo: 0,
    bpm: 138,
    body: `{time: 4/4}
{section: Intro}
| [D] | [E7] | [G] | [D] |

{section: Verse 1}
Ooh I need…
| [D] | [E7] |
Guess…
| [G] | [D] |
Hope…
| [D] | [E7] |
Just…
| [G] | [D] |
Hold…
| [Bm] | [G] | [Bm] | [E7] |
Ain't…
| [D] | [E7] |
Eight…
| [G] | [D] |
| [D] | [E7] | [G] | [D] |

{section: Verse 2}
Love you every…
| [D] | [E7] |
Always…
| [G] | [D] |
One…
| [D] | [E7] |
Love…
| [G] | [D] |
Hold…
| [Bm] | [G] | [Bm] | [E7] |
Ain't…
| [D] | [E7] |
Eight…
| [G] | [D] |
| [D] | [E7] | [G] | [D] |

{section: Bridge}
Eight days a…
| [A] | [A] |
I…
| [Bm] | [Bm] |
Eight…
| [E] | [E] |
Is…
| [G] | [A] |

{section: Verse 3}
Ooh I need…
| [D] | [E7] |
Guess…
| [G] | [D] |
Hope…
| [D] | [E7] |
Just…
| [G] | [D] |
Hold…
| [Bm] | [G] | [Bm] | [E7] |
Ain't…
| [D] | [E7] |
Eight…
| [G] | [D] |
| [D] | [E7] | [G] | [D] |

{section: Bridge}
Eight days a…
| [A] | [A] |
I…
| [Bm] | [Bm] |
Eight…
| [E] | [E] |
Is…
| [G] | [A] |

{section: Verse 4}
Love you every…
| [D] | [E7] |
Always…
| [G] | [D] |
One…
| [D] | [E7] |
Love…
| [G] | [D] |
Hold…
| [Bm] | [G] | [Bm] | [E7] |
Ain't…
| [D] | [E7] |
Eight…
| [G] | [D] |
| [D] | [E7] | [G] | [D] |

{section: Outro}
| [G] | [D] | [G] | [D] |
| [D] | [E7] | [G] | [D] |`,
  },
  {
    title: "Ticket to Ride",
    artist: "The Beatles",
    key: "A",
    capo: 0,
    bpm: 123,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Verse 1}
I think I'm…
| [A] | [A] | [A] | [A] |
The…
| [Bm] | [Bm] | [E] | [E] |

{section: Chorus}
She's got a…
| [F#m] | [F#m] | [D] | [D] |
She's…
| [F#m] | [F#m] | [G] | [G] |
She's…
| [F#m] | [F#m] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
She said that…
| [A] | [A] | [A] | [A] |
For…
| [Bm] | [Bm] | [E] | [E] |

{section: Chorus}
She's got a…
| [F#m] | [F#m] | [D] | [D] |
She's…
| [F#m] | [F#m] | [G] | [G] |
She's…
| [F#m] | [F#m] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Bridge}
I don't know…
| [D7] | [D7] | [D7] | [D7] |
She…
| [E] | [E] | [E] | [E] |
Before…
| [D7] | [D7] | [D7] | [D7] |
She…
| [E] | [E] | [E] | [E] |

{section: Verse 3}
I think I'm…
| [A] | [A] | [A] | [A] |
The…
| [Bm] | [Bm] | [E] | [E] |

{section: Chorus}
She's got a…
| [F#m] | [F#m] | [D] | [D] |
She's…
| [F#m] | [F#m] | [G] | [G] |
She's…
| [F#m] | [F#m] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Bridge}
I don't know…
| [D7] | [D7] | [D7] | [D7] |
She…
| [E] | [E] | [E] | [E] |
Before…
| [D7] | [D7] | [D7] | [D7] |
She…
| [E] | [E] | [E] | [E] |

{section: Verse 4}
She said that…
| [A] | [A] | [A] | [A] |
For…
| [Bm] | [Bm] | [E] | [E] |

{section: Chorus}
She's got a…
| [F#m] | [F#m] | [D] | [D] |
She's…
| [F#m] | [F#m] | [G] | [G] |
She's…
| [F#m] | [F#m] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Outro}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |`,
  },
  {
    title: "I Want to Hold Your Hand",
    artist: "The Beatles",
    key: "G",
    capo: 0,
    bpm: 131,
    body: `{time: 4/4}
{section: Intro}
| [C] [D] | [C] [D] | [C] [D] | [D] |

{section: Verse 1}
Oh yeah I'll…
| [G] | [D] |
I…
| [Em] | [B7] |
When…
| [G] | [D] |
I…
| [Em] | [B7] |
I…
| [C] | [D] | [G] | [Em] |
I…
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Oh please say…
| [G] | [D] |
You'll…
| [Em] | [B7] |
And…
| [G] | [D] |
You'll…
| [Em] | [B7] |
Now…
| [C] | [D] | [G] | [Em] |
I…
| [C] | [D] | [G] | [G] |

{section: Bridge}
And when I…
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] | [C] |
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] [D] | [C] [D] |
| [C] [D] | [D] |

{section: Verse 3}
Yeah you got…
| [G] | [D] |
I…
| [Em] | [B7] |
When…
| [G] | [D] |
I…
| [Em] | [B7] |
I…
| [C] | [D] | [G] | [Em] |
I…
| [C] | [D] | [G] | [G] |

{section: Bridge}
And when I…
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] | [C] |
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] [D] | [C] [D] |
| [C] [D] | [D] |

{section: Verse 4}
Yeah you got…
| [G] | [D] |
I…
| [Em] | [B7] |
When…
| [G] | [D] |
I…
| [Em] | [B7] |
I…
| [C] | [D] | [G] | [Em] |
I…
| [C] | [D] | [G] | [G] |

{section: Outro}
| [C] | [D] | [C] | [D] |
| [C] | [D] | [B] | [B] |`,
  },
  {
    title: "The Long and Winding Road",
    artist: "The Beatles",
    key: "C",
    capo: 3,
    bpm: 66,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] |

{section: Verse 1}
The long and…
| [Am] | [Dm] | [G] | [C] |
| [F] | [Em] [Am] | [Dm] [G] | [C] |

{section: Verse 2}
The wild and…
| [Am] | [Dm] | [G] | [C] |
| [F] | [Em] [Am] | [Dm] [G] | [C] |

{section: Bridge}
Many times I've…
| [F] | [C] | [F] | [C] |
| [F] | [C] | [Dm] | [G] |

{section: Verse 3}
But still they…
| [Am] | [Dm] | [G] | [C] |
| [F] | [Em] [Am] | [Dm] [G] | [C] |

{section: Solo}
| [Am] | [Dm] | [G] | [C] |
| [F] | [Em] [Am] | [Dm] [G] | [C] |

{section: Bridge}
Many times I've…
| [F] | [C] | [F] | [C] |
| [F] | [C] | [Dm] | [G] |

{section: Verse 4}
But still they…
| [Am] | [Dm] | [G] | [C] |
| [F] | [Em] [Am] | [Dm] [G] | [C] |

{section: Outro}
| [Dm] | [G] | [C] | [C] |`,
  },
  {
    title: "Paint It Black",
    artist: "The Rolling Stones",
    key: "Em",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [B7] | [B7] |

{section: Verse 1}
I see a…
| [Em] | [Em] | [B7] | [B7] |
No…
| [Em] | [Em] | [B7] | [B7] |
I…
| [Em] [D] | [G] [D] | [Em] | [Em] |
I…
| [Em] [D] | [G] [D] | [A] | [B7] |

{section: Verse 2}
I see a…
| [Em] | [Em] | [B7] | [B7] |
With…
| [Em] | [Em] | [B7] | [B7] |
I…
| [Em] [D] | [G] [D] | [Em] | [Em] |
Like…
| [Em] [D] | [G] [D] | [A] | [B7] |

{section: Verse 3}
I look inside…
| [Em] | [Em] | [B7] | [B7] |
I…
| [Em] | [Em] | [B7] | [B7] |
Maybe…
| [Em] [D] | [G] [D] | [Em] | [Em] |
It's…
| [Em] [D] | [G] [D] | [A] | [B7] |

{section: Verse 4}
No more will…
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] [D] | [G] [D] | [Em] | [Em] |
| [Em] [D] | [G] [D] | [A] | [B7] |

{section: Verse 5}
If I look…
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] [D] | [G] [D] | [Em] | [Em] |
| [Em] [D] | [G] [D] | [A] | [B7] |

{section: Outro}
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [Em] | [Em] |`,
  },
  {
    title: "Gimme Shelter",
    artist: "The Rolling Stones",
    key: "C#",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Verse 1}
Oh a storm…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Chorus}
War children…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Verse 2}
Ooh see the…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Chorus}
War children…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Solo}
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Bridge}
Rape murder…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Verse 3}
The floods is…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Chorus}
I tell you…
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |

{section: Outro}
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |
| [C#] | [C#] | [B] [A] | [B] [A] |`,
  },
  {
    title: "Sympathy for the Devil",
    artist: "The Rolling Stones",
    key: "E",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 1}
Please allow me…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 2}
I stuck around…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Chorus}
Pleased to meet…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 3}
I watched with…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Chorus}
Pleased to meet…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Solo}
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 4}
I shouted out…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Chorus}
Pleased to meet…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 5}
Just as every…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 6}
So if you…
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Chorus}
Pleased to meet…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Outro}
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |`,
  },
  {
    title: "You Can't Always Get What You Want",
    artist: "The Rolling Stones",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Verse 1}
I saw her…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Chorus}
You can't always…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Verse 2}
I went down…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Chorus}
You can't always…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Verse 3}
I went down…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Chorus}
You can't always…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Verse 4}
I saw her…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Chorus}
You can't always…
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |

{section: Outro}
| [C] | [F] | [C] | [F] |
| [C] | [F] | [C] | [F] |
| [C] |`,
  },
  {
    title: "Another Brick in the Wall, Part 2",
    artist: "Pink Floyd",
    key: "Dm",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Verse 1}
We don't need…
| [Dm] | [Dm] |
We…
| [Dm] | [Dm] |
No…
| [Dm] | [Dm] |
Teachers…
| [Dm] | [Dm] |
Hey…
| [G] | [G] | [Dm] | [Dm] |
All…
| [F] | [C] | [Dm] | [Dm] |

{section: Verse 2}
We don't need…
| [Dm] | [Dm] |
We…
| [Dm] | [Dm] |
No…
| [Dm] | [Dm] |
Teachers…
| [Dm] | [Dm] |
Hey…
| [G] | [G] | [Dm] | [Dm] |
All…
| [F] | [C] | [Dm] | [Dm] |

{section: Solo}
| [Dm] | [Dm] | [Dm] | [Dm] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [G] | [G] | [Dm] | [Dm] |
| [F] | [C] | [Dm] | [Dm] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [Dm] | [Dm] | [Dm] | [Dm] |
| [G] | [G] | [Dm] | [Dm] |
| [F] | [C] | [Dm] | [Dm] |

{section: Outro}
| [Dm] | [Dm] | [Dm] | [Dm] |`,
  },
  {
    title: "Whole Lotta Love",
    artist: "Led Zeppelin",
    key: "E",
    capo: 0,
    bpm: 90,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
You need coolin'…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
Wanna whole lotta…
| [E] | [E] | [E] | [E] |

{section: Verse 2}
You've been learnin'…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
Wanna whole lotta…
| [E] | [E] | [E] | [E] |

{section: Interlude}
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Solo}
| [E] | [E] | [E] | [E] |

{section: Verse 3}
You've been coolin'…
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
Wanna whole lotta…
| [E] | [E] | [E] | [E] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Don't Stop",
    artist: "Fleetwood Mac",
    key: "E",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 1}
If you wake…
| [E] | [D] | [A] | [E] |
If…
| [E] | [D] | [A] | [E] |
Open…
| [E] | [D] | [A] | [E] |
You'll…
| [E] | [D] | [A] | [E] |

{section: Chorus}
Don't stop thinking…
| [D] | [A] | [E] | [E] |
Don't…
| [D] | [A] | [E] | [E] |
It'll…
| [D] | [A] | [E] | [E] |
Yesterday's…
| [A] | [A] | [B] | [B] |

{section: Verse 2}
Why not think…
| [E] | [D] | [A] | [E] |
And…
| [E] | [D] | [A] | [E] |
If…
| [E] | [D] | [A] | [E] |
Just…
| [E] | [D] | [A] | [E] |

{section: Chorus}
Don't stop thinking…
| [D] | [A] | [E] | [E] |
Don't…
| [D] | [A] | [E] | [E] |
It'll…
| [D] | [A] | [E] | [E] |
Yesterday's…
| [A] | [A] | [B] | [B] |

{section: Solo}
| [E] | [D] | [A] | [E] |
| [E] | [D] | [A] | [E] |

{section: Verse 3}
All I want…
| [E] | [D] | [A] | [E] |
If…
| [E] | [D] | [A] | [E] |
I…
| [E] | [D] | [A] | [E] |
I…
| [E] | [D] | [A] | [E] |

{section: Chorus}
Don't stop thinking…
| [D] | [A] | [E] | [E] |
Don't…
| [D] | [A] | [E] | [E] |
It'll…
| [D] | [A] | [E] | [E] |
Yesterday's…
| [A] | [A] | [B] | [B] |

{section: Outro}
| [D] | [A] | [E] | [E] |
| [D] | [A] | [E] | [E] |
| [D] | [A] | [E] | [E] |
| [A] | [A] | [B] | [B] |
| [E] |`,
  },
  {
    title: "Crocodile Rock",
    artist: "Elton John",
    key: "G",
    capo: 0,
    bpm: 150,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |

{section: Verse 1}
I remember when…
| [G] | [G] |
Me…
| [Bm] | [Bm] |
Holding…
| [C] | [C] |
Had…
| [D] | [D] |
But…
| [G] | [G] |
Was…
| [Bm] | [Bm] |
While…
| [C] | [C] |
We…
| [D] | [D] |

{section: Chorus}
Well Crocodile Rockin'…
| [Em] | [Em] |
When…
| [A7] | [A7] |
I…
| [D] | [D] | [G] | [G] |
Oh…
| [E] | [E] |
When…
| [A7] | [A7] |
And…
| [D] | [D] | [D] | [D] |

{section: Interlude}
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |

{section: Verse 2}
But the years…
| [G] | [G] |
Suzie…
| [Bm] | [Bm] |
Long…
| [C] | [C] |
Dreaming…
| [D] | [D] |
But…
| [G] | [G] |
Burning…
| [Bm] | [Bm] |
Learning…
| [C] | [C] |
We…
| [D] | [D] |

{section: Chorus}
Well Crocodile Rockin'…
| [Em] | [Em] |
When…
| [A7] | [A7] |
I…
| [D] | [D] | [G] | [G] |
Oh…
| [E] | [E] |
When…
| [A7] | [A7] |
And…
| [D] | [D] | [D] | [D] |

{section: Interlude}
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |

{section: Verse 3}
I remember when…
| [G] | [G] |
Me…
| [Bm] | [Bm] |
Holding…
| [C] | [C] |
Had…
| [D] | [D] |
But…
| [G] | [G] |
Was…
| [Bm] | [Bm] |
While…
| [C] | [C] |
We…
| [D] | [D] |

{section: Chorus}
Well Crocodile Rockin'…
| [Em] | [Em] |
When…
| [A7] | [A7] |
I…
| [D] | [D] | [G] | [G] |
Oh…
| [E] | [E] |
When…
| [A7] | [A7] |
And…
| [D] | [D] | [D] | [D] |

{section: Outro}
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |
| [G] | [G] | [Em] | [Em] |
| [C] | [C] | [D] | [D] |`,
  },
  {
    title: "Can You Feel the Love Tonight",
    artist: "Elton John",
    key: "G",
    capo: 0,
    bpm: 66,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Em] | [C] |

{section: Verse 1}
There's a calm…
| [G] | [D] | [Em] | [C] |
When…
| [G] | [Am] | [D] | [D] |
An…
| [G] | [D] | [Em] | [C] |
It's…
| [Am] | [C] | [D] | [D] |

{section: Chorus}
Can you feel…
| [C] | [G] |
It…
| [Em] | [C] |
It's…
| [G] | [C] |
That…
| [D] | [D] |
And…
| [C] | [G] |
How…
| [Em] | [Am] |
It's…
| [C] | [D] |
Believe…
| [G] | [G] |

{section: Verse 2}
There's a time…
| [G] | [D] | [Em] | [C] |
That…
| [G] | [Am] | [D] | [D] |
There's…
| [G] | [D] | [Em] | [C] |
When…
| [Am] | [C] | [D] | [D] |

{section: Chorus}
Can you feel…
| [C] | [G] |
It…
| [Em] | [C] |
It's…
| [G] | [C] |
That…
| [D] | [D] |
And…
| [C] | [G] |
How…
| [Em] | [Am] |
It's…
| [C] | [D] |
Believe…
| [G] | [G] |

{section: Chorus}
Can you feel…
| [C] | [G] |
It…
| [Em] | [C] |
It's…
| [G] | [C] |
That…
| [D] | [D] |
And…
| [C] | [G] |
How…
| [Em] | [Am] |
It's…
| [C] | [D] |
Believe…
| [G] | [G] |

{section: Outro}
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "The Man Who Sold the World",
    artist: "David Bowie",
    key: "Dm",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Dm] | [A] | [A] |
| [Dm] | [Dm] | [A] | [A] |

{section: Verse 1}
We passed upon…
| [A] | [Dm] |
Although…
| [A] | [F] |
Which…
| [C] | [A] |
I…
| [Dm] | [C] |

{section: Chorus}
Oh no…
| [C] | [F] |
I…
| [C] | [F] |
You're…
| [C] | [F] |
With…
| [A] | [A] |

{section: Interlude}
| [Dm] | [Dm] | [A] | [A] |
| [Dm] | [Dm] | [A] | [A] |

{section: Verse 2}
I laughed and…
| [A] | [Dm] |
I…
| [A] | [F] |
I…
| [C] | [A] |
I…
| [Dm] | [C] |

{section: Chorus}
Who knows…
| [C] | [F] |
We…
| [C] | [F] |
You're…
| [C] | [F] |
With…
| [A] | [A] |

{section: Chorus}
Oh no…
| [C] | [F] |
I…
| [C] | [F] |
You're…
| [C] | [F] |
With…
| [A] | [A] |

{section: Outro}
| [Dm] | [Dm] | [A] | [A] |
| [Dm] | [Dm] | [A] | [A] |
| [Dm] | [Dm] | [A] | [A] |
| [Dm] | [Dm] | [A] | [A] |`,
  },
  {
    title: "Fortunate Son",
    artist: "Creedence Clearwater Revival",
    key: "G",
    capo: 0,
    bpm: 133,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [G] | [G] |

{section: Verse 1}
Some folks are…
| [G] | [G] |
Ooh…
| [F] [C] | [G] |
And…
| [G] | [G] |
Ooh…
| [F] [C] | [G] |

{section: Chorus}
It ain't me…
| [D] | [C] | [G] | [G] |
It…
| [D] | [C] | [G] | [G] |

{section: Verse 2}
Some folks are…
| [G] | [G] |
Lord…
| [F] [C] | [G] |
But…
| [G] | [G] |
Lord…
| [F] [C] | [G] |

{section: Chorus}
It ain't me…
| [D] | [C] | [G] | [G] |
It…
| [D] | [C] | [G] | [G] |

{section: Solo}
| [G] | [G] | [G] | [G] |

{section: Verse 3}
Some folks inherit…
| [G] | [G] |
Ooh…
| [F] [C] | [G] |
And…
| [G] | [G] |
Ooh…
| [F] [C] | [G] |

{section: Chorus}
It ain't me…
| [D] | [C] | [G] | [G] |
It…
| [D] | [C] | [G] | [G] |

{section: Outro}
| [D] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |
| [G] |`,
  },
  {
    title: "Down on the Corner",
    artist: "Creedence Clearwater Revival",
    key: "C",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Verse 1}
Early in the…
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Chorus}
Down on the…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Verse 2}
Rooster hits the…
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Chorus}
Down on the…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Instrumental}
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Verse 3}
Blinky thumps the…
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Chorus}
Down on the…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Verse 4}
You don't need…
| [C] | [C] | [G] | [C] |
| [C] | [C] | [G] | [C] |

{section: Chorus}
Down on the…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Outro}
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |`,
  },
  {
    title: "Lookin' Out My Back Door",
    artist: "Creedence Clearwater Revival",
    key: "C",
    capo: 0,
    bpm: 126,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Am] | [F] | [C] |

{section: Verse 1}
Just got home…
| [C] | [Am] | [F] | [C] |
Got…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Doo doo doo…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Verse 2}
There's a giant…
| [C] | [Am] | [F] | [C] |
Look…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Doo doo doo…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Solo}
| [C] | [Am] | [F] | [C] |
| [C] | [G] | [C] | [C] |

{section: Verse 3}
Tambourines and elephants…
| [C] | [Am] | [F] | [C] |
Won't…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Doo doo doo…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Verse 4}
Forward troubles Illinois…
| [C] | [Am] | [F] | [C] |
Look…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Doo doo doo…
| [F] | [C] | [G] | [C] |
| [F] | [C] | [G] | [C] |

{section: Outro}
| [C] | [G] | [C] | [C] |`,
  },
  {
    title: "Green River",
    artist: "Creedence Clearwater Revival",
    key: "C",
    capo: 0,
    bpm: 128,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
Well take me…
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 2}
Up at Cody's…
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 3}
Let me remember…
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Solo}
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 4}
I'm going home…
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 5}
If you get…
| [C] | [C] | [F] | [C] |
| [G] | [F] | [C] | [C] |

{section: Outro}
| [C] | [C] | [C] | [C] |`,
  },
  {
    title: "Lodi",
    artist: "Creedence Clearwater Revival",
    key: "C",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [C] | [C] |

{section: Verse 1}
Just about a…
| [C] | [G] | [C] | [C] |
Seekin'…
| [C] | [F] | [G] | [G] |
Things…
| [C] | [C] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
Oh Lord…
| [F] | [C] | [G] | [C] |

{section: Verse 2}
Rode in on…
| [C] | [G] | [C] | [C] |
I…
| [C] | [F] | [G] | [G] |
Ran…
| [C] | [C] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
Oh Lord…
| [F] | [C] | [G] | [C] |

{section: Solo}
| [C] | [G] | [C] | [C] |
| [C] | [F] | [G] | [G] |
| [C] | [C] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |

{section: Verse 3}
The man from…
| [C] | [G] | [C] | [C] |
Somewhere…
| [C] | [F] | [G] | [G] |
I…
| [C] | [C] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
Oh Lord…
| [F] | [C] | [G] | [C] |

{section: Verse 4}
If I only…
| [C] | [G] | [C] | [C] |
And…
| [C] | [F] | [G] | [G] |
You…
| [C] | [C] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |

{section: Chorus}
Oh Lord…
| [F] | [C] | [G] | [C] |

{section: Outro}
| [F] | [C] | [G] | [C] |
| [C] |`,
  },
  {
    title: "Tangled Up in Blue",
    artist: "Bob Dylan",
    key: "A",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Intro}
| [A] | [G] | [A] | [G] |

{section: Verse 1}
Early one mornin'…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 2}
She was married…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 3}
I had a…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 4}
She was workin'…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 5}
She lit a…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 6}
I lived with…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Verse 7}
So now I'm…
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |
| [E] | [F#m] | [A] | [D] |
| [E] | [F#m] | [A] | [D] |
| [E] | [E] | [A] | [G] |
| [A] | [G] |

{section: Outro}
| [A] | [G] | [A] | [G] |
| [A] | [G] | [A] | [G] |`,
  },
  {
    title: "Forever Young",
    artist: "Bob Dylan",
    key: "G",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] |

{section: Verse 1}
May God bless…
| [G] | [G] | [Bm] | [Bm] |
May…
| [C] | [C] | [G] | [G] |
May…
| [G] | [G] | [Bm] | [Bm] |
And…
| [C] | [C] | [D] | [D] |

{section: Chorus}
Forever young…
| [Em] | [Em] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [G] | [G] |

{section: Verse 2}
May you grow…
| [G] | [G] | [Bm] | [Bm] |
May…
| [C] | [C] | [G] | [G] |
May…
| [G] | [G] | [Bm] | [Bm] |
And…
| [C] | [C] | [D] | [D] |

{section: Chorus}
Forever young…
| [Em] | [Em] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [G] | [G] |

{section: Verse 3}
May your hands…
| [G] | [G] | [Bm] | [Bm] |
May…
| [C] | [C] | [G] | [G] |
May…
| [G] | [G] | [Bm] | [Bm] |
When…
| [C] | [C] | [D] | [D] |

{section: Chorus}
Forever young…
| [Em] | [Em] | [C] | [C] |
| [G] | [G] | [D] | [D] |
| [G] | [G] |

{section: Outro}
| [G] | [G] |`,
  },
  {
    title: "Lay Lady Lay",
    artist: "Bob Dylan",
    key: "A",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Verse 1}
Lay lady lay…
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Verse 2}
Whatever colors you…
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Bridge}
Why wait any…
| [E] | [F#m] | [A] | [A] |
| [E] | [F#m] | [A] | [A] |

{section: Verse 3}
Lay lady lay…
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Verse 4}
Stay lady stay…
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Bridge}
Why wait any…
| [E] | [F#m] | [A] | [A] |
| [E] | [F#m] | [A] | [A] |

{section: Verse 5}
Lay lady lay…
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |

{section: Outro}
| [A] | [C#m] | [G] | [Bm] |
| [A] | [C#m] | [G] | [Bm] |`,
  },
  {
    title: "You Can Call Me Al",
    artist: "Paul Simon",
    key: "F",
    capo: 0,
    bpm: 128,
    body: `{time: 4/4}
{section: Intro}
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Verse 1}
A man walks…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Chorus}
If you'll be…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Interlude}
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Verse 2}
A man walks…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Chorus}
If you'll be…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Interlude}
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Verse 3}
A man walks…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Chorus}
If you'll be…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Solo}
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Chorus}
If you'll be…
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |

{section: Outro}
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |
| [F] | [C] | [Bb] | [C] |`,
  },
  {
    title: "Me and Julio Down by the Schoolyard",
    artist: "Paul Simon",
    key: "A",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [D] | [A] |

{section: Verse 1}
The mama pajama…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [E] | [A] |

{section: Chorus}
Well I'm…
| [D] | [E] | [A] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Verse 2}
Now the mama…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [E] | [A] |

{section: Chorus}
Well I'm…
| [D] | [E] | [A] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Solo}
| [A] | [A] | [D] | [A] |
| [A] | [A] | [E] | [A] |

{section: Verse 3}
In a couple…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [E] | [A] |

{section: Chorus}
Well I'm…
| [D] | [E] | [A] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [D] | [A] |`,
  },
  {
    title: "Dance Me to the End of Love",
    artist: "Leonard Cohen",
    key: "Em",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |

{section: Verse 1}
Dance me to…
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |
| [D] | [D] | [G] | [G] |
| [B7] | [B7] | [Em] | [Em] |

{section: Refrain}
Dance me to…
| [Am] | [Am] | [B7] | [B7] |
| [Em] | [Em] | [Em] | [Em] |

{section: Verse 2}
Oh let me…
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |
| [D] | [D] | [G] | [G] |
| [B7] | [B7] | [Em] | [Em] |

{section: Refrain}
Dance me to…
| [Am] | [Am] | [B7] | [B7] |
| [Em] | [Em] | [Em] | [Em] |

{section: Interlude}
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |

{section: Verse 3}
Dance me to…
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |
| [D] | [D] | [G] | [G] |
| [B7] | [B7] | [Em] | [Em] |

{section: Refrain}
Dance me to…
| [Am] | [Am] | [B7] | [B7] |
| [Em] | [Em] | [Em] | [Em] |

{section: Verse 4}
Dance me to…
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |
| [D] | [D] | [G] | [G] |
| [B7] | [B7] | [Em] | [Em] |

{section: Refrain}
Dance me to…
| [Am] | [Am] | [B7] | [B7] |
| [Em] | [Em] | [Em] | [Em] |

{section: Outro}
| [Em] | [Em] | [Am] | [Am] |
| [B7] | [B7] | [Em] | [Em] |`,
  },
  {
    title: "Everybody Knows",
    artist: "Leonard Cohen",
    key: "Em",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [Em] | [Am] | [Am] |

{section: Verse 1}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Chorus}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Verse 2}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Chorus}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Verse 3}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Chorus}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Verse 4}
And everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [Em] | [B7] | [B7] |
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Chorus}
Everybody knows…
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |

{section: Outro}
| [Em] | [Em] | [Am] | [Am] |
| [Em] | [B7] | [Em] | [Em] |`,
  },
  {
    title: "Morning Has Broken",
    artist: "Cat Stevens",
    key: "C",
    capo: 0,
    bpm: 120,
    body: `{time: 3/4}
{section: Intro}
| [C] | [F] | [G] | [E] |
| [Am] | [D7] | [G] | [G] |

{section: Verse 1}
Morning has broken…
| [C] | [Dm] [G] | [F] | [C] |
Blackbird…
| [C] [Em] | [Am] | [D] | [G] |
Praise…
| [C] | [F] | [C] | [Am] |
Praise…
| [D] | [G] | [C] | [F] [G] |
| [C] | [C] |

{section: Verse 2}
Sweet the rain's…
| [C] | [Dm] [G] | [F] | [C] |
Like…
| [C] [Em] | [Am] | [D] | [G] |
Praise…
| [C] | [F] | [C] | [Am] |
Sprung…
| [D] | [G] | [C] | [F] [G] |
| [C] | [C] |

{section: Interlude}
| [C] | [F] | [G] | [E] |
| [Am] | [D7] | [G] | [G] |

{section: Verse 3}
Mine is the…
| [C] | [Dm] [G] | [F] | [C] |
Born…
| [C] [Em] | [Am] | [D] | [G] |
Praise…
| [C] | [F] | [C] | [Am] |
God's…
| [D] | [G] | [C] | [F] [G] |
| [C] | [C] |

{section: Interlude}
| [C] | [F] | [G] | [E] |
| [Am] | [D7] | [G] | [G] |

{section: Verse 4}
Morning has broken…
| [C] | [Dm] [G] | [F] | [C] |
Blackbird…
| [C] [Em] | [Am] | [D] | [G] |
Praise…
| [C] | [F] | [C] | [Am] |
Praise…
| [D] | [G] | [C] | [F] [G] |
| [C] | [C] |

{section: Outro}
| [C] | [F] | [G7] | [C] |`,
  },
  {
    title: "Born in the U.S.A.",
    artist: "Bruce Springsteen",
    key: "B",
    capo: 0,
    bpm: 122,
    body: `{time: 4/4}
{section: Intro}
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 1}
Born down in…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Chorus}
Born in the…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 2}
Got in a…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Chorus}
Born in the…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 3}
Come back home…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 4}
Had a brother…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Instrumental}
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Verse 5}
Down in the…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Chorus}
Born in the…
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |

{section: Outro}
| [B] | [B] | [E] | [E] |
| [B] | [B] | [E] | [E] |`,
  },
  {
    title: "Hungry Heart",
    artist: "Bruce Springsteen",
    key: "C",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Am] | [Dm] | [G] |

{section: Verse 1}
Got a wife…
| [C] | [Am] | [Dm] | [G] |
| [C] | [Am] | [Dm] | [G] |

{section: Chorus}
Everybody's got a…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Verse 2}
I met her…
| [C] | [Am] | [Dm] | [G] |
| [C] | [Am] | [Dm] | [G] |

{section: Chorus}
Everybody's got a…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Solo}
| [C] | [Am] | [Dm] | [G] |
| [C] | [Am] | [Dm] | [G] |

{section: Verse 3}
Everybody needs a…
| [C] | [Am] | [Dm] | [G] |
| [C] | [Am] | [Dm] | [G] |

{section: Chorus}
Everybody's got a…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Chorus}
Everybody's got a…
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [C] |

{section: Outro}
| [C] | [Am] | [Dm] | [G] |
| [C] | [C] |`,
  },
  {
    title: "Glory Days",
    artist: "Bruce Springsteen",
    key: "A",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Verse 1}
I had a…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Chorus}
Glory days…
| [A] | [A] | [D] | [D] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [D] | [D] |
| [A] | [E] | [A] | [A] |

{section: Verse 2}
Saw her the…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Chorus}
Glory days…
| [A] | [A] | [D] | [D] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [D] | [D] |
| [A] | [E] | [A] | [A] |

{section: Instrumental}
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Verse 3}
Think I'm going…
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |

{section: Chorus}
Glory days…
| [A] | [A] | [D] | [D] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [D] | [D] |
| [A] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [D] | [A] |
| [A] | [A] | [D] | [A] |`,
  },
  {
    title: "Mary Jane's Last Dance",
    artist: "Tom Petty",
    key: "Am",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Verse 1}
She grew up…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Chorus}
Oh my my…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Verse 2}
Well I don't…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Chorus}
Oh my my…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Solo}
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Verse 3}
There's pigeons down…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Chorus}
Oh my my…
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |

{section: Outro}
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |
| [Am] | [G] | [D] | [Am] |`,
  },
  {
    title: "American Girl",
    artist: "Tom Petty",
    key: "D",
    capo: 0,
    bpm: 114,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |

{section: Verse 1}
Well she was…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
Oh yeah alright…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Verse 2}
Well it was…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
Oh yeah alright…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Solo}
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Verse 3}
God it's so…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
Oh yeah alright…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Outro}
| [D] | [D] | [D] | [D] |`,
  },
  {
    title: "Beautiful Day",
    artist: "U2",
    key: "A",
    capo: 0,
    bpm: 136,
    body: `{time: 4/4}
{section: Intro}
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Verse 1}
The heart is…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Chorus}
It's a beautiful…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Verse 2}
You thought you'd…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Chorus}
It's a beautiful…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Bridge}
Touch me…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Chorus}
It's a beautiful…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Bridge 2}
See the world…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Chorus}
It's a beautiful…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |

{section: Tag}
What you don't…
| [A] | [Bm] | [D] | [A] |
| [A] | [Bm] | [D] | [A] |`,
  },
  {
    title: "Sunday Bloody Sunday",
    artist: "U2",
    key: "Bm",
    capo: 0,
    bpm: 103,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Verse 1}
I can't believe…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Chorus}
How long…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Refrain}
Sunday bloody Sunday…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Verse 2}
Broken bottles under…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Refrain}
Sunday bloody Sunday…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Bridge}
And the battle's…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Refrain}
Sunday bloody Sunday…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Verse 3}
Wipe the tears…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Refrain}
Sunday bloody Sunday…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |

{section: Tag}
The real battle…
| [Bm] | [D] | [G] | [G] |
| [Bm] | [D] | [G] | [G] |`,
  },
  {
    title: "Pride (In the Name of Love)",
    artist: "U2",
    key: "B",
    capo: 0,
    bpm: 106,
    body: `{time: 4/4}
{section: Intro}
| [B] | [B] | [E] | [E] |
| [A] | [A] | [E] | [E] |

{section: Verse 1}
One man come…
| [B] | [B] |
One…
| [E] | [E] |
One…
| [A] | [A] |
One…
| [E] | [E] |

{section: Chorus}
In the name…
| [B] | [B] |
What…
| [E] | [E] |
In…
| [A] | [A] |
What…
| [E] | [E] |

{section: Verse 2}
One man caught…
| [B] | [B] |
One…
| [E] | [E] |
One…
| [A] | [A] |
One…
| [E] | [E] |

{section: Chorus}
In the name…
| [B] | [B] |
What…
| [E] | [E] |
In…
| [A] | [A] |
What…
| [E] | [E] |

{section: Solo}
| [B] | [B] | [E] | [E] |
| [A] | [A] | [E] | [E] |

{section: Verse 3}
Early morning…
| [B] | [B] |
Shot…
| [E] | [E] |
Free…
| [A] | [A] |
They…
| [E] | [E] |

{section: Chorus}
In the name…
| [B] | [B] |
What…
| [E] | [E] |
In…
| [A] | [A] |
What…
| [E] | [E] |
In…
| [B] | [B] |
What…
| [E] | [E] |
In…
| [A] | [A] |
What…
| [E] | [E] |

{section: Outro}
| [B] | [B] | [E] | [E] |
| [A] | [A] | [E] | [E] |`,
  },
  {
    title: "Man on the Moon",
    artist: "R.E.M.",
    key: "C",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [C] | [D] | [C] | [D] |

{section: Verse 1}
Mott the Hoople…
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |

{section: Pre-chorus}
Now Andy did…
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [C] | [D] |

{section: Chorus}
If you believed…
| [G] | [Am] | [C] | [D] |
| [G] | [Am] | [C] | [D] |

{section: Verse 2}
Here's a little…
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |

{section: Pre-chorus}
Now Andy did…
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [C] | [D] |

{section: Chorus}
If you believed…
| [G] | [Am] | [C] | [D] |
| [G] | [Am] | [C] | [D] |

{section: Verse 3}
Here's a truck…
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |
| [C] | [D] | [C] | [D] |

{section: Pre-chorus}
Now Andy did…
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [C] | [D] |

{section: Chorus}
If you believed…
| [G] | [Am] | [C] | [D] |
| [G] | [Am] | [C] | [D] |

{section: Chorus}
If you believed…
| [G] | [Am] | [C] | [D] |
| [G] | [Am] | [C] | [D] |

{section: Outro}
| [C] | [D] | [C] | [D] |`,
  },
  {
    title: "It's My Life",
    artist: "Bon Jovi",
    key: "Am",
    capo: 3,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [F] | [G] |
| [Am] | [Am] | [F] | [G] |

{section: Verse 1}
This ain't a…
| [Am] | [Am] | [F] | [G] |
| [Am] | [Am] | [F] | [G] |

{section: Chorus}
It's my life…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 2}
This is for…
| [Am] | [Am] | [F] | [G] |
| [Am] | [Am] | [F] | [G] |

{section: Chorus}
It's my life…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Bridge}
Better stand tall…
| [F] | [G] | [Am] | [Am] |
| [F] | [G] | [E] | [E] |

{section: Solo}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
It's my life…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Outro}
| [Am] | [F] | [C] | [G] |
| [Am] |`,
  },
  {
    title: "You Give Love a Bad Name",
    artist: "Bon Jovi",
    key: "Am",
    capo: 3,
    bpm: 122,
    body: `{time: 4/4}
{section: Chorus}
Shot through the…
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |

{section: Intro}
| [Am] | [Am] | [G] | [Am] |

{section: Verse 1}
An angel's smile…
| [Am] | [Am] | [Am] | [Am] |
| [G] | [G] | [Am] | [Am] |

{section: Pre-chorus}
Oh you're a…
| [F] | [G] | [Am] | [Am] |
| [F] | [G] | [E] | [E] |

{section: Chorus}
Shot through the…
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |

{section: Verse 2}
Paint your smile…
| [Am] | [Am] | [Am] | [Am] |
| [G] | [G] | [Am] | [Am] |

{section: Pre-chorus}
Oh you're a…
| [F] | [G] | [Am] | [Am] |
| [F] | [G] | [E] | [E] |

{section: Chorus}
Shot through the…
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |

{section: Solo}
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |

{section: Chorus}
Shot through the…
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |

{section: Outro}
| [Am] | [F] | [G] | [Am] |
| [Am] | [F] | [G] | [Am] |`,
  },
  {
    title: "Just the Two of Us",
    artist: "Bill Withers",
    key: "Em",
    capo: 1,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Verse 1}
I see the…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Chorus}
Just the two…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Verse 2}
We look for…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Chorus}
Just the two…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Solo}
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Verse 3}
I hear the…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Chorus}
Just the two…
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |

{section: Outro}
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |
| [Cmaj7] | [B7] | [Em] | [Dm7] [G7] |`,
  },
  {
    title: "Layla",
    artist: "Eric Clapton",
    key: "Dm",
    capo: 0,
    bpm: 115,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |

{section: Verse 1}
What'll you do…
| [C#m] | [G#7] | [C#m] | [C#m] |
And…
| [D] | [E] | [F#m] | [F#m] |
You've…
| [C#m] | [G#7] | [C#m] | [C#m] |
You…
| [D] | [E] | [D] | [E] |

{section: Chorus}
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |

{section: Verse 2}
Tried to give…
| [C#m] | [G#7] | [C#m] | [C#m] |
When…
| [D] | [E] | [F#m] | [F#m] |
Like…
| [C#m] | [G#7] | [C#m] | [C#m] |
Turned…
| [D] | [E] | [D] | [E] |

{section: Chorus}
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |

{section: Verse 3}
Let's make the…
| [C#m] | [G#7] | [C#m] | [C#m] |
Before…
| [D] | [E] | [F#m] | [F#m] |
Please…
| [C#m] | [G#7] | [C#m] | [C#m] |
And…
| [D] | [E] | [D] | [E] |

{section: Chorus}
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
Layla…
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |

{section: Solo}
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |

{section: Outro}
| [Dm] | [Bb] | [C] | [Dm] |
| [Dm] | [Bb] | [C] | [Dm] |`,
  },
  {
    title: "Cocaine",
    artist: "Eric Clapton",
    key: "E",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
If you wanna…
| [E] | [E] | [E] | [E] |
If…
| [E] | [E] | [E] | [E] |

{section: Chorus}
She don't lie…
| [D] | [C] | [B] | [B] |

{section: Interlude}
| [E] | [E] | [E] | [E] |

{section: Verse 2}
If you got…
| [E] | [E] | [E] | [E] |
When…
| [E] | [E] | [E] | [E] |

{section: Chorus}
She don't lie…
| [D] | [C] | [B] | [B] |

{section: Solo}
| [E] | [E] | [E] | [E] |
| [E] | [E] | [E] | [E] |

{section: Verse 3}
If your day…
| [E] | [E] | [E] | [E] |
Don't…
| [E] | [E] | [E] | [E] |

{section: Chorus}
She don't lie…
| [D] | [C] | [B] | [B] |

{section: Outro}
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Lay Down Sally",
    artist: "Eric Clapton",
    key: "A",
    capo: 0,
    bpm: 101,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Verse 1}
There is nothing…
| [A] | [A] | [A] | [A] |
I…
| [D] | [D] | [A] | [A] |
And…
| [E] | [E] | [A] | [A] |

{section: Chorus}
Lay down Sally…
| [A] | [A] | [D] | [D] |
Don't…
| [A] | [A] | [E] | [E] |
Lay…
| [A] | [A] | [D] | [D] |
I've…
| [A] | [E] | [A] | [A] |

{section: Verse 2}
The sun ain't…
| [A] | [A] | [A] | [A] |
Underneath…
| [D] | [D] | [A] | [A] |
And…
| [E] | [E] | [A] | [A] |

{section: Chorus}
Lay down Sally…
| [A] | [A] | [D] | [D] |
Don't…
| [A] | [A] | [E] | [E] |
Lay…
| [A] | [A] | [D] | [D] |
I've…
| [A] | [E] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 3}
I long to…
| [A] | [A] | [A] | [A] |
So…
| [D] | [D] | [A] | [A] |
And…
| [E] | [E] | [A] | [A] |

{section: Chorus}
Lay down Sally…
| [A] | [A] | [D] | [D] |
Don't…
| [A] | [A] | [E] | [E] |
Lay…
| [A] | [A] | [D] | [D] |
I've…
| [A] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [A] | [A] |`,
  },
  {
    title: "Before You Accuse Me",
    artist: "Eric Clapton",
    key: "E",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 1}
Before you accuse…
| [E7] | [A7] | [E7] | [E7] |
Before…
| [A7] | [A7] | [E7] | [E7] |
You…
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 2}
I called your…
| [E7] | [A7] | [E7] | [E7] |
I…
| [A7] | [A7] | [E7] | [E7] |
Your…
| [B7] | [A7] | [E7] | [B7] |

{section: Solo}
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 3}
Come on back…
| [E7] | [A7] | [E7] | [E7] |
Come…
| [A7] | [A7] | [E7] | [E7] |
If…
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 4}
Before you accuse…
| [E7] | [A7] | [E7] | [E7] |
Before…
| [A7] | [A7] | [E7] | [E7] |
You…
| [B7] | [A7] | [E7] | [B7] |

{section: Solo}
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Outro}
| [E7] | [E7] | [B7] | [E7] |`,
  },
  {
    title: "Nobody Knows You When You're Down and Out",
    artist: "Eric Clapton",
    key: "C",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [D7] | [G7] | [C] | [G7] |

{section: Verse 1}
Once I lived…
| [C] | [E7] | [A7] | [A7] |
| [Dm] | [A7] | [Dm] | [Dm] |
| [F] | [F#dim] | [C] | [A7] |
| [D7] | [G7] | [C] | [G7] |

{section: Verse 2}
Then I began…
| [C] | [E7] | [A7] | [A7] |
| [Dm] | [A7] | [Dm] | [Dm] |
| [F] | [F#dim] | [C] | [A7] |
| [D7] | [G7] | [C] | [G7] |

{section: Solo}
| [C] | [E7] | [A7] | [A7] |
| [Dm] | [A7] | [Dm] | [Dm] |
| [F] | [F#dim] | [C] | [A7] |
| [D7] | [G7] | [C] | [G7] |

{section: Verse 3}
If I ever…
| [C] | [E7] | [A7] | [A7] |
| [Dm] | [A7] | [Dm] | [Dm] |
| [F] | [F#dim] | [C] | [A7] |
| [D7] | [G7] | [C] | [G7] |

{section: Solo}
| [C] | [E7] | [A7] | [A7] |
| [Dm] | [A7] | [Dm] | [Dm] |
| [F] | [F#dim] | [C] | [A7] |
| [D7] | [G7] | [C] | [G7] |

{section: Outro}
| [D7] | [G7] | [C] | [C] |`,
  },
  {
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    key: "Fm",
    capo: 0,
    bpm: 117,
    body: `{time: 4/4}
{section: Intro}
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Verse 1}
Load up on…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Pre-chorus}
Hello hello hello…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Chorus}
With the lights…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Interlude}
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Verse 2}
I'm worse at…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Pre-chorus}
Hello hello hello…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Chorus}
With the lights…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Solo}
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Verse 3}
And I forget…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Pre-chorus}
Hello hello hello…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Chorus}
With the lights…
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |

{section: Outro}
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] [Bb] | [Ab] [Db] | [F] [Bb] | [Ab] [Db] |
| [F] |`,
  },
  {
    title: "Lithium",
    artist: "Nirvana",
    key: "D",
    capo: 0,
    bpm: 123,
    body: `{time: 4/4}
{section: Intro}
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |

{section: Verse 1}
I'm so happy…
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |

{section: Chorus}
Yeah yeah yeah…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Verse 2}
I'm so lonely…
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |

{section: Chorus}
Yeah yeah yeah…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Bridge}
I like it…
| [A] | [C] | [A] | [C] |
| [A] | [C] | [A] | [C] |

{section: Verse 3}
I'm so horny…
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |
| [D] [F#] | [Bm] [G] | [Bb] [C] | [A] [C] |

{section: Chorus}
Yeah yeah yeah…
| [D] | [A] | [Bm] | [G] |
| [D] | [A] | [Bm] | [G] |

{section: Outro}
| [D] |`,
  },
  {
    title: "Something in the Way",
    artist: "Nirvana",
    key: "F#m",
    capo: 0,
    bpm: 105,
    body: `{time: 4/4}
{section: Intro}
| [F#m] | [D] | [F#m] | [D] |

{section: Verse 1}
Underneath the bridge…
| [F#m] | [D] | [F#m] | [D] |
| [F#m] | [D] | [F#m] | [D] |

{section: Chorus}
Something in the…
| [F#m] | [D] | [F#m] | [D] |
| [F#m] | [D] | [F#m] | [D] |

{section: Verse 2}
It's okay to…
| [F#m] | [D] | [F#m] | [D] |
| [F#m] | [D] | [F#m] | [D] |

{section: Chorus}
Something in the…
| [F#m] | [D] | [F#m] | [D] |
| [F#m] | [D] | [F#m] | [D] |

{section: Chorus}
Something in the…
| [F#m] | [D] | [F#m] | [D] |
| [F#m] | [D] | [F#m] | [D] |

{section: Outro}
| [F#m] | [D] | [F#m] | [D] |
| [F#m] |`,
  },
  {
    title: "Alive",
    artist: "Pearl Jam",
    key: "A",
    capo: 0,
    bpm: 77,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Verse 1}
Son she said…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
Oh I oh…
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |

{section: Verse 2}
While she walks…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
Oh I oh…
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |

{section: Verse 3}
Is something wrong…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
Oh I oh…
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |

{section: Solo}
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |

{section: Outro}
| [C] | [G] | [D] | [A] |`,
  },
  {
    title: "American Idiot",
    artist: "Green Day",
    key: "Ab",
    capo: 0,
    bpm: 186,
    body: `{time: 4/4}
{section: Intro}
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] | [Db] | [Ab] | [Eb] |

{section: Verse 1}
Don't wanna be…
| [Ab] | [Db] |
Don't…
| [Ab] | [Eb] |
And…
| [Ab] | [Db] |
The…
| [Ab] | [Eb] |

{section: Chorus}
Welcome to a…
| [Db] | [Ab] | [Eb] | [Ab] |
All…
| [Db] | [Ab] | [Eb] | [Ab] |
Where…
| [Db] | [Ab] | [Eb] | [Eb] |
Television…
| [Db] | [Ab] | [Eb] | [Ab] |
We're…
| [Db] | [Ab] | [Eb] | [Ab] |
For…
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Verse 2}
Well maybe I'm…
| [Ab] | [Db] |
I'm…
| [Ab] | [Eb] |
Now…
| [Ab] | [Db] |
And…
| [Ab] | [Eb] |

{section: Chorus}
Welcome to a…
| [Db] | [Ab] | [Eb] | [Ab] |
All…
| [Db] | [Ab] | [Eb] | [Ab] |
Where…
| [Db] | [Ab] | [Eb] | [Eb] |
Television…
| [Db] | [Ab] | [Eb] | [Ab] |
We're…
| [Db] | [Ab] | [Eb] | [Ab] |
For…
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Solo}
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] | [Db] | [Ab] | [Eb] |

{section: Verse 3}
Don't wanna be…
| [Ab] | [Db] |
Don't…
| [Ab] | [Eb] |
And…
| [Ab] | [Db] |
The…
| [Ab] | [Eb] |

{section: Chorus}
Welcome to a…
| [Db] | [Ab] | [Eb] | [Ab] |
All…
| [Db] | [Ab] | [Eb] | [Ab] |
Where…
| [Db] | [Ab] | [Eb] | [Eb] |
Television…
| [Db] | [Ab] | [Eb] | [Ab] |
We're…
| [Db] | [Ab] | [Eb] | [Ab] |
For…
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Outro}
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] | [Db] | [Ab] | [Eb] |
| [Ab] |`,
  },
  {
    title: "21 Guns",
    artist: "Green Day",
    key: "Em",
    capo: 1,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [C] | [G] | [D] |

{section: Verse 1}
Do you know…
| [Em] | [C] |
When…
| [G] | [D] |
Does…
| [Em] | [C] |
And…
| [G] | [D] |
Does…
| [Em] | [C] |
And…
| [G] | [D] |
Did…
| [C] | [C] |
You're…
| [D] | [D] |

{section: Chorus}
One, 21 guns…
| [C] | [D] |
Lay…
| [G] | [Em] |
Give…
| [C] | [D] |
One…
| [G] | [Em] |
Throw…
| [C] | [D] |
You…
| [G] | [G] |

{section: Verse 2}
When you're at…
| [Em] | [C] |
And…
| [G] | [D] |
And…
| [Em] | [C] |
When…
| [G] | [D] |
Your…
| [Em] | [C] |
And…
| [G] | [D] |
Nothing's…
| [C] | [C] |
You're…
| [D] | [D] |

{section: Chorus}
One, 21 guns…
| [C] | [D] |
Lay…
| [G] | [Em] |
Give…
| [C] | [D] |
One…
| [G] | [Em] |
Throw…
| [C] | [D] |
You…
| [G] | [G] |

{section: Bridge}
Did you try…
| [Am] | [C] |
When…
| [G] | [D] |
Did…
| [Am] | [C] |
Like…
| [G] | [D] |

{section: Solo}
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Verse 3}
When it's time…
| [Em] | [C] | [G] | [D] |
And…
| [Em] | [C] | [G] | [D] |
Something…
| [Em] | [C] | [G] | [D] |
You're…
| [C] | [C] | [D] | [D] |

{section: Chorus}
One, 21 guns…
| [C] | [D] |
Lay…
| [G] | [Em] |
Give…
| [C] | [D] |
One…
| [G] | [Em] |
Throw…
| [C] | [D] |
You…
| [G] | [G] |

{section: Chorus}
One, 21 guns…
| [C] | [D] |
Lay…
| [G] | [Em] |
Give…
| [C] | [D] |
One…
| [G] | [Em] |
Throw…
| [C] | [D] |
You…
| [G] | [G] |

{section: Outro}
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "When I Come Around",
    artist: "Green Day",
    key: "G",
    capo: 0,
    bpm: 98,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Verse 1}
I heard you…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
No time to…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Verse 2}
I heard it…
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
No time to…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Solo}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |

{section: Chorus}
No time to…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Outro}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] |`,
  },
  {
    title: "Holiday",
    artist: "Green Day",
    key: "Fm",
    capo: 0,
    bpm: 146,
    body: `{time: 4/4}
{section: Intro}
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Verse 1}
Hear the sound…
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Chorus}
I beg to…
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Verse 2}
Hear the drum…
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Chorus}
I beg to…
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Solo}
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Bridge}
The representative from…
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Verse 3}
Can I get…
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |

{section: Chorus}
I beg to…
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Fm] |
| [Db] | [Ab] | [Eb] | [Eb] |

{section: Outro}
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] | [Db] | [Ab] | [Eb] |
| [Fm] |`,
  },
  {
    title: "Dani California",
    artist: "Red Hot Chili Peppers",
    key: "Am",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [G] | [Dm] | [Am] |

{section: Verse 1}
Gettin' born in…
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |

{section: Chorus}
California, rest in…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Verse 2}
She's a lover…
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |

{section: Chorus}
California, rest in…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Verse 3}
Gettin' down to…
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |

{section: Chorus}
California, rest in…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Bridge}
Who knew the…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Chorus}
California, rest in…
| [F] | [C] | [Dm] | [Am] |
| [F] | [C] | [Dm] | [Am] |

{section: Outro}
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |
| [Am] | [G] | [Dm] | [Am] |`,
  },
  {
    title: "Blank Space",
    artist: "Taylor Swift",
    key: "C",
    capo: 5,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
Nice to meet…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |

{section: Pre-chorus}
So it's gonna…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Chorus}
Got a long…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Verse 2}
Cherry lips, crystal…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C] | [C] |

{section: Pre-chorus}
So it's gonna…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Chorus}
Got a long…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Bridge}
Boys only want…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Chorus}
Got a long…
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |
| [C] | [Em] | [Am] | [F] |

{section: Outro}
| [C] |`,
  },
  {
    title: "Shake It Off",
    artist: "Taylor Swift",
    key: "G",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [C] | [G] | [G] |

{section: Verse 1}
I stay out…
| [Am] | [C] late |
Got…
| [G] | [G] |
That's…
| [Am] | [C] say |
That's…
| [G] | [G] |
I…
| [Am] | [C] dates |
But…
| [G] | [G] |
At…
| [Am] | [C] say |
That's…
| [G] | [G] |

{section: Pre-chorus}
But I keep…
| [Am] | [C] cruising |
Can't…
| [G] | [G] |
It's…
| [Am] | [C] music |
Saying…
| [G] | [G] |

{section: Chorus}
'Cause the players…
| [Am] | [C] play |
And…
| [G] | [G] |
Baby…
| [Am] | [C] shake |
Shake…
| [G] | [G] |
Heartbreakers…
| [Am] | [C] break |
And…
| [G] | [G] |
Baby…
| [Am] | [C] shake |
Shake…
| [G] | [G] |

{section: Verse 2}
I never miss…
| [Am] | [C] beat |
I'm…
| [G] | [G] |
And…
| [Am] | [C] see |
That's…
| [G] | [G] |
I'm…
| [Am] | [C] own |
I…
| [G] | [G] |
And…
| [Am] | [C] know |
That's…
| [G] | [G] |

{section: Pre-chorus}
But I keep…
| [Am] | [C] |
Can't…
| [G] | [G] |
It's…
| [Am] | [C] |
Saying…
| [G] | [G] |

{section: Chorus}
'Cause the players…
| [Am] | [C] play |
And…
| [G] | [G] |
Baby…
| [Am] | [C] shake |
Shake…
| [G] | [G] |
Heartbreakers…
| [Am] | [C] break |
And…
| [G] | [G] |
Baby…
| [Am] | [C] shake |
Shake…
| [G] | [G] |

{section: Bridge}
Hey, hey, hey…
| [Am] | [C] |
Just…
| [G] | [G] |
And…
| [Am] | [C] |
You…
| [G] | [G] |
My…
| [Am] | [C] |
She's…
| [G] | [G] |
And…
| [Am] | [C] |
Won't…
| [G] | [G] |

{section: Chorus}
'Cause the players…
| [Am] | [C] |
And…
| [G] | [G] |
Baby…
| [Am] | [C] |
Shake…
| [G] | [G] |
Heartbreakers…
| [Am] | [C] |
And…
| [G] | [G] |
Baby…
| [Am] | [C] |
Shake…
| [G] | [G] |

{section: Outro}
| [Am] | [C] | [G] | [G] |`,
  },
  {
    title: "Make You Feel My Love",
    artist: "Adele",
    key: "C",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G/B] | [Bb] | [F/A] |

{section: Verse 1}
When the rain…
| [C] | [G/B] |
And…
| [Bb] | [F/A] |
I…
| [Fm] | [C] |
To…
| [D7] | [G7] |

{section: Verse 2}
When the evening…
| [C] | [G/B] |
And…
| [Bb] | [F/A] |
I…
| [Fm] | [C] |
To…
| [D7] | [G7] |

{section: Bridge}
I know you…
| [F] | [Em] |
But…
| [Am] | [C] |
I've…
| [D7] | [D7] |
No…
| [G7] | [G7] |

{section: Verse 3}
I'd go hungry…
| [C] | [G/B] |
I'd…
| [Bb] | [F/A] |
No…
| [Fm] | [C] |
To…
| [D7] | [G7] |

{section: Bridge}
The storms are…
| [F] | [Em] |
And…
| [Am] | [C] |
The…
| [D7] | [D7] |
You…
| [G7] | [G7] |

{section: Verse 4}
I could make…
| [C] | [G/B] |
Nothing…
| [Bb] | [F/A] |
Go…
| [Fm] | [C] |
To…
| [D7] | [G7] |

{section: Outro}
| [C] | [G/B] | [Bb] | [F/A] |
| [Fm] | [C] | [D7] [G7] | [C] |`,
  },
  {
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    key: "Dm",
    capo: 0,
    bpm: 95,
    body: `{time: 4/4}
{section: Intro}
| [Dm] | [Am] | [C] | [G] |

{section: Verse 1}
Tastes like strawberries…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Chorus}
Watermelon sugar high…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Verse 2}
Strawberries on a…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Chorus}
Watermelon sugar high…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Bridge}
I just wanna…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Chorus}
Watermelon sugar high…
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |

{section: Outro}
| [Dm] | [Am] | [C] | [G] |
| [Dm] | [Am] | [C] | [G] |
| [Dm] |`,
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    key: "G",
    capo: 2,
    bpm: 174,
    body: `{time: 4/4}
{section: Intro}
| [C] | [D] | [Bm] | [Em] |
| [C] | [D] | [Bm] | [Em] |

{section: Verse 1}
Holdin' me back…
| [C] | [D] |
Gravity's…
| [Bm] | [Em] |
I…
| [C] | [D] |
Why…
| [Bm] | [Em] |
Nothin'…
| [C] | [D] |
When…
| [Bm] | [Em] |
Seems…
| [C] | [D] |
And…
| [Bm] | [Em] |

{section: Chorus}
In this world…
| [C] | [D] |
You…
| [Bm] | [Em] |
In…
| [C] | [D] |
You…
| [Bm] | [Em] |
As…
| [C] | [D] | [Bm] | [Em] |
You…
| [C] | [D] | [Bm] | [Em] |

{section: Interlude}
| [C] | [D] | [Bm] | [Em] |
| [C] | [D] | [Bm] | [Em] |

{section: Verse 2}
Answer the phone…
| [C] | [D] |
Harry…
| [Bm] | [Em] |
Why…
| [C] | [D] |
What…
| [Bm] | [Em] |
Ringin'…
| [C] | [D] |
And…
| [Bm] | [Em] |
Your…
| [C] | [D] |
He…
| [Bm] | [Em] |

{section: Chorus}
In this world…
| [C] | [D] |
You…
| [Bm] | [Em] |
In…
| [C] | [D] |
You…
| [Bm] | [Em] |
As…
| [C] | [D] | [Bm] | [Em] |
You…
| [C] | [D] | [Bm] | [Em] |

{section: Bridge}
Go home, get…
| [C] | [D] | [Bm] | [Em] |
I…
| [C] | [D] | [Bm] | [Em] |
Leave…
| [C] | [D] | [Bm] | [Em] |
I…
| [C] | [D] | [Bm] | [Em] |

{section: Chorus}
In this world…
| [C] | [D] |
You…
| [Bm] | [Em] |
In…
| [C] | [D] |
You…
| [Bm] | [Em] |
As…
| [C] | [D] | [Bm] | [Em] |
You…
| [C] | [D] | [Bm] | [Em] |

{section: Outro}
| [C] | [D] | [Bm] | [Em] |
| [C] | [D] | [Bm] | [Em] |
| [C] |`,
  },
  {
    title: "Clocks",
    artist: "Coldplay",
    key: "D",
    capo: 1,
    bpm: 131,
    body: `{time: 4/4}
{section: Intro}
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |

{section: Verse 1}
The lights go…
| [D] | [Am] |
Tides…
| [Am] | [Em] |
Have…
| [D] | [Am] |
Oh…
| [Am] | [Em] |

{section: Pre-chorus}
Confusion never stops…
| [D] | [Am] |
The…
| [Am] | [Em] |
Gonna…
| [D] | [Am] |
I…
| [Am] | [Em] |

{section: Chorus}
Come out upon…
| [D] | [Am] |
Cursed…
| [Am] | [Em] |
Am…
| [D] | [Am] |
Or…
| [Am] | [Em] |

{section: Interlude}
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |

{section: Verse 2}
And nothing else…
| [D] | [Am] |
Oh…
| [Am] | [Em] |
And…
| [D] | [Am] |
You…
| [Am] | [Em] |

{section: Pre-chorus}
Confusion never stops…
| [D] | [Am] |
The…
| [Am] | [Em] |
Gonna…
| [D] | [Am] |
I…
| [Am] | [Em] |

{section: Chorus}
Come out upon…
| [D] | [Am] |
Cursed…
| [Am] | [Em] |
Am…
| [D] | [Am] |
Or…
| [Am] | [Em] |

{section: Interlude}
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |

{section: Bridge}
Home, home, where…
| [D] | [Am] | [Am] | [Em] |
Home…
| [D] | [Am] | [Am] | [Em] |
Home…
| [D] | [Am] | [Am] | [Em] |
Home…
| [D] | [Am] | [Am] | [Em] |

{section: Outro}
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |
| [D] | [Am] | [Am] | [Em] |
| [D] |`,
  },
  {
    title: "Paradise",
    artist: "Coldplay",
    key: "Em",
    capo: 1,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Verse 1}
When she was…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
Para-para-paradise…
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |

{section: Verse 2}
When she was…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
Para-para-paradise…
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |

{section: Interlude}
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Bridge}
So lying underneath…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
Para-para-paradise…
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |

{section: Outro}
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] |`,
  },
  {
    title: "Free Fallin'",
    artist: "John Mayer",
    key: "D",
    capo: 3,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Verse 1}
She's a good…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Verse 2}
It's a long…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Chorus}
And I'm free…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Verse 3}
All the vampires…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Verse 4}
And I'm gonna…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Chorus}
And I'm free…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Bridge}
I wanna glide…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Chorus}
And I'm free…
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |

{section: Outro}
| [D] [Dsus4] | [D] [Asus4] | [D] [Dsus4] | [D] [Asus4] |
| [D] |`,
  },
  {
    title: "Señorita",
    artist: "Shawn Mendes",
    key: "Am",
    capo: 0,
    bpm: 117,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Chorus}
I love it…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Verse 1}
Land in Miami…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Pre-chorus}
Sapphire moonlight, we…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Chorus}
I love it…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Verse 2}
Locked in the…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Pre-chorus}
It's true, la…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Chorus}
I love it…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Bridge}
All along I've…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Chorus}
I love it…
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |
| [Am] | [C] | [G] | [E] |

{section: Outro}
| [Am] | [C] | [G] | [E] |
| [Am] |`,
  },
  {
    title: "Umbrella",
    artist: "Rihanna",
    key: "G",
    capo: 0,
    bpm: 87,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [D] | [Em] |

{section: Verse 1}
You had my…
| [C] |
And…
| [G] |
Maybe…
| [D] |
But…
| [Em] |
Baby…
| [C] |
You…
| [G] |
And…
| [D] |
With…
| [Em] |

{section: Chorus}
Because when the…
| [C] | [G] |
Told…
| [D] | [Em] |
Said…
| [C] | [G] |
Took…
| [D] | [Em] |
Now…
| [C] | [G] |
Know…
| [D] | [Em] |
You…
| [C] | [G] |
You…
| [D] | [Em] |

{section: Verse 2}
These fancy things…
| [C] |
Will…
| [G] |
You're…
| [D] |
Here…
| [Em] |
When…
| [C] |
When…
| [G] |
If…
| [D] |
Together…
| [Em] |

{section: Chorus}
Because when the…
| [C] | [G] |
Told…
| [D] | [Em] |
Said…
| [C] | [G] |
Took…
| [D] | [Em] |
Now…
| [C] | [G] |
Know…
| [D] | [Em] |
You…
| [C] | [G] |
You…
| [D] | [Em] |

{section: Bridge}
You can run…
| [C] | [G] |
It's…
| [D] | [Em] |
Come…
| [C] |
There's…
| [G] |
So…
| [D] |
I'll…
| [Em] |

{section: Chorus}
Because when the…
| [C] | [G] |
Told…
| [D] | [Em] |
Said…
| [C] | [G] |
Took…
| [D] | [Em] |
Now…
| [C] | [G] |
Know…
| [D] | [Em] |
You…
| [C] | [G] |
You…
| [D] | [Em] |

{section: Outro}
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [Em] |
| [C] |`,
  },
  {
    title: "Love on the Brain",
    artist: "Rihanna",
    key: "G",
    capo: 0,
    bpm: 57,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Em] | [C] | [D] |

{section: Verse 1}
And you got…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Pre-chorus}
It beats me…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus}
Must be love…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Verse 2}
Baby keep loving…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Pre-chorus}
It beats me…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus}
Must be love…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Bridge}
What love at…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Chorus}
Must be love…
| [G] | [Em] | [C] | [D] |
| [G] | [Em] | [C] | [D] |

{section: Outro}
| [G] | [Em] | [C] | [D] |
| [G] |`,
  },
  {
    title: "If I Were a Boy",
    artist: "Beyoncé",
    key: "Em",
    capo: 0,
    bpm: 90,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [C] | [G] | [D] |

{section: Verse 1}
If I were…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Verse 2}
If I were…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
It's a little…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Verse 3}
If I were…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
It's a little…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Bridge}
But you're just…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Chorus}
It's a little…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [G] | [D] |

{section: Outro}
| [Em] | [C] | [G] | [D] |
| [Em] |`,
  },
  {
    title: "Stand by Me",
    artist: "Oasis",
    key: "G",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Am] | [C] |

{section: Verse 1}
Made a meal…
| [G] | [D] |
I've…
| [Am] | [C] |
Said…
| [G] | [D] |
Before…
| [Am] | [C] |

{section: Pre-chorus}
So what's the…
| [Em] | [D] |
Sing…
| [C] | [D] |
Don't…
| [Em] | [D] |
They…
| [C] | [D] |

{section: Chorus}
Stand by me…
| [G] | [D] | [Am] | [C] |
Stand…
| [G] | [D] | [Am] | [C] |

{section: Verse 2}
Times are hard…
| [G] | [D] |
I've…
| [Am] | [C] |
Maybe…
| [G] | [D] |
The…
| [Am] | [C] |

{section: Pre-chorus}
So what's the…
| [Em] | [D] |
Sing…
| [C] | [D] |
Don't…
| [Em] | [D] |
They…
| [C] | [D] |

{section: Chorus}
Stand by me…
| [G] | [D] | [Am] | [C] |
Stand…
| [G] | [D] | [Am] | [C] |

{section: Solo}
| [G] | [D] | [Am] | [C] |
| [G] | [D] | [Am] | [C] |

{section: Pre-chorus}
So what's the…
| [Em] | [D] |
Sing…
| [C] | [D] |
Don't…
| [Em] | [D] |
They…
| [C] | [D] |

{section: Chorus}
Stand by me…
| [G] | [D] | [Am] | [C] |
Stand…
| [G] | [D] | [Am] | [C] |

{section: Outro}
| [G] | [D] | [Am] | [C] |
| [G] | [D] | [Am] | [C] |
| [G] |`,
  },
  {
    title: "Street Spirit (Fade Out)",
    artist: "Radiohead",
    key: "Am",
    capo: 0,
    bpm: 136,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Verse 1}
Rows of houses…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Chorus}
This machine will…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Verse 2}
Cracked eggs, dead…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Chorus}
This machine will…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Interlude}
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Verse 3}
Rows of houses…
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |

{section: Outro}
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] | [Am] | [Em] | [Em] |
| [Am] |`,
  },
  {
    title: "Get Rhythm",
    artist: "Johnny Cash",
    key: "A",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Chorus}
Hey, get rhythm…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 1}
A little shoeshine…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Chorus}
Hey, get rhythm…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 2}
Well, I sat…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Chorus}
Hey, get rhythm…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 3}
The old man…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Chorus}
Hey, get rhythm…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [A] | [A] |`,
  },
  {
    title: "A Boy Named Sue",
    artist: "Johnny Cash",
    key: "A",
    capo: 0,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [E] | [A] |

{section: Verse 1}
Well, my daddy…
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 2}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 3}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 4}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 5}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 6}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 7}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Verse 8}
| [A] | [A] | [A] | [A] |
| [A] | [A] | [E] | [E] |
| [E] | [E] | [E] | [E] |
| [E] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [E] | [A] |`,
  },
  {
    title: "Big River",
    artist: "Johnny Cash",
    key: "A",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [E] | [A] |

{section: Verse 1}
Now I taught…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 2}
I met her…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 3}
Now, won't you…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 4}
I followed you…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 5}
Then you took…
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Outro}
| [A] | [A] | [E] | [A] |`,
  },
  {
    title: "Jackson",
    artist: "Johnny Cash",
    key: "C",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
We got married…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Chorus}
I'm goin' to…
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Verse 2}
Well, go on…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Chorus}
Go on down…
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Verse 3}
When I breeze…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Verse 4}
They'll laugh at…
| [C] | [C] | [C] | [C] |
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Chorus}
We're goin' to…
| [C] | [C] | [C7] | [C7] |
| [F] | [F] | [C] | [C] |
| [G] | [G] | [C] | [C] |

{section: Outro}
| [C] | [C] | [C] | [C] |`,
  },
  {
    title: "Sunday Mornin' Comin' Down",
    artist: "Johnny Cash",
    key: "G",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [D] | [G] |

{section: Verse 1}
Well, I woke…
| [G] | [G] |
With…
| [C] | [C] |
And…
| [D] | [D] |
So…
| [G] | [G] |
Then…
| [G] | [G] |
And…
| [C] | [C] |
Then…
| [D] | [D] |
And…
| [G] | [G] |

{section: Verse 2}
I'd smoked my…
| [G] | [G] |
With…
| [C] | [C] |
But…
| [D] | [D] |
Playin'…
| [G] | [G] |
Then…
| [G] | [G] |
And…
| [C] | [C] |
And…
| [D] | [D] |
That…
| [G] | [G] |

{section: Chorus}
On a Sunday…
| [C] | [C] |
I'm…
| [G] | [G] |
'Cause…
| [D] | [D] |
That…
| [G] | [G] |
And…
| [C] | [C] |
That's…
| [G] | [G] |
Of…
| [D] | [D] |
And…
| [G] | [G] |

{section: Verse 3}
In the park…
| [G] | [G] |
With…
| [C] | [C] |
And…
| [D] | [D] |
And…
| [G] | [G] |
Then…
| [G] | [G] |
And…
| [C] | [C] |
And…
| [D] | [D] |
Like…
| [G] | [G] |

{section: Chorus}
On a Sunday…
| [C] | [C] |
I'm…
| [G] | [G] |
'Cause…
| [D] | [D] |
That…
| [G] | [G] |
And…
| [C] | [C] |
That's…
| [G] | [G] |
Of…
| [D] | [D] |
And…
| [G] | [G] |

{section: Outro}
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Rocky Mountain High",
    artist: "John Denver",
    key: "D",
    capo: 2,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [D] | [Em] | [G] | [A] |

{section: Verse 1}
He was born…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Verse 2}
When he first…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
And the Colorado…
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |

{section: Verse 3}
He climbed cathedral…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Verse 4}
Now he walks…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
And the Colorado…
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |

{section: Verse 5}
Now his life…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Verse 6}
Why they try…
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |
| [D] | [Em] | [G] | [A] |

{section: Chorus}
And the Colorado…
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [D] |

{section: Outro}
| [G] | [A] | [D] | [D] |`,
  },
  {
    title: "Thank God I'm a Country Boy",
    artist: "John Denver",
    key: "G",
    capo: 0,
    bpm: 140,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [D] | [G] |

{section: Verse 1}
Well, life on…
| [G] | [G] | [G] | [G] |
Ain't…
| [G] | [G] | [D] | [D] |
It's…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Well, I got…
| [G] | [G] | [G] | [G] |
When…
| [G] | [G] | [D] | [D] |
Life…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Verse 2}
When the work's…
| [G] | [G] | [G] | [G] |
I…
| [G] | [G] | [D] | [D] |
But…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Well, I got…
| [G] | [G] | [G] | [G] |
When…
| [G] | [G] | [D] | [D] |
Life…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Verse 3}
I wouldn't trade…
| [G] | [G] | [G] | [G] |
I…
| [G] | [G] | [D] | [D] |
I'd…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Well, I got…
| [G] | [G] | [G] | [G] |
When…
| [G] | [G] | [D] | [D] |
Life…
| [G] | [G] | [C] | [C] |
Thank…
| [G] | [D] | [G] | [G] |

{section: Outro}
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "9 to 5",
    artist: "Dolly Parton",
    key: "D",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |

{section: Verse 1}
Tumble outta bed…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Chorus}
Workin' 9 to…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Verse 2}
They let you…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [D] | [D] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Bridge}
In the same…
| [Bm] | [Bm] | [A] | [A] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [A] | [A] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
Workin' 9 to…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Bridge}
In the same…
| [Bm] | [Bm] | [A] | [A] |
| [Bm] | [Bm] | [A] | [A] |
| [G] | [G] | [A] | [A] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
Workin' 9 to…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [Bm] | [Bm] | [E] | [E] |
| [A] | [A] | [A] | [A] |

{section: Outro}
| [D] | [D] | [D] | [D] |`,
  },
  {
    title: "Always on My Mind",
    artist: "Willie Nelson",
    key: "G",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [C] | [D] | [G] | [G] |

{section: Verse 1}
Maybe I didn't…
| [G] | [D] |
Quite…
| [Em] | [C] [D] |
Maybe…
| [G] | [D] |
Quite…
| [Em] | [A7] [D] |
Little…
| [G] | [G7] | [C] | [D] |
I…
| [G] | [Em] | [A7] | [D] |
You…
| [C] | [D] | [G] | [Em] |
You…
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Maybe I didn't…
| [G] | [D] |
All…
| [Em] | [C] [D] |
And…
| [G] | [D] |
I'm…
| [Em] | [A7] [D] |
If…
| [G] | [G7] | [C] | [D] |
Girl…
| [G] | [Em] | [A7] | [D] |
You…
| [C] | [D] | [G] | [Em] |
You…
| [C] | [D] | [G] | [G] |

{section: Bridge}
Tell me, tell…
| [G] | [D] | [Em] | [C] [D] |
Give…
| [G] | [D] | [Em] | [A7] [D] |

{section: Solo}
| [G] | [D] | [Em] | [C] [D] |
| [G] | [D] | [Em] | [A7] [D] |
| [G] | [G7] | [C] | [D] |
| [G] | [Em] | [A7] | [D] |
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Bridge}
Tell me, tell…
| [G] | [D] | [Em] | [C] [D] |
Give…
| [G] | [D] | [Em] | [A7] [D] |

{section: Outro}
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "Crazy",
    artist: "Willie Nelson",
    key: "C",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [Dm] [G7] | [C] |

{section: Verse 1}
Crazy…
| [C] |
I'm…
| [A7] | [Dm] | [Dm] |
I'm…
| [G7] | [G7] | [C] | [Dm] [G7] |
I…
| [C] | [A7] | [Dm] | [Dm] |
And…
| [G7] | [G7] | [C] | [C7] |

{section: Bridge}
Worry…
| [F] | [F] | [C] | [C] |
Wond'ring…
| [D7] | [D7] | [G] | [G7] |

{section: Verse 2}
Crazy for thinking…
| [C] | [A7] | [Dm] | [Dm] |
I'm…
| [G7] | [C] [A7] |
And…
| [Dm] [G7] | [C] |

{section: Solo}
| [C] | [A7] | [Dm] | [Dm] |
| [G7] | [G7] | [C] | [Dm] [G7] |
| [C] | [A7] | [Dm] | [Dm] |
| [G7] | [G7] | [C] | [C7] |

{section: Bridge}
Worry…
| [F] | [F] | [C] | [C] |
Wond'ring…
| [D7] | [D7] | [G] | [G7] |

{section: Verse 3}
Crazy for thinking…
| [C] | [A7] | [Dm] | [Dm] |
I'm…
| [G7] | [C] [A7] |
And…
| [Dm] [G7] | [C] |

{section: Outro}
| [C] | [C] |`,
  },
  {
    title: "One Love",
    artist: "Bob Marley & The Wailers",
    key: "A",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [A] | [D] | [A] | [E] |

{section: Chorus}
One love…
| [A] | [D] | [A] | [E] |
Let's…
| [A] | [D] | [A] [E] | [A] |

{section: Verse 1}
Let them all…
| [F#m] | [D] |
There…
| [A] | [E] |
Is…
| [F#m] | [D] |
Who…
| [A] | [E] |

{section: Chorus}
One love…
| [A] | [D] | [A] | [E] |
Let's…
| [A] | [D] | [A] [E] | [A] |

{section: Verse 2}
Let's get together…
| [F#m] | [D] |
So…
| [A] | [E] |
Have…
| [F#m] | [D] |
There…
| [A] | [E] |

{section: Chorus}
One love…
| [A] | [D] | [A] | [E] |
Let's…
| [A] | [D] | [A] [E] | [A] |

{section: Outro}
| [A] | [D] | [A] | [E] |
| [A] | [D] | [A] [E] | [A] |`,
  },
  {
    title: "Stir It Up",
    artist: "Bob Marley & The Wailers",
    key: "A",
    capo: 0,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Chorus}
Stir it up…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Verse 1}
I'll push the…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Chorus}
Stir it up…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Verse 2}
Quench me when…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Chorus}
Stir it up…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Verse 3}
I'll push the…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Chorus}
Stir it up…
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |

{section: Outro}
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |
| [A] | [D] | [E] | [D] |`,
  },
  {
    title: "Wonderful World",
    artist: "Sam Cooke",
    key: "G",
    capo: 0,
    bpm: 126,
    body: `{time: 4/4}
{section: Verse 1}
Don't know much…
| [G] | [Em] |
Don't…
| [C] | [D] |
Don't…
| [G] | [Em] |
Don't…
| [C] | [D] |
But…
| [G] | [C] |
And…
| [G] | [C] |
What…
| [D] | [D] | [G] | [G] |

{section: Verse 2}
Don't know much…
| [G] | [Em] |
Don't…
| [C] | [D] |
Don't…
| [G] | [Em] |
Don't…
| [C] | [D] |
But…
| [G] | [C] |
And…
| [G] | [C] |
What…
| [D] | [D] | [G] | [G] |

{section: Bridge}
Now I don't…
| [D] | [G] |
But…
| [D] | [G] |
For…
| [E7] | [A7] |
I…
| [D] | [D7] |

{section: Verse 3}
Don't know much…
| [G] | [Em] |
Don't…
| [C] | [D] |
Don't…
| [G] | [Em] |
Don't…
| [C] | [D] |
But…
| [G] | [C] |
And…
| [G] | [C] |
What…
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "You Send Me",
    artist: "Sam Cooke",
    key: "C",
    capo: 0,
    bpm: 60,
    body: `{time: 12/8}
{section: Verse 1}
Darling, you send…
| [C] Darling [Am] you | [Dm] send [G] me |
I…
| [C] [Am] | [Dm] [G] |
Darling…
| [C] Darling [Am] you | [Dm] send [G] me |
Honest…
| [C] [Am] | [Dm] [G] |

{section: Verse 2}
You thrill me…
| [C] [Am] | [Dm] [G] |
I…
| [C] [Am] | [Dm] [G] |
Darling…
| [C] Darling [Am] you | [Dm] send [G] me |
Honest…
| [C] [Am] | [Dm] [G] |

{section: Bridge}
At first I…
| [F] | [F] |
But…
| [C] | [C] |
Now…
| [F] | [F] |
To…
| [G] | [G7] |

{section: Verse 3}
Darling, you send…
| [C] Darling [Am] you | [Dm] send [G] me |
I…
| [C] [Am] | [Dm] [G] |
Darling…
| [C] Darling [Am] you | [Dm] send [G] me |
Honest…
| [C] [Am] | [Dm] [G] |

{section: Bridge}
At first I…
| [F] | [F] |
But…
| [C] | [C] |
Now…
| [F] | [F] |
To…
| [G] | [G7] |

{section: Verse 4}
You send me…
| [C] [Am] | [Dm] [G] |
I…
| [C] [Am] | [Dm] [G] |
I…
| [C] [Am] | [Dm] [G] |
Honest…
| [C] [Am] | [Dm] [G] |`,
  },
  {
    title: "Let's Get It On",
    artist: "Marvin Gaye",
    key: "C",
    capo: 3,
    bpm: 82,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |

{section: Verse 1}
I've been really…
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |

{section: Chorus}
Let's get it…
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |

{section: Verse 2}
We're all sensitive…
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |

{section: Chorus}
Let's get it…
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |

{section: Outro}
Let's get it…
| [C] | [Em] | [F] | [G] |
| [C] | [Em] | [F] | [G] |`,
  },
  {
    title: "My Girl",
    artist: "The Temptations",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |
| [C] | [F] | [C] | [F] |

{section: Verse 1}
I've got sunshine…
| [C] | [F] | [C] | [F] |
When…
| [C] | [F] | [C] | [F] |

{section: Chorus}
I guess you'd…
| [Dm] | [G] |
What…
| [Dm] | [G] |
My…
| [C] [Dm] | [Em] [F] |
Talkin'…
| [Em] [Dm] | [C] [G] |

{section: Verse 2}
I've got so…
| [C] | [F] | [C] | [F] |
I've…
| [C] | [F] | [C] | [F] |

{section: Chorus}
I guess you'd…
| [Dm] | [G] |
What…
| [Dm] | [G] |
My…
| [C] [Dm] | [Em] [F] |
Talkin'…
| [Em] [Dm] | [C] [G] |

{section: Interlude}
| [Dm] | [G] | [Dm] | [G] |

{section: Verse 3}
I don't need…
| [C] | [F] | [C] | [F] |
I've…
| [C] | [F] | [C] | [F] |

{section: Chorus}
I guess you'd…
| [Dm] | [G] |
What…
| [Dm] | [G] |
My…
| [C] [Dm] | [Em] [F] |
Talkin'…
| [Em] [Dm] | [C] [G] |

{section: Outro}
Talkin' 'bout my…
| [C] [Dm] | [Em] [F] |
My…
| [C] [Dm] | [Em] [F] |
| [C] |`,
  },
  {
    title: "Hit the Road Jack",
    artist: "Ray Charles",
    key: "Am",
    capo: 0,
    bpm: 172,
    body: `{time: 4/4}
{section: Intro}
| [Am] [G] | [F] [E7] | [Am] [G] | [F] [E7] |

{section: Chorus}
Hit the road…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |
Hit…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |

{section: Verse 1}
Woah, woman, oh…
| [Am] [G] | [F] [E7] |
You're…
| [Am] [G] | [F] [E7] |
I…
| [Am] [G] | [F] [E7] |
I'd…
| [Am] [G] | [F] [E7] |

{section: Chorus}
Hit the road…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |
Hit…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |

{section: Verse 2}
Now baby, listen…
| [Am] [G] | [F] [E7] |
'Cause…
| [Am] [G] | [F] [E7] |
Don't…
| [Am] [G] | [F] [E7] |
You…
| [Am] [G] | [F] [E7] |

{section: Chorus}
Hit the road…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |
Hit…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |

{section: Outro}
Hit the road…
| [Am] Hit [G] the | [F] road [E7] Jack | [Am] [G] | [F] [E7] |
| [Am] |`,
  },
  {
    title: "What'd I Say",
    artist: "Ray Charles",
    key: "E",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Verse 1}
Hey mama, don't…
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Verse 2}
See the girl…
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Verse 3}
Tell your mama…
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Instrumental}
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Call and Response}
Hey! Ho!…
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |

{section: Outro}
| [E7] | [E7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |`,
  },
  {
    title: "Mustang Sally",
    artist: "Wilson Pickett",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C7] | [C7] | [C7] | [C7] |

{section: Verse 1}
Mustang Sally, think…
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
All you wanna…
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |

{section: Verse 2}
I bought you…
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
All you wanna…
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
All you wanna…
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |`,
  },
  {
    title: "When a Man Loves a Woman",
    artist: "Percy Sledge",
    key: "C",
    capo: 0,
    bpm: 60,
    body: `{time: 12/8}
{section: Intro}
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |

{section: Verse 1}
When a man…
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |

{section: Verse 2}
When a man…
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |

{section: Verse 3}
Well, this man…
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |

{section: Verse 4}
When a man…
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |

{section: Outro}
| [C] | [G/B] | [Am] | [G] |
| [F] | [C/E] | [Dm] | [G] |
| [C] |`,
  },
  {
    title: "The Thrill Is Gone",
    artist: "B.B. King",
    key: "Bm",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Verse 1}
The thrill is…
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Verse 2}
The thrill is…
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Solo}
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Verse 3}
The thrill is…
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Verse 4}
The thrill is…
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |

{section: Outro}
| [Bm] | [Bm] | [Bm] | [Bm] |
| [Em] | [Em] | [Bm] | [Bm] |
| [G] | [F#7] | [Bm] | [Bm] |`,
  },
  {
    title: "Every Day I Have the Blues",
    artist: "B.B. King",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G7] | [C7] | [G7] | [G7] |
| [C7] | [C7] | [G7] | [G7] |
| [D7] | [C7] | [G7] | [D7] |

{section: Verse 1}
Every day, every…
| [G7] | [C7] | [G7] | [G7] |
Every…
| [C7] | [C7] | [G7] | [G7] |
When…
| [D7] | [C7] |
Because…
| [G7] | [D7] |

{section: Verse 2}
Nobody loves me…
| [G7] | [C7] | [G7] | [G7] |
Nobody…
| [C7] | [C7] | [G7] | [G7] |
Speaking…
| [D7] | [C7] |
Well…
| [G7] | [D7] |

{section: Solo}
| [G7] | [C7] | [G7] | [G7] |
| [C7] | [C7] | [G7] | [G7] |
| [D7] | [C7] | [G7] | [D7] |

{section: Verse 3}
I'm gonna pack…
| [G7] | [C7] | [G7] | [G7] |
I'm…
| [C7] | [C7] | [G7] | [G7] |
Where…
| [D7] | [C7] |
And…
| [G7] | [D7] |

{section: Verse 4}
Every day, every…
| [G7] | [C7] | [G7] | [G7] |
Every…
| [C7] | [C7] | [G7] | [G7] |
When…
| [D7] | [C7] |
Because…
| [G7] | [G7] |`,
  },
  {
    title: "Rock Me Baby",
    artist: "B.B. King",
    key: "A",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [A7] | [D7] | [A7] | [A7] |
| [D7] | [D7] | [A7] | [A7] |
| [E7] | [D7] | [A7] | [E7] |

{section: Verse 1}
Rock me baby…
| [A7] | [D7] | [A7] | [A7] |
| [D7] | [D7] | [A7] | [A7] |
| [E7] | [D7] | [A7] | [E7] |

{section: Verse 2}
Roll me baby…
| [A7] | [D7] | [A7] | [A7] |
| [D7] | [D7] | [A7] | [A7] |
| [E7] | [D7] | [A7] | [E7] |

{section: Solo}
| [A7] | [D7] | [A7] | [A7] |
| [D7] | [D7] | [A7] | [A7] |
| [E7] | [D7] | [A7] | [E7] |

{section: Verse 3}
Rock me baby…
| [A7] | [D7] | [A7] | [A7] |
| [D7] | [D7] | [A7] | [A7] |
| [E7] | [D7] | [A7] | [A7] |`,
  },
  {
    title: "Sweet Home Chicago",
    artist: "Robert Johnson",
    key: "E",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Intro}
| [E7] | [E7] | [B7] | [B7] |

{section: Verse 1}
Oh, baby, don't…
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 2}
Now one and…
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 3}
Now two and…
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [B7] |

{section: Verse 4}
Oh, baby, don't…
| [E7] | [A7] | [E7] | [E7] |
| [A7] | [A7] | [E7] | [E7] |
| [B7] | [A7] | [E7] | [E7] |`,
  },
  {
    title: "Isn't She Lovely",
    artist: "Stevie Wonder",
    key: "Am",
    capo: 4,
    bpm: 119,
    body: `{time: 4/4}
{section: Intro}
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |

{section: Verse 1}
Isn't she lovely…
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |

{section: Verse 2}
Isn't she pretty…
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |

{section: Harmonica Solo}
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |

{section: Verse 3}
Londie, it could…
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |

{section: Outro}
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |
| [Am7] | [D7] | [G7] | [C] |`,
  },
  {
    title: "I'd Rather Go Blind",
    artist: "Etta James",
    key: "A",
    capo: 0,
    bpm: 58,
    body: `{time: 12/8}
{section: Intro}
| [A] | [Bm] | [A] | [Bm] |

{section: Verse 1}
Something told me…
| [A] | [Bm] |
When…
| [A] | [Bm] |
Something…
| [A] | [Bm] |
When…
| [A] | [Bm] |

{section: Chorus}
I would rather…
| [A] | [Bm] | [A] | [Bm] |
Than…
| [A] | [Bm] | [A] | [Bm] |

{section: Verse 2}
I was just…
| [A] | [Bm] |
Of…
| [A] | [Bm] |
When…
| [A] | [Bm] |
Revealed…
| [A] | [Bm] |

{section: Chorus}
I would rather…
| [A] | [Bm] | [A] | [Bm] |
Than…
| [A] | [Bm] | [A] | [Bm] |

{section: Outro}
I would rather…
| [A] | [Bm] |
Than…
| [A] | [Bm] |
| [A] |`,
  },
  {
    title: "Save the Last Dance for Me",
    artist: "The Drifters",
    key: "C",
    capo: 0,
    bpm: 126,
    body: `{time: 4/4}
{section: Verse 1}
You can dance…
| [C] | [C] | [C] | [C] |
Who…
| [C] | [C] | [G7] | [G7] |
You…
| [G7] | [G7] | [G7] | [G7] |
Who…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
But don't forget…
| [C7] | [C7] |
And…
| [F] | [F] |
So…
| [C] | [C] | [G7] | [C] |

{section: Verse 2}
Oh, I know…
| [C] | [C] | [C] | [C] |
Like…
| [C] | [C] | [G7] | [G7] |
Laugh…
| [G7] | [G7] | [G7] | [G7] |
Don't…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
But don't forget…
| [C7] | [C7] |
And…
| [F] | [F] |
So…
| [C] | [C] | [G7] | [C] |

{section: Verse 3}
Baby, don't you…
| [C] | [C] | [C] | [C] |
Can't…
| [C] | [C] | [G7] | [G7] |
I…
| [G7] | [G7] | [G7] | [G7] |
I…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
But don't forget…
| [C7] | [C7] |
And…
| [F] | [F] |
So…
| [C] | [C] | [G7] | [C] |

{section: Verse 4}
You can dance…
| [C] | [C] | [C] | [C] |
Till…
| [C] | [C] | [G7] | [G7] |
If…
| [G7] | [G7] | [G7] | [G7] |
Can…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
But don't forget…
| [C7] | [C7] |
And…
| [F] | [F] |
So…
| [C] | [C] | [G7] | [C] |`,
  },
  {
    title: "Under the Boardwalk",
    artist: "The Drifters",
    key: "C",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] | [C] | [C] |

{section: Verse 1}
Oh, when the…
| [C] | [C] | [G7] | [G7] |
And…
| [G7] | [G7] | [C] | [C7] |
Under…
| [F] | [F] | [C] | [C] |
On…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Under the boardwalk…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] | [Am] | [Am] |

{section: Verse 2}
From the park…
| [C] | [C] | [G7] | [G7] |
You…
| [G7] | [G7] | [C] | [C7] |
Under…
| [F] | [F] | [C] | [C] |
On…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Under the boardwalk…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] | [Am] | [Am] |

{section: Instrumental}
| [F] | [F] | [C] | [C] |
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Under the boardwalk…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] |
Under…
| [G] | [G] |
Under…
| [Am] | [Am] | [Am] | [Am] |`,
  },
  {
    title: "Kansas City",
    artist: "Wilbert Harrison",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G7] | [G7] | [D7] | [D7] |

{section: Verse 1}
I'm goin' to…
| [G7] | [G7] | [G7] | [G7] |
I'm…
| [C7] | [C7] | [G7] | [G7] |
They…
| [D7] | [C7] | [G7] | [D7] |

{section: Verse 2}
I'm gonna be…
| [G7] | [G7] | [G7] | [G7] |
I'm…
| [C7] | [C7] | [G7] | [G7] |
With…
| [D7] | [C7] | [G7] | [D7] |

{section: Solo}
| [G7] | [G7] | [G7] | [G7] |
| [C7] | [C7] | [G7] | [G7] |
| [D7] | [C7] | [G7] | [D7] |

{section: Verse 3}
I might take…
| [G7] | [G7] | [G7] | [G7] |
I'm…
| [C7] | [C7] | [G7] | [G7] |
They…
| [D7] | [C7] | [G7] | [D7] |

{section: Verse 4}
I'm gonna pack…
| [G7] | [G7] | [G7] | [G7] |
I'm…
| [C7] | [C7] | [G7] | [G7] |
My…
| [D7] | [C7] | [G7] | [G7] |`,
  },
  {
    title: "Key to the Highway",
    artist: "Big Bill Broonzy",
    key: "E",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Intro}
| [E] | [B7] | [A] | [A7] |
| [E] | [B7] | [E] | [B7] |

{section: Verse 1}
I got the…
| [E] | [B7] | [A] | [A7] |
I'm…
| [E] | [B7] | [E] | [B7] |

{section: Verse 2}
I'm goin' back…
| [E] | [B7] | [A] | [A7] |
'Cause…
| [E] | [B7] | [E] | [B7] |

{section: Solo}
| [E] | [B7] | [A] | [A7] |
| [E] | [B7] | [E] | [B7] |

{section: Verse 3}
When the moon…
| [E] | [B7] | [A] | [A7] |
I'm…
| [E] | [B7] | [E] | [B7] |

{section: Verse 4}
Give me one…
| [E] | [B7] | [A] | [A7] |
'Cause…
| [E] | [B7] | [E] | [B7] |`,
  },
  {
    title: "Hoochie Coochie Man",
    artist: "Muddy Waters",
    key: "A",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Verse 1}
The gypsy woman…
| [A7] | [A7] |
I…
| [A7] | [A7] |
He…
| [A7] | [A7] |
Then…
| [A7] | [A7] |

{section: Chorus}
But you know…
| [D7] | [D7] |
Everybody…
| [A7] | [A7] |
Well…
| [E7] | [D7] |
Everybody…
| [A7] | [E7] |

{section: Verse 2}
I got a…
| [A7] | [A7] |
I…
| [A7] | [A7] |
I'm…
| [A7] | [A7] |
Then…
| [A7] | [A7] |

{section: Chorus}
But you know…
| [D7] | [D7] |
Everybody…
| [A7] | [A7] |
Well…
| [E7] | [D7] |
Everybody…
| [A7] | [E7] |

{section: Verse 3}
On the seventh…
| [A7] | [A7] |
On…
| [A7] | [A7] |
You…
| [A7] | [A7] |
I…
| [A7] | [A7] |

{section: Chorus}
But you know…
| [D7] | [D7] |
Everybody…
| [A7] | [A7] |
Well…
| [E7] | [D7] |
Everybody…
| [A7] | [E7] |`,
  },
  {
    title: "I Got You (I Feel Good)",
    artist: "James Brown",
    key: "D",
    capo: 0,
    bpm: 144,
    body: `{time: 4/4}
{section: Verse 1}
Whoa! I feel…
| [D7] | [D7] | [D7] | [D7] |
I…
| [G7] | [G7] | [D7] | [D7] |
So…
| [A7] | [G7] | [D7] | [D7] |

{section: Verse 2}
I feel nice…
| [D7] | [D7] | [D7] | [D7] |
I…
| [G7] | [G7] | [D7] | [D7] |
So…
| [A7] | [G7] | [D7] | [D7] |

{section: Bridge}
When I hold…
| [G7] | [G7] |
I…
| [D7] | [D7] |
And…
| [G7] | [G7] |
My…
| [A7] | [A7] |

{section: Verse 3}
I feel good…
| [D7] | [D7] | [D7] | [D7] |
I…
| [G7] | [G7] | [D7] | [D7] |
So…
| [A7] | [G7] | [D7] | [D7] |

{section: Bridge}
When I hold…
| [G7] | [G7] |
I…
| [D7] | [D7] |
And…
| [G7] | [G7] |
My…
| [A7] | [A7] |

{section: Verse 4}
I feel good…
| [D7] | [D7] | [D7] | [D7] |
I…
| [G7] | [G7] | [D7] | [D7] |
So…
| [A7] | [G7] | [D7] | [D7] |`,
  },
  {
    title: "Earth Angel",
    artist: "The Penguins",
    key: "C",
    capo: 0,
    bpm: 58,
    body: `{time: 12/8}
{section: Verse 1}
Earth angel, earth…
| [C] Earth [Am] angel [F] earth [G] angel |
Will…
| [C] [Am] [F] [G] |
My…
| [C] [Am] [F] [G] |
Love…
| [C] [Am] [F] [G] |
I'm…
| [C] [Am] [F] [G] |
A…
| [C] [F] | [C] [G] |

{section: Verse 2}
Earth angel, earth…
| [C] Earth [Am] angel [F] earth [G] angel |
The…
| [C] [Am] [F] [G] |
Love…
| [C] [Am] [F] [G] |
And…
| [C] [Am] [F] [G] |
I'm…
| [C] [Am] [F] [G] |
A…
| [C] [F] | [C] [G] |

{section: Bridge}
I fell for…
| [F] | [C] |
The…
| [D7] | [G7] |
I…
| [F] | [C] |
I'd…
| [D7] | [G7] |

{section: Verse 3}
Earth angel, earth…
| [C] Earth [Am] angel [F] earth [G] angel |
Please…
| [C] [Am] [F] [G] |
My…
| [C] [Am] [F] [G] |
Love…
| [C] [Am] [F] [G] |
I'm…
| [C] [Am] [F] [G] |
A…
| [C] [F] | [C] [G] |

{section: Outro}
| [C] [Am] [F] [G] | [C] |`,
  },
  {
    title: "Duke of Earl",
    artist: "Gene Chandler",
    key: "C",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
Duke, duke, duke…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Verse 1}
As I walk…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Chorus}
Duke, duke, duke…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Verse 2}
And when I…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Chorus}
Duke, duke, duke…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Verse 3}
As I walk…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Outro}
Duke, duke, duke…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] |`,
  },
  {
    title: "In the Still of the Night",
    artist: "The Five Satins",
    key: "C",
    capo: 0,
    bpm: 56,
    body: `{time: 12/8}
{section: Intro}
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Verse 1}
In the still…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Bridge}
I remember that…
| [F] | [C] | [F] | [C] |
| [F] | [C] | [D7] | [G7] |

{section: Verse 2}
So before the…
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] |

{section: Outro}
In the still…
| [C] | [Am] | [F] | [G] |
| [C] |`,
  },
  {
    title: "Have You Ever Loved a Woman",
    artist: "Freddie King",
    key: "C",
    capo: 0,
    bpm: 60,
    body: `{time: 12/8}
{section: Intro}
| [C7] | [F7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [G7] |

{section: Verse 1}
Have you ever…
| [C7] | [F7] | [C7] | [C7] |
Have…
| [F7] | [F7] | [C7] | [C7] |
And…
| [G7] | [F7] | [C7] | [G7] |

{section: Verse 2}
But you just…
| [C7] | [F7] | [C7] | [C7] |
But…
| [F7] | [F7] | [C7] | [C7] |
But…
| [G7] | [F7] | [C7] | [G7] |

{section: Solo}
| [C7] | [F7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [G7] |

{section: Verse 3}
Have you ever…
| [C7] | [F7] | [C7] | [C7] |
Have…
| [F7] | [F7] | [C7] | [C7] |
Something…
| [G7] | [F7] | [C7] | [C7] |`,
  },
  {
    title: "I Can See Clearly Now",
    artist: "Johnny Nash",
    key: "D",
    capo: 0,
    bpm: 124,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |

{section: Verse 1}
I can see…
| [D] | [G] | [D] | [D] |
I…
| [D] | [G] | [A] | [A] |
Gone…
| [D] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |

{section: Verse 2}
I think I…
| [D] | [G] | [D] | [D] |
All…
| [D] | [G] | [A] | [A] |
Here…
| [D] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |

{section: Bridge}
Look all around…
| [F] | [F] | [C] | [C] |
Look…
| [F] | [F] | [A] | [A] |
| [C#m] | [G] | [C#m] | [G] |
| [C] | [Bm] | [A] | [A] |

{section: Verse 3}
I can see…
| [D] | [G] | [D] | [D] |
I…
| [D] | [G] | [A] | [A] |
Gone…
| [D] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |

{section: Outro}
It's gonna be…
| [C] | [G] | [D] | [D] |
It's…
| [C] | [G] | [D] | [D] |`,
  },
  {
    title: "I Shot the Sheriff",
    artist: "Bob Marley & The Wailers",
    key: "Em",
    capo: 3,
    bpm: 100,
    body: `{time: 4/4}
{section: Chorus}
I shot the…
| [Em] | [Em] | [Am] | [Em] |
| [Em] | [Em] | [Am] | [Em] |

{section: Verse 1}
All around in…
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |

{section: Chorus}
I shot the…
| [Em] | [Em] | [Am] | [Em] |
| [Em] | [Em] | [Am] | [Em] |

{section: Verse 2}
Sheriff John Brown…
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |

{section: Chorus}
I shot the…
| [Em] | [Em] | [Am] | [Em] |
| [Em] | [Em] | [Am] | [Em] |

{section: Verse 3}
Freedom came my…
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |

{section: Chorus}
I shot the…
| [Em] | [Em] | [Am] | [Em] |
| [Em] | [Em] | [Am] | [Em] |

{section: Verse 4}
Reflexes had the…
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |
| [C] | [B7] | [Em] | [Em] |

{section: Outro}
| [Em] | [Em] | [Am] | [Em] |`,
  },
  {
    title: "Your Cheatin' Heart",
    artist: "Hank Williams",
    key: "C",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G7] | [C] | [C] |

{section: Verse 1}
Your cheatin' heart…
| [C] [C7] | [F] [C] |
You'll…
| [C] [D7] | [G7] |
But…
| [C] [C7] | [F] |
Your…
| [C] [G7] | [C] |

{section: Chorus}
When tears come…
| [F] | [C] |
You'll…
| [D7] | [G7] |
You'll…
| [C] [C7] | [F] |
Your…
| [C] [G7] | [C] |

{section: Verse 2}
Your cheatin' heart…
| [C] [C7] | [F] [C] |
And…
| [C] [D7] | [G7] |
The…
| [C] [C7] | [F] |
Your…
| [C] [G7] | [C] |

{section: Chorus}
When tears come…
| [F] | [C] |
You'll…
| [D7] | [G7] |
You'll…
| [C] [C7] | [F] |
Your…
| [C] [G7] | [C] |`,
  },
  {
    title: "Hey, Good Lookin'",
    artist: "Hank Williams",
    key: "C",
    capo: 0,
    bpm: 124,
    body: `{time: 4/4}
{section: Intro}
| [C] | [D7] | [G7] | [C] [G7] |

{section: Verse 1}
Say, hey, good…
| [C] | [C] | [D7] | [D7] |
How's…
| [G7] | [G7] | [C] | [G7] |
Hey…
| [C] | [C] | [D7] | [D7] |
We…
| [G7] | [G7] | [C] | [C7] |

{section: Bridge}
I got a…
| [F] | [C] |
And…
| [F] | [C] |
There's…
| [F] | [C] |
So…
| [D7] | [G7] |

{section: Refrain}
Hey, good lookin'…
| [C] | [C] | [D7] | [D7] |
How's…
| [G7] | [G7] | [C] | [C] |

{section: Verse 2}
I'm free and…
| [C] | [C] | [D7] | [D7] |
How's…
| [G7] | [G7] | [C] | [G7] |
No…
| [C] | [C] | [D7] | [D7] |
How's…
| [G7] | [G7] | [C] | [C7] |

{section: Bridge}
I'm gonna throw…
| [F] | [C] |
And…
| [F] | [C] |
I'll…
| [F] | [C] |
'Cause…
| [D7] | [G7] |

{section: Refrain}
Hey, good lookin'…
| [C] | [C] | [D7] | [D7] |
How's…
| [G7] | [G7] | [C] | [C] |`,
  },
  {
    title: "Jambalaya (On the Bayou)",
    artist: "Hank Williams",
    key: "C",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G7] | [G7] | [C] | [C] |

{section: Verse 1}
Goodbye Joe, me…
| [C] | [C] | [G7] | [G7] |
Me…
| [G7] | [G7] | [C] | [C] |
My…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Jambalaya and a…
| [C] | [C] | [G7] | [G7] |
'Cause…
| [G7] | [G7] | [C] | [C] |
Pick…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |

{section: Verse 2}
Thibodaux, Fontaineaux, the…
| [C] | [C] | [G7] | [G7] |
Kinfolk…
| [G7] | [G7] | [C] | [C] |
Dress…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Jambalaya and a…
| [C] | [C] | [G7] | [G7] |
'Cause…
| [G7] | [G7] | [C] | [C] |
Pick…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |

{section: Solo}
| [C] | [C] | [G7] | [G7] |
| [G7] | [G7] | [C] | [C] |
| [C] | [C] | [G7] | [G7] |
| [G7] | [G7] | [C] | [C] |

{section: Verse 3}
Settle down far…
| [C] | [C] | [G7] | [G7] |
And…
| [G7] | [G7] | [C] | [C] |
Swap…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |

{section: Chorus}
Jambalaya and a…
| [C] | [C] | [G7] | [G7] |
'Cause…
| [G7] | [G7] | [C] | [C] |
Pick…
| [C] | [C] | [G7] | [G7] |
Son…
| [G7] | [G7] | [C] | [C] |`,
  },
  {
    title: "I Saw the Light",
    artist: "Hank Williams",
    key: "C",
    capo: 0,
    bpm: 132,
    body: `{time: 4/4}
{section: Verse 1}
I wandered so…
| [C] | [C] | [C7] | [F] |
I…
| [F] | [F] | [C] | [C] |
Then…
| [C] | [C] | [C] | [C] |
Praise…
| [C] | [G7] | [C] | [C] |

{section: Chorus}
I saw the…
| [C] | [C] | [C7] | [C7] |
No…
| [F] | [F] | [C] | [C] |
Now…
| [C] | [C] | [C] | [G7] |
Praise…
| [C] | [G7] | [C] | [C] |

{section: Verse 2}
Just like a…
| [C] | [C] | [C7] | [F] |
Worries…
| [F] | [F] | [C] | [C] |
Then…
| [C] | [C] | [C] | [C] |
Praise…
| [C] | [G7] | [C] | [C] |

{section: Chorus}
I saw the…
| [C] | [C] | [C7] | [C7] |
No…
| [F] | [F] | [C] | [C] |
Now…
| [C] | [C] | [C] | [G7] |
Praise…
| [C] | [G7] | [C] | [C] |

{section: Verse 3}
I was a…
| [C] | [C] | [C7] | [F] |
Straight…
| [F] | [F] | [C] | [C] |
Now…
| [C] | [C] | [C] | [C] |
Praise…
| [C] | [G7] | [C] | [C] |

{section: Chorus}
I saw the…
| [C] | [C] | [C7] | [C7] |
No…
| [F] | [F] | [C] | [C] |
Now…
| [C] | [C] | [C] | [G7] |
Praise…
| [C] | [G7] | [C] | [C] |`,
  },
  {
    title: "Move It On Over",
    artist: "Hank Williams",
    key: "G",
    capo: 0,
    bpm: 150,
    body: `{time: 4/4}
{section: Verse 1}
Came in last…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 2}
She changed the…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Solo}
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 3}
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Outro}
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Wagon Wheel",
    artist: "Old Crow Medicine Show",
    key: "G",
    capo: 2,
    bpm: 145,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |

{section: Verse 1}
Headed down south…
| [G] | [D] |
I'm…
| [Em] | [C] |
Starin'…
| [G] | [D] | [C] | [C] |
I…
| [G] | [D] |
Pickin'…
| [Em] | [C] |
And…
| [G] | [D] | [C] | [C] |

{section: Chorus}
So rock me…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |
Rock…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |

{section: Instrumental}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |

{section: Verse 2}
Runnin' from the…
| [G] | [D] |
I…
| [Em] | [C] |
My…
| [G] | [D] | [C] | [C] |
Oh…
| [G] | [D] |
Lost…
| [Em] | [C] |
But…
| [G] | [D] | [C] | [C] |

{section: Chorus}
So rock me…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |
Rock…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |

{section: Instrumental}
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [Em] | [C] |
| [G] | [D] | [C] | [C] |

{section: Verse 3}
Walkin' to the…
| [G] | [D] |
I…
| [Em] | [C] |
But…
| [G] | [D] | [C] | [C] |
And…
| [G] | [D] |
I…
| [Em] | [C] |
And…
| [G] | [D] | [C] | [C] |

{section: Chorus}
So rock me…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |
Rock…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |

{section: Chorus}
So rock me…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |
Rock…
| [G] | [D] |
Rock…
| [Em] | [C] |
Hey…
| [G] | [D] | [C] | [C] |`,
  },
  {
    title: "The Gambler",
    artist: "Kenny Rogers",
    key: "C",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [C] | [F] | [C] | [G] |

{section: Verse 1}
On a warm…
| [C] | [F] | [C] | [C] |
I…
| [C] | [F] | [C] [G] | [C] |
So…
| [C] | [F] | [C] | [C] |
'Til…
| [C] | [F] | [C] [G] | [C] |

{section: Verse 2}
He said, son…
| [C] | [F] | [C] | [C] |
And…
| [C] | [F] | [C] [G] | [C] |
So…
| [C] | [F] | [C] | [C] |
For…
| [C] | [F] | [C] [G] | [C] |

{section: Verse 3}
So I handed…
| [C] | [F] | [C] | [C] |
Then…
| [C] | [F] | [C] [G] | [C] |
And…
| [C] | [F] | [C] | [C] |
Said…
| [C] | [F] | [C] [G] | [C] |

{section: Chorus}
You got to…
| [C] | [F] | [C] | [F] |
Know…
| [C] | [F] | [C] | [G] |
You…
| [C] | [F] | [C] | [G] |
There'll…
| [C] | [F] | [C] [G] | [C] |

{section: Verse 4}
Every gambler knows…
| [C] | [F] | [C] | [C] |
Is…
| [C] | [F] | [C] [G] | [C] |
'Cause…
| [C] | [F] | [C] | [C] |
And…
| [C] | [F] | [C] [G] | [C] |

{section: Verse 5}
And when he'd…
| [C] | [F] | [C] | [C] |
Crushed…
| [C] | [F] | [C] [G] | [C] |
And…
| [C] | [F] | [C] | [C] |
But…
| [C] | [F] | [C] [G] | [C] |

{section: Chorus}
You got to…
| [C] | [F] | [C] | [F] |
Know…
| [C] | [F] | [C] | [G] |
You…
| [C] | [F] | [C] | [G] |
There'll…
| [C] | [F] | [C] [G] | [C] |

{section: Chorus}
You got to…
| [C] | [F] | [C] | [F] |
Know…
| [C] | [F] | [C] | [G] |
You…
| [C] | [F] | [C] | [G] |
There'll…
| [C] | [F] | [C] [G] | [C] |`,
  },
  {
    title: "Me and Bobby McGee",
    artist: "Kris Kristofferson",
    key: "G",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Verse 1}
Busted flat in…
| [G] | [G] | [G] | [G] |
And…
| [G] | [G] | [D] | [D] |
Bobby…
| [D] | [D] | [D] | [D] |
It…
| [D] | [D] | [G] | [G] |
I…
| [G] | [G] | [G7] | [G7] |
And…
| [C] | [C] | [G] | [G] |
Windshield…
| [C] | [C] | [G] | [G] |
We…
| [D] | [D] | [G] | [G] |

{section: Chorus}
Freedom's just another…
| [C] | [C] | [G] | [G] |
Nothin'…
| [D] | [D] | [G] | [G] |
Feelin'…
| [C] | [C] | [G] | [G] |
And…
| [D] | [D] | [D] | [G] |

{section: Verse 2}
From the Kentucky…
| [G] | [G] | [G] | [G] |
Bobby…
| [G] | [G] | [D] | [D] |
Through…
| [D] | [D] | [D] | [D] |
Bobby…
| [D] | [D] | [G] | [G] |
One…
| [G] | [G] | [G7] | [G7] |
He's…
| [C] | [C] | [G] | [G] |
But…
| [C] | [C] | [G] | [G] |
To…
| [D] | [D] | [G] | [G] |

{section: Chorus}
Freedom's just another…
| [C] | [C] | [G] | [G] |
Nothin'…
| [D] | [D] | [G] | [G] |
Feelin'…
| [C] | [C] | [G] | [G] |
And…
| [D] | [D] | [D] | [G] |

{section: Outro}
| [G] | [G] | [D] | [D] |
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Angel from Montgomery",
    artist: "John Prine",
    key: "G",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [C] |

{section: Verse 1}
I am an…
| [G] | [C] | [G] | [C] |
My…
| [G] | [C] | [D] | [D] |
If…
| [G] | [C] | [G] | [C] |
This…
| [G] | [C] | [D] | [D] |

{section: Chorus}
Make me an…
| [D] | [C] | [G] | [G] |
Make…
| [D] | [C] | [G] | [G] |
Just…
| [D] | [C] | [G] | [G] |
To…
| [D] | [C] | [G] | [G] |

{section: Verse 2}
When I was…
| [G] | [C] | [G] | [C] |
He…
| [G] | [C] | [D] | [D] |
But…
| [G] | [C] | [G] | [C] |
The…
| [G] | [C] | [D] | [D] |

{section: Chorus}
Make me an…
| [D] | [C] | [G] | [G] |
Make…
| [D] | [C] | [G] | [G] |
Just…
| [D] | [C] | [G] | [G] |
To…
| [D] | [C] | [G] | [G] |

{section: Verse 3}
There's flies in…
| [G] | [C] | [G] | [C] |
And…
| [G] | [C] | [D] | [D] |
How…
| [G] | [C] | [G] | [C] |
And…
| [G] | [C] | [D] | [D] |

{section: Chorus}
Make me an…
| [D] | [C] | [G] | [G] |
Make…
| [D] | [C] | [G] | [G] |
Just…
| [D] | [C] | [G] | [G] |
To…
| [D] | [C] | [G] | [G] |`,
  },
  {
    title: "Paradise",
    artist: "John Prine",
    key: "G",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |

{section: Verse 1}
When I was…
| [G] | [C] | [G] | [G] |
Down…
| [G] | [D] | [G] | [G] |
And…
| [G] | [C] | [G] | [G] |
So…
| [G] | [D] | [G] | [G] |

{section: Chorus}
And daddy, won't…
| [G] | [C] | [G] | [G] |
Down…
| [G] | [D] | [G] | [G] |
Well…
| [G] | [C] | [G] | [G] |
Mister…
| [G] | [D] | [G] | [G] |

{section: Verse 2}
Well, sometimes we'd…
| [G] | [C] | [G] | [G] |
To…
| [G] | [D] | [G] | [G] |
Where…
| [G] | [C] | [G] | [G] |
But…
| [G] | [D] | [G] | [G] |

{section: Chorus}
And daddy, won't…
| [G] | [C] | [G] | [G] |
Down…
| [G] | [D] | [G] | [G] |
Well…
| [G] | [C] | [G] | [G] |
Mister…
| [G] | [D] | [G] | [G] |

{section: Verse 3}
Then the coal…
| [G] | [C] | [G] | [G] |
And…
| [G] | [D] | [G] | [G] |
Well…
| [G] | [C] | [G] | [G] |
Then…
| [G] | [D] | [G] | [G] |

{section: Chorus}
And daddy, won't…
| [G] | [C] | [G] | [G] |
Down…
| [G] | [D] | [G] | [G] |
Well…
| [G] | [C] | [G] | [G] |
Mister…
| [G] | [D] | [G] | [G] |

{section: Verse 4}
When I die…
| [G] | [C] | [G] | [G] |
Let…
| [G] | [D] | [G] | [G] |
I'll…
| [G] | [C] | [G] | [G] |
Just…
| [G] | [D] | [G] | [G] |

{section: Chorus}
And daddy, won't…
| [G] | [C] | [G] | [G] |
Down…
| [G] | [D] | [G] | [G] |
Well…
| [G] | [C] | [G] | [G] |
Mister…
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "Friends in Low Places",
    artist: "Garth Brooks",
    key: "A",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [E] | [A] |

{section: Verse 1}
Blame it all…
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |
| [A] | [A] | [A] | [D] |
| [D] | [E] | [E] | [A] |

{section: Chorus}
'Cause I've got…
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |
| [A] | [A] | [A] | [D] |
| [D] | [E] | [E] | [A] |

{section: Verse 2}
Well, I guess…
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |
| [A] | [A] | [A] | [D] |
| [D] | [E] | [E] | [A] |

{section: Chorus}
'Cause I've got…
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |
| [A] | [A] | [A] | [D] |
| [D] | [E] | [E] | [A] |

{section: Chorus}
'Cause I've got…
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |
| [A] | [A] | [A] | [D] |
| [D] | [E] | [E] | [A] |`,
  },
  {
    title: "Mama Tried",
    artist: "Merle Haggard",
    key: "G",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [D] |
| [C] | [G] | [D] | [G] |

{section: Verse 1}
The first thing…
| [G] | [C] |
Was…
| [G] | [D] |
And…
| [G] | [C] | [G] | [D] |
On…
| [G] | [C] |
Not…
| [G] | [D] |
And…
| [C] | [G] | [D] | [G] |

{section: Verse 2}
One and only…
| [G] | [C] |
From…
| [G] | [D] |
My…
| [G] | [C] | [G] | [D] |
Spite…
| [G] | [C] |
Towards…
| [G] | [D] |
'Til…
| [C] | [G] | [D] | [G] |

{section: Chorus}
And I turned…
| [G] | [C] | [G] | [D] |
No…
| [G] | [C] | [G] | [D] |
Mama…
| [G] | [C] | [G] | [D] |
That…
| [C] | [G] | [D] | [G] |

{section: Solo}
| [G] | [C] | [G] | [D] |
| [G] | [C] | [G] | [D] |
| [G] | [C] | [G] | [D] |
| [C] | [G] | [D] | [G] |

{section: Verse 3}
Dear old Daddy…
| [G] | [C] |
Left…
| [G] | [D] |
She…
| [G] | [C] | [G] | [D] |
Working…
| [G] | [C] |
Wanted…
| [G] | [D] |
She…
| [C] | [G] | [D] | [G] |

{section: Chorus}
And I turned…
| [G] | [C] | [G] | [D] |
No…
| [G] | [C] | [G] | [D] |
Mama…
| [G] | [C] | [G] | [D] |
That…
| [C] | [G] | [D] | [G] |`,
  },
  {
    title: "King of the Road",
    artist: "Roger Miller",
    key: "C",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [C] | [F] | [G7] | [C] |

{section: Verse 1}
Trailers for sale…
| [C] | [F] |
Rooms…
| [G7] | [C] |
No…
| [C] | [F] |
I…
| [G7] | [G7] |
Ah…
| [C] | [F] |
Buys…
| [G7] | [C] |
I'm…
| [C] | [F] |
King…
| [G7] | [C] |

{section: Verse 2}
Third boxcar, midnight…
| [C] | [F] |
Destination…
| [G7] | [C] |
Old…
| [C] | [F] |
I…
| [G7] | [G7] |
I…
| [C] | [F] |
Short…
| [G7] | [C] |
I'm…
| [C] | [F] |
King…
| [G7] | [C] |

{section: Verse 3}
I know every…
| [C] | [F] | [G7] | [C] |
All…
| [C] | [F] | [G7] | [G7] |
And…
| [C] | [F] | [G7] | [C] |
And…
| [C] | [F] | [G7] | [C] |

{section: Outro}
King of the…
| [C] | [F] | [G7] | [C] |`,
  },
  {
    title: "Achy Breaky Heart",
    artist: "Billy Ray Cyrus",
    key: "A",
    capo: 0,
    bpm: 122,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [E] | [A] |

{section: Verse 1}
You can tell…
| [A] | [A] |
You…
| [A] | [E] |
Or…
| [E] | [E] |
And…
| [E] | [A] |

{section: Chorus}
Don't tell my…
| [A] | [A] |
I…
| [A] | [E] |
And…
| [E] | [E] |
He…
| [E] | [A] |

{section: Verse 2}
You can tell…
| [A] | [A] |
Or…
| [A] | [E] |
Or…
| [E] | [E] |
He…
| [E] | [A] |

{section: Verse 3}
Or tell your…
| [A] | [A] |
Myself…
| [A] | [E] |
Or…
| [E] | [E] |
It…
| [E] | [A] |

{section: Chorus}
Don't tell my…
| [A] | [A] |
I…
| [A] | [E] |
And…
| [E] | [E] |
He…
| [E] | [A] |

{section: Solo}
| [A] | [A] | [A] | [E] |
| [E] | [E] | [E] | [A] |

{section: Chorus}
Don't tell my…
| [A] | [A] |
I…
| [A] | [E] |
And…
| [E] | [E] |
He…
| [E] | [A] |

{section: Chorus}
Don't tell my…
| [A] | [A] |
I…
| [A] | [E] |
And…
| [E] | [E] |
He…
| [E] | [A] |`,
  },
  {
    title: "Margaritaville",
    artist: "Jimmy Buffett",
    key: "D",
    capo: 0,
    bpm: 126,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |

{section: Verse 1}
Nibblin' on sponge…
| [D] | [D] | [D] | [D] |
All…
| [D] | [D] | [A] | [A] |
Strummin'…
| [A] | [A] | [A] | [A] |
Smell…
| [A] | [A] | [D] | [D] |

{section: Chorus}
Wastin' away again…
| [G] | [A] | [D] | [D] |
Searchin'…
| [G] | [A] | [D] | [D] |
Some…
| [G] | [A] | [D] | [G] |
But…
| [G] | [A] | [D] | [D] |

{section: Verse 2}
Don't know the…
| [D] | [D] | [D] | [D] |
With…
| [D] | [D] | [A] | [A] |
But…
| [A] | [A] | [A] | [A] |
How…
| [A] | [A] | [D] | [D] |

{section: Chorus}
Wastin' away again…
| [G] | [A] | [D] | [D] |
Searchin'…
| [G] | [A] | [D] | [D] |
Some…
| [G] | [A] | [D] | [G] |
Now…
| [G] | [A] | [D] | [D] |

{section: Verse 3}
I blew out…
| [D] | [D] | [D] | [D] |
Cut…
| [D] | [D] | [A] | [A] |
But…
| [A] | [A] | [A] | [A] |
That…
| [A] | [A] | [D] | [D] |

{section: Chorus}
Wastin' away again…
| [G] | [A] | [D] | [D] |
Searchin'…
| [G] | [A] | [D] | [D] |
Yes…
| [G] | [A] | [D] | [G] |
But…
| [G] | [A] | [D] | [D] |`,
  },
  {
    title: "Rocky Top",
    artist: "The Osborne Brothers",
    key: "G",
    capo: 0,
    bpm: 150,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] [G] | [G] [Em] | [D] [G] |

{section: Verse 1}
Wish that I…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Down…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Ain't…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Ain't…
| [G] | [C] [G] | [G] [Em] | [D] [G] |

{section: Chorus}
Rocky Top, you'll…
| [Em] | [D] |
Home…
| [F] | [C] |
Good…
| [G] | [G] |
Rocky…
| [D] | [G] |
Rocky…
| [D] | [G] |

{section: Verse 2}
Once two strangers…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Lookin'…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Strangers…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Reckon…
| [G] | [C] [G] | [G] [Em] | [D] [G] |

{section: Chorus}
Rocky Top, you'll…
| [Em] | [D] |
Home…
| [F] | [C] |
Good…
| [G] | [G] |
Rocky…
| [D] | [G] |
Rocky…
| [D] | [G] |

{section: Verse 3}
I've had years…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Trapped…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
All…
| [G] | [C] [G] | [G] [Em] | [D] [G] |
Can't…
| [G] | [C] [G] | [G] [Em] | [D] [G] |

{section: Chorus}
Rocky Top, you'll…
| [Em] | [D] |
Home…
| [F] | [C] |
Good…
| [G] | [G] |
Rocky…
| [D] | [G] |
Rocky…
| [D] | [G] |`,
  },
  {
    title: "Roll in My Sweet Baby's Arms",
    artist: "Flatt & Scruggs",
    key: "G",
    capo: 0,
    bpm: 140,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [G] | [D] |
| [G] | [C] [G] | [G] [D] | [G] |

{section: Chorus}
Roll in my…
| [G] | [G] |
Roll…
| [G] | [D] |
Lay…
| [G] | [C] [G] |
Roll…
| [G] [D] | [G] |

{section: Verse 1}
Ain't gonna work…
| [G] | [G] |
Ain't…
| [G] | [D] |
Lay…
| [G] | [C] [G] |
Roll…
| [G] [D] | [G] |

{section: Chorus}
Roll in my…
| [G] | [G] |
Roll…
| [G] | [D] |
Lay…
| [G] | [C] [G] |
Roll…
| [G] [D] | [G] |

{section: Solo}
| [G] | [G] | [G] | [D] |
| [G] | [C] [G] | [G] [D] | [G] |

{section: Verse 2}
Where was you…
| [G] | [G] |
While…
| [G] | [D] |
Walkin'…
| [G] | [C] [G] |
Wouldn't…
| [G] [D] | [G] |

{section: Chorus}
Roll in my…
| [G] | [G] |
Roll…
| [G] | [D] |
Lay…
| [G] | [C] [G] |
Roll…
| [G] [D] | [G] |

{section: Verse 3}
Sometimes there's a…
| [G] | [G] |
Sometimes…
| [G] | [D] |
Sometimes…
| [G] | [C] [G] |
But…
| [G] [D] | [G] |

{section: Chorus}
Roll in my…
| [G] | [G] |
Roll…
| [G] | [D] |
Lay…
| [G] | [C] [G] |
Roll…
| [G] [D] | [G] |`,
  },
  {
    title: "Act Naturally",
    artist: "Buck Owens",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [D] | [G] |

{section: Verse 1}
They're gonna put…
| [G] | [G] |
They're…
| [G] | [D] |
We'll…
| [G] | [G] |
And…
| [D] | [G] |

{section: Chorus}
Well, I'll bet…
| [D] | [D] | [G] | [G] |
Might…
| [D] | [D] | [G] | [G] |
The…
| [D] | [D] | [G] | [G] |
'Cause…
| [A] | [A] | [D] | [D7] |

{section: Verse 2}
We'll make the…
| [G] | [G] |
And…
| [G] | [D] |
I'll…
| [G] | [G] |
All…
| [D] | [G] |

{section: Solo}
| [G] | [G] | [G] | [D] |
| [G] | [G] | [D] | [G] |

{section: Chorus}
Well, I'll bet…
| [D] | [D] | [G] | [G] |
Might…
| [D] | [D] | [G] | [G] |
The…
| [D] | [D] | [G] | [G] |
'Cause…
| [A] | [A] | [D] | [D7] |

{section: Verse 3}
Well, I hope…
| [G] | [G] |
Then…
| [G] | [D] |
The…
| [G] | [G] |
And…
| [D] | [G] |`,
  },
  {
    title: "Ghost Riders in the Sky",
    artist: "Johnny Cash",
    key: "Am",
    capo: 0,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [C] | [C] |

{section: Verse 1}
An old cowpoke…
| [Am] | [Am] | [C] | [C] |
Upon…
| [Am] | [Am] | [C] | [C] |
When…
| [Am] | [Am] | [Am] | [Am] |
A-plowin'…
| [F] | [F] | [Am] | [Am] |

{section: Chorus}
Yippie-yi-ay…
| [Am] | [C] | [Am] | [C] |
Ghost…
| [F] | [F] | [Am] | [Am] |

{section: Verse 2}
Their brands were…
| [Am] | [Am] | [C] | [C] |
Their…
| [Am] | [Am] | [C] | [C] |
A…
| [Am] | [Am] | [Am] | [Am] |
For…
| [F] | [F] | [Am] | [Am] |

{section: Chorus}
Yippie-yi-ay…
| [Am] | [C] | [Am] | [C] |
Ghost…
| [F] | [F] | [Am] | [Am] |

{section: Verse 3}
Their faces gaunt…
| [Am] | [Am] | [C] | [C] |
He's…
| [Am] | [Am] | [C] | [C] |
'Cause…
| [Am] | [Am] | [Am] | [Am] |
On…
| [F] | [F] | [Am] | [Am] |

{section: Chorus}
Yippie-yi-ay…
| [Am] | [C] | [Am] | [C] |
Ghost…
| [F] | [F] | [Am] | [Am] |

{section: Verse 4}
As the riders…
| [Am] | [Am] | [C] | [C] |
If…
| [Am] | [Am] | [C] | [C] |
Then…
| [Am] | [Am] | [Am] | [Am] |
Tryin'…
| [F] | [F] | [Am] | [Am] |

{section: Chorus}
Yippie-yi-ay…
| [Am] | [C] | [Am] | [C] |
Ghost…
| [F] | [F] | [Am] | [Am] |

{section: Outro}
| [F] | [F] | [Am] | [Am] |`,
  },
  {
    title: "Sixteen Tons",
    artist: "Tennessee Ernie Ford",
    key: "Am",
    capo: 0,
    bpm: 90,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [Am] | [Am] |

{section: Verse 1}
Some people say…
| [Am] | [Am] |
A…
| [Am] | [Am] |
Muscle…
| [Dm] | [Am] |
A…
| [E7] | [Am] |

{section: Chorus}
You load sixteen…
| [Am] | [Am] |
Another…
| [Am] | [Am] |
Saint…
| [Dm] | [Am] |
I…
| [E7] | [Am] |

{section: Verse 2}
I was born…
| [Am] | [Am] |
I…
| [Am] | [Am] |
I…
| [Dm] | [Am] |
And…
| [E7] | [Am] |

{section: Chorus}
You load sixteen…
| [Am] | [Am] |
Another…
| [Am] | [Am] |
Saint…
| [Dm] | [Am] |
I…
| [E7] | [Am] |

{section: Verse 3}
I was born…
| [Am] | [Am] |
Fightin'…
| [Am] | [Am] |
I…
| [Dm] | [Am] |
Cain't…
| [E7] | [Am] |

{section: Chorus}
You load sixteen…
| [Am] | [Am] |
Another…
| [Am] | [Am] |
Saint…
| [Dm] | [Am] |
I…
| [E7] | [Am] |

{section: Verse 4}
If you see…
| [Am] | [Am] |
A…
| [Am] | [Am] |
One…
| [Dm] | [Am] |
If…
| [E7] | [Am] |

{section: Chorus}
You load sixteen…
| [Am] | [Am] |
Another…
| [Am] | [Am] |
Saint…
| [Dm] | [Am] |
I…
| [E7] | [Am] |`,
  },
  {
    title: "Bye Bye Love",
    artist: "The Everly Brothers",
    key: "A",
    capo: 0,
    bpm: 170,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Chorus}
Bye bye love…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [E] | [A] |

{section: Verse 1}
There goes my…
| [E] | [A] |
She…
| [E] | [A] |
She…
| [D] | [E] | [A] | [A] |
Goodbye…
| [D] | [E] | [A] | [A] |

{section: Chorus}
Bye bye love…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [E] | [A] |

{section: Verse 2}
I'm through with…
| [E] | [A] |
I'm…
| [E] | [A] |
And…
| [D] | [E] | [A] | [A] |
My…
| [D] | [E] | [A] | [A] |

{section: Chorus}
Bye bye love…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [D] | [A] |
Bye…
| [D] | [A] |
Hello…
| [D] | [A] |
I…
| [E] | [A] |
Bye…
| [E] | [A] |

{section: Outro}
Bye bye my…
| [E] | [A] | [E] | [A] |`,
  },
  {
    title: "You Are My Sunshine",
    artist: "Jimmie Davis",
    key: "G",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Verse 1}
The other night…
| [G] | [G] | [G] | [G7] |
I…
| [C] | [C] | [G] | [G] |
When…
| [C] | [C] | [G] | [G] |
So…
| [G] | [D7] | [G] | [G] |

{section: Chorus}
You are my…
| [G] | [G] | [G] | [G7] |
You…
| [C] | [C] | [G] | [G] |
You'll…
| [C] | [C] | [G] | [G] |
Please…
| [G] | [D7] | [G] | [G] |

{section: Verse 2}
I'll always love…
| [G] | [G] | [G] | [G7] |
If…
| [C] | [C] | [G] | [G] |
But…
| [C] | [C] | [G] | [G] |
You'll…
| [G] | [D7] | [G] | [G] |

{section: Chorus}
You are my…
| [G] | [G] | [G] | [G7] |
You…
| [C] | [C] | [G] | [G] |
You'll…
| [C] | [C] | [G] | [G] |
Please…
| [G] | [D7] | [G] | [G] |

{section: Verse 3}
You told me…
| [G] | [G] | [G] | [G7] |
And…
| [C] | [C] | [G] | [G] |
But…
| [C] | [C] | [G] | [G] |
You…
| [G] | [D7] | [G] | [G] |

{section: Chorus}
You are my…
| [G] | [G] | [G] | [G7] |
You…
| [C] | [C] | [G] | [G] |
You'll…
| [C] | [C] | [G] | [G] |
Please…
| [G] | [D7] | [G] | [G] |`,
  },
  {
    title: "I'll Fly Away",
    artist: "Alison Krauss & Gillian Welch",
    key: "G",
    capo: 0,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [C] | [G] |
| [G] | [G] | [D] | [G] |

{section: Verse 1}
Some glad morning…
| [G] | [G] |
I'll…
| [C] | [G] |
To…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Chorus}
I'll fly away…
| [G] | [G] |
I'll…
| [C] | [G] |
When…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Verse 2}
When the shadows…
| [G] | [G] |
I'll…
| [C] | [G] |
Like…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Chorus}
I'll fly away…
| [G] | [G] |
I'll…
| [C] | [G] |
When…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Verse 3}
Just a few…
| [G] | [G] |
I'll…
| [C] | [G] |
To…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Chorus}
I'll fly away…
| [G] | [G] |
I'll…
| [C] | [G] |
When…
| [G] | [G] |
I'll…
| [D] | [G] |

{section: Chorus}
I'll fly away…
| [G] | [G] |
I'll…
| [C] | [G] |
When…
| [G] | [G] |
I'll…
| [D] | [G] |`,
  },
  {
    title: "Keep on the Sunny Side",
    artist: "The Carter Family",
    key: "G",
    capo: 0,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] [G] | [D] | [G] |

{section: Verse 1}
There's a dark…
| [G] | [G] |
There's…
| [G] | [D] |
Though…
| [G] | [G] |
The…
| [D] | [G] |

{section: Chorus}
Keep on the…
| [G] | [C] [G] |
Keep…
| [G] | [D] |
It…
| [G] | [C] [G] |
If…
| [D] | [G] |

{section: Verse 2}
Oh, the storm…
| [G] | [G] |
Crushing…
| [G] | [D] |
Clouds…
| [G] | [G] |
The…
| [D] | [G] |

{section: Chorus}
Keep on the…
| [G] | [C] [G] |
Keep…
| [G] | [D] |
It…
| [G] | [C] [G] |
If…
| [D] | [G] |

{section: Verse 3}
Let us greet…
| [G] | [G] |
Though…
| [G] | [D] |
Let…
| [G] | [G] |
Who…
| [D] | [G] |

{section: Chorus}
Keep on the…
| [G] | [C] [G] |
Keep…
| [G] | [D] |
It…
| [G] | [C] [G] |
If…
| [D] | [G] |`,
  },
  {
    title: "Wabash Cannonball",
    artist: "Roy Acuff",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [C] | [C] |
| [D] | [D] | [G] | [G] |

{section: Verse 1}
From the great…
| [G] | [G] | [C] | [C] |
From…
| [D] | [D] | [G] | [G] |
She's…
| [G] | [G] | [C] | [C] |
She's…
| [D] | [D] | [G] | [G] |

{section: Chorus}
Listen to the…
| [G] | [G] | [C] | [C] |
As…
| [D] | [D] | [G] | [G] |
Hear…
| [G] | [G] | [C] | [C] |
You're…
| [D] | [D] | [G] | [G] |

{section: Verse 2}
Now the eastern…
| [G] | [G] | [C] | [C] |
From…
| [D] | [D] | [G] | [G] |
Through…
| [G] | [G] | [C] | [C] |
No…
| [D] | [D] | [G] | [G] |

{section: Chorus}
Listen to the…
| [G] | [G] | [C] | [C] |
As…
| [D] | [D] | [G] | [G] |
Hear…
| [G] | [G] | [C] | [C] |
You're…
| [D] | [D] | [G] | [G] |

{section: Verse 3}
Here's to Daddy…
| [G] | [G] | [C] | [C] |
And…
| [D] | [D] | [G] | [G] |
His…
| [G] | [G] | [C] | [C] |
We'll…
| [D] | [D] | [G] | [G] |

{section: Chorus}
Listen to the…
| [G] | [G] | [C] | [C] |
As…
| [D] | [D] | [G] | [G] |
Hear…
| [G] | [G] | [C] | [C] |
You're…
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Worried Man Blues",
    artist: "The Carter Family",
    key: "G",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Chorus}
It takes a…
| [G] | [G] |
It…
| [C] | [G] |
It…
| [G] | [G] |
I'm…
| [D] | [G] |

{section: Verse 1}
I went across…
| [G] | [G] |
I…
| [C] | [G] |
I…
| [G] | [G] |
When…
| [D] | [G] |

{section: Chorus}
It takes a…
| [G] | [G] |
It…
| [C] | [G] |
It…
| [G] | [G] |
I'm…
| [D] | [G] |

{section: Verse 2}
Twenty-nine links of…
| [G] | [G] |
Twenty-nine…
| [C] | [G] |
Twenty-nine…
| [G] | [G] |
And…
| [D] | [G] |

{section: Chorus}
It takes a…
| [G] | [G] |
It…
| [C] | [G] |
It…
| [G] | [G] |
I'm…
| [D] | [G] |

{section: Verse 3}
I asked the…
| [G] | [G] |
I…
| [C] | [G] |
I…
| [G] | [G] |
Twenty-one…
| [D] | [G] |

{section: Chorus}
It takes a…
| [G] | [G] |
It…
| [C] | [G] |
It…
| [G] | [G] |
I'm…
| [D] | [G] |

{section: Verse 4}
The train arrived…
| [G] | [G] |
The…
| [C] | [G] |
The…
| [G] | [G] |
The…
| [D] | [G] |

{section: Chorus}
It takes a…
| [G] | [G] |
It…
| [C] | [G] |
It…
| [G] | [G] |
I'm…
| [D] | [G] |`,
  },
  {
    title: "Nine Pound Hammer",
    artist: "Merle Travis",
    key: "G",
    capo: 0,
    bpm: 128,
    body: `{time: 4/4}
{section: Verse 1}
This nine pound…
| [G] | [C] | [G] | [G] |
For…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Roll on, buddy…
| [G] | [C] | [G] | [G] |
How…
| [G] | [D] | [G] | [G] |

{section: Verse 2}
Ain't one hammer…
| [G] | [C] | [G] | [G] |
That…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Roll on, buddy…
| [G] | [C] | [G] | [G] |
How…
| [G] | [D] | [G] | [G] |

{section: Solo}
| [G] | [C] | [G] | [G] |
| [G] | [D] | [G] | [G] |

{section: Verse 3}
I'm goin' on…
| [G] | [C] | [G] | [G] |
And…
| [G] | [D] | [G] | [G] |

{section: Chorus}
Roll on, buddy…
| [G] | [C] | [G] | [G] |
How…
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "You Ain't Goin' Nowhere",
    artist: "The Byrds",
    key: "G",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Am] | [C] | [G] |

{section: Verse 1}
Clouds so swift…
| [G] | [Am] |
Gate…
| [C] | [G] |
Get…
| [G] | [Am] |
You…
| [C] | [G] |

{section: Chorus}
Ooh-wee, ride me…
| [G] | [Am] |
Tomorrow's…
| [C] | [G] |
Oh…
| [G] | [Am] |
Down…
| [C] | [G] |

{section: Verse 2}
I don't care…
| [G] | [Am] |
Morning…
| [C] | [G] |
Pick…
| [G] | [Am] |
You…
| [C] | [G] |

{section: Chorus}
Ooh-wee, ride me…
| [G] | [Am] |
Tomorrow's…
| [C] | [G] |
Oh…
| [G] | [Am] |
Down…
| [C] | [G] |

{section: Verse 3}
Buy me a…
| [G] | [Am] |
Tailgates…
| [C] | [G] |
Strap…
| [G] | [Am] |
You…
| [C] | [G] |

{section: Chorus}
Ooh-wee, ride me…
| [G] | [Am] |
Tomorrow's…
| [C] | [G] |
Oh…
| [G] | [Am] |
Down…
| [C] | [G] |

{section: Verse 4}
Genghis Khan, he…
| [G] | [Am] |
All…
| [C] | [G] |
We'll…
| [G] | [Am] |
When…
| [C] | [G] |

{section: Chorus}
Ooh-wee, ride me…
| [G] | [Am] |
Tomorrow's…
| [C] | [G] |
Oh…
| [G] | [Am] |
Down…
| [C] | [G] |`,
  },
  {
    title: "City of New Orleans",
    artist: "Willie Nelson",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Verse 1}
Ridin' on the…
| [C] | [G] | [C] | [C] |
Illinois…
| [Am] | [F] | [C] | [G] |
Fifteen…
| [C] | [G] | [C] | [C] |
Three…
| [Am] | [G] | [C] | [C] |
All…
| [Am] | [Am] |
The…
| [Em] | [Em] |
Rolls…
| [G] | [G] | [D] | [D] |
Passin'…
| [Am] | [Am] |
Freight…
| [Em] | [Em] |
And…
| [G] | [G7] | [C] | [C] |

{section: Chorus}
Good morning, America…
| [F] | [G] | [C] | [C] |
Don't…
| [Am] | [F] | [C] | [G] |
I'm…
| [C] | [G] | [Am] | [Am] |
I'll…
| [F] | [G] | [C] | [C] |

{section: Verse 2}
Dealin' card games…
| [C] | [G] | [C] | [C] |
Penny…
| [Am] | [F] | [C] | [G] |
Pass…
| [C] | [G] | [C] | [C] |
Feel…
| [Am] | [G] | [C] | [C] |
And…
| [Am] | [Am] |
And…
| [Em] | [Em] |
Ride…
| [G] | [G] | [D] | [D] |
Mothers…
| [Am] | [Am] |
Are…
| [Em] | [Em] |
And…
| [G] | [G7] | [C] | [C] |

{section: Chorus}
Good morning, America…
| [F] | [G] | [C] | [C] |
Don't…
| [Am] | [F] | [C] | [G] |
I'm…
| [C] | [G] | [Am] | [Am] |
I'll…
| [F] | [G] | [C] | [C] |

{section: Verse 3}
Nighttime on the…
| [C] | [G] | [C] | [C] |
Changing…
| [Am] | [F] | [C] | [G] |
Halfway…
| [C] | [G] | [C] | [C] |
Through…
| [Am] | [G] | [C] | [C] |
And…
| [Am] | [Am] |
To…
| [Em] | [Em] |
And…
| [G] | [G] | [D] | [D] |
The…
| [Am] | [Am] |
The…
| [Em] | [Em] |
This…
| [G] | [G7] | [C] | [C] |

{section: Chorus}
Good night, America…
| [F] | [G] | [C] | [C] |
Don't…
| [Am] | [F] | [C] | [G] |
I'm…
| [C] | [G] | [Am] | [Am] |
I'll…
| [F] | [G] | [C] | [C] |`,
  },
  {
    title: "Wreck of the Old 97",
    artist: "Johnny Cash",
    key: "G",
    capo: 0,
    bpm: 180,
    body: `{time: 4/4}
{section: Verse 1}
Well, they gave…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 2}
Then he turned…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 3}
It's a mighty…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Solo}
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 4}
He was goin'…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |

{section: Verse 5}
They found him…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Twist and Shout",
    artist: "The Beatles",
    key: "D",
    capo: 0,
    bpm: 124,
    body: `{time: 4/4}
{section: Intro}
| [D] [G] | [A] | [D] [G] | [A] |

{section: Verse 1}
Well, shake it…
| [D] [G] | [A] |
Twist…
| [D] [G] | [A] |
C'mon…
| [D] [G] | [A] |
Come…
| [D] [G] | [A] |

{section: Verse 2}
Well, work it…
| [D] [G] | [A] |
You…
| [D] [G] | [A] |
You…
| [D] [G] | [A] |
Just…
| [D] [G] | [A] |

{section: Build}
Ahh…
| [A7] | [A7] | [A7] | [A7] |

{section: Verse 3}
Well, shake it…
| [D] [G] | [A] |
Twist…
| [D] [G] | [A] |
C'mon…
| [D] [G] | [A] |
Come…
| [D] [G] | [A] |

{section: Verse 4}
You know you…
| [D] [G] | [A] |
You…
| [D] [G] | [A] |
Come…
| [D] [G] | [A] |
And…
| [D] [G] | [A] |

{section: Build}
Ahh…
| [A7] | [A7] | [A7] | [A7] |

{section: Outro}
Well, shake it…
| [D] [G] | [A] |
Well…
| [D] [G] | [A] |
Well…
| [D] [G] | [A] |
Ahh…
| [A7] | [A7] |
| [D] |`,
  },
  {
    title: "Love Me Do",
    artist: "The Beatles",
    key: "G",
    capo: 0,
    bpm: 148,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [C] |
| [G] | [C] | [G] | [C] |

{section: Verse 1}
Love, love me…
| [G] | [C] |
You…
| [G] | [C] |
I'll…
| [G] | [C] |
So…
| [C] | [G] |

{section: Verse 2}
Love, love me…
| [G] | [C] |
You…
| [G] | [C] |
I'll…
| [G] | [C] |
So…
| [C] | [G] |

{section: Bridge}
Someone to love…
| [D] | [D] |
Somebody…
| [C] | [G] |
Someone…
| [D] | [D] |
Someone…
| [C] | [G] |

{section: Verse 3}
Love, love me…
| [G] | [C] |
You…
| [G] | [C] |
I'll…
| [G] | [C] |
So…
| [C] | [G] |

{section: Solo}
| [D] | [D] | [C] | [G] |
| [D] | [D] | [C] | [G] |

{section: Verse 4}
Love, love me…
| [G] | [C] |
You…
| [G] | [C] |
I'll…
| [G] | [C] |
So…
| [C] | [G] |

{section: Outro}
Yeah, love me…
| [G] | [C] |
Whoa…
| [G] | [C] |
| [G] | [C] | [G] | [G] |`,
  },
  {
    title: "Can't Buy Me Love",
    artist: "The Beatles",
    key: "C",
    capo: 0,
    bpm: 172,
    body: `{time: 4/4}
{section: Intro}
Can't buy me…
| [Em] | [Am] | [Em] | [Am] |
Can't…
| [Dm] | [G7] |

{section: Verse 1}
I'll buy you…
| [C7] | [C7] | [C7] | [C7] |
I'll…
| [F7] | [F7] | [C7] | [C7] |
'Cause…
| [G7] | [F7] | [C7] | [C7] |

{section: Verse 2}
I'll give you…
| [C7] | [C7] | [C7] | [C7] |
I…
| [F7] | [F7] | [C7] | [C7] |
I…
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
Can't buy me…
| [Em] | [Am] | [C] | [C] |
Can't…
| [Em] | [Am] | [Dm] | [G7] |

{section: Verse 3}
Say you don't…
| [C7] | [C7] | [C7] | [C7] |
Tell…
| [F7] | [F7] | [C7] | [C7] |
I…
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
Can't buy me…
| [Em] | [Am] | [C] | [C] |
Can't…
| [Em] | [Am] | [Dm] | [G7] |

{section: Solo}
| [C7] | [C7] | [C7] | [C7] |
| [F7] | [F7] | [C7] | [C7] |
| [G7] | [F7] | [C7] | [C7] |

{section: Chorus}
Can't buy me…
| [Em] | [Am] | [C] | [C] |
Can't…
| [Em] | [Am] | [Dm] | [G7] |

{section: Outro}
Can't buy me…
| [Em] | [Am] | [Em] | [Am] |
Can't…
| [Dm] | [G7] | [C] | [C] |`,
  },
  {
    title: "Yellow Submarine",
    artist: "The Beatles",
    key: "G",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Verse 1}
In the town…
| [D] [C] | [G] |
Lived…
| [Em] [Am] | [C] [D] |
And…
| [D] [C] | [G] |
In…
| [Em] [Am] | [C] [D] |

{section: Verse 2}
So we sailed…
| [D] [C] | [G] |
Till…
| [Em] [Am] | [C] [D] |
And…
| [D] [C] | [G] |
In…
| [Em] [Am] | [C] [D] |

{section: Chorus}
We all live…
| [G] | [D] |
Yellow…
| [D] | [G] |
We…
| [G] | [D] |
Yellow…
| [D] | [G] |

{section: Verse 3}
And our friends…
| [D] [C] | [G] |
Many…
| [Em] [Am] | [C] [D] |
And…
| [D] [C] | [G] | [Em] [Am] | [C] [D] |

{section: Chorus}
We all live…
| [G] | [D] |
Yellow…
| [D] | [G] |
We…
| [G] | [D] |
Yellow…
| [D] | [G] |

{section: Interlude}
| [G] | [D] | [D] | [G] |
| [G] | [D] | [D] | [G] |

{section: Verse 4}
As we live…
| [D] [C] | [G] |
Every…
| [Em] [Am] | [C] [D] |
Sky…
| [D] [C] | [G] |
In…
| [Em] [Am] | [C] [D] |

{section: Chorus}
We all live…
| [G] | [D] |
Yellow…
| [D] | [G] |
We…
| [G] | [D] |
Yellow…
| [D] | [G] |
We…
| [G] | [D] |
Yellow…
| [D] | [G] |
We…
| [G] | [D] |
Yellow…
| [D] | [G] |`,
  },
  {
    title: "Ob-La-Di, Ob-La-Da",
    artist: "The Beatles",
    key: "C",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] |

{section: Verse 1}
Desmond has a…
| [C] | [C] | [G] | [G] |
Molly…
| [G7] | [G7] | [C] | [C] |
Desmond…
| [C] | [C7] | [F] | [F] |
And…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Ob-la-di, ob-la-da…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |
Ob-la-di…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |

{section: Verse 2}
Desmond takes a…
| [C] | [C] | [G] | [G] |
Buys…
| [G7] | [G7] | [C] | [C] |
Takes…
| [C] | [C7] | [F] | [F] |
And…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Ob-la-di, ob-la-da…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |
Ob-la-di…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |

{section: Bridge}
In a couple…
| [F] | [F] | [C] | [C] |
With…
| [F] | [F] | [C] | [G] |

{section: Verse 3}
Happy ever after…
| [C] | [C] | [G] | [G] |
Desmond…
| [G7] | [G7] | [C] | [C] |
Molly…
| [C] | [C7] | [F] | [F] |
And…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Ob-la-di, ob-la-da…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |
Ob-la-di…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |

{section: Bridge}
In a couple…
| [F] | [F] | [C] | [C] |
With…
| [F] | [F] | [C] | [G] |

{section: Verse 4}
Happy ever after…
| [C] | [C] | [G] | [G] |
Molly…
| [G7] | [G7] | [C] | [C] |
Desmond…
| [C] | [C7] | [F] | [F] |
And…
| [C] | [G] | [C] | [C] |

{section: Chorus}
Ob-la-di, ob-la-da…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |
Ob-la-di…
| [C] | [G] | [Am] | [Am] |
La-la…
| [C] | [G] | [C] | [C] |

{section: Outro}
And if you…
| [C] | [G] | [Am] | [Am] |
Take…
| [C] | [G] | [C] | [C] |`,
  },
  {
    title: "Get Back",
    artist: "The Beatles",
    key: "A",
    capo: 0,
    bpm: 123,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |

{section: Verse 1}
Jojo was a…
| [A] | [A] |
But…
| [A] | [D] [A] |
Jojo…
| [A] | [A] |
For…
| [A] | [D] [A] |

{section: Chorus}
Get back, get…
| [A] | [A] |
Get…
| [A] | [D] [A] |
Get…
| [A] | [A] |
Get…
| [A] | [D] [A] |

{section: Solo}
| [A] | [A] | [A] | [D] [A] |
| [A] | [A] | [A] | [D] [A] |

{section: Chorus}
Get back, get…
| [A] | [A] |
Get…
| [A] | [D] [A] |
Get…
| [A] | [A] |
Get…
| [A] | [D] [A] |

{section: Verse 2}
Sweet Loretta Martin…
| [A] | [A] |
But…
| [A] | [D] [A] |
All…
| [A] | [A] |
But…
| [A] | [D] [A] |

{section: Chorus}
Get back, get…
| [A] | [A] |
Get…
| [A] | [D] [A] |
Get…
| [A] | [A] |
Get…
| [A] | [D] [A] |

{section: Solo}
| [A] | [A] | [A] | [D] [A] |
| [A] | [A] | [A] | [D] [A] |

{section: Chorus}
Get back, get…
| [A] | [A] |
Get…
| [A] | [D] [A] |
Get…
| [A] | [A] |
Get…
| [A] | [D] [A] |

{section: Outro}
| [A] | [A] | [A] | [D] [A] |
| [A] |`,
  },
  {
    title: "I Saw Her Standing There",
    artist: "The Beatles",
    key: "E",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
Well, she was…
| [E] | [E] |
You…
| [A7] | [E] |
And…
| [E] | [E] | [B7] | [B7] |
So…
| [E] | [E7] | [A] | [C] |
When…
| [E] | [B7] | [E] | [E] |

{section: Verse 2}
Well, she looked…
| [E] | [E] |
And…
| [A7] | [E] |
That…
| [E] | [E] | [B7] | [B7] |
She…
| [E] | [E7] | [A] | [C] |
When…
| [E] | [B7] | [E] | [E] |

{section: Bridge}
Well, my heart…
| [A7] | [A7] |
When…
| [A7] | [A7] |
And…
| [B7] | [B7] | [A7] | [A7] |

{section: Verse 3}
Well, we danced…
| [E] | [E] |
And…
| [A7] | [E] |
And…
| [E] | [E] | [B7] | [B7] |
Now…
| [E] | [E7] | [A] | [C] |
When…
| [E] | [B7] | [E] | [E] |

{section: Solo}
| [E] | [E] | [A7] | [E] |
| [E] | [E] | [B7] | [B7] |
| [E] | [E7] | [A] | [C] |
| [E] | [B7] | [E] | [E] |

{section: Bridge}
Well, my heart…
| [A7] | [A7] |
When…
| [A7] | [A7] |
And…
| [B7] | [B7] | [A7] | [A7] |

{section: Verse 4}
Oh, we danced…
| [E] | [E] |
And…
| [A7] | [E] |
And…
| [E] | [E] | [B7] | [B7] |
Now…
| [E] | [E7] | [A] | [C] |
When…
| [E] | [B7] | [E] | [E] |

{section: Outro}
| [E] | [B7] | [E] | [E] |`,
  },
  {
    title: "With a Little Help from My Friends",
    artist: "The Beatles",
    key: "E",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Verse 1}
What would you…
| [E] | [B] | [F#m] | [F#m] |
Would…
| [F#m] | [B] | [E] | [E] |
Lend…
| [E] | [B] | [F#m] | [F#m] |
And…
| [F#m] | [B] | [E] | [E] |

{section: Chorus}
Oh, I get…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |

{section: Verse 2}
What do I…
| [E] | [B] | [F#m] | [F#m] |
Does…
| [F#m] | [B] | [E] | [E] |
How…
| [E] | [B] | [F#m] | [F#m] |
Are…
| [F#m] | [B] | [E] | [E] |

{section: Chorus}
Oh, I get…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |

{section: Bridge}
Do you need…
| [C#m] | [F#7] |
I…
| [E] | [D] [A] |
Could…
| [C#m] | [F#7] |
I…
| [E] | [D] [A] |

{section: Verse 3}
Would you believe…
| [E] | [B] | [F#m] | [F#m] |
Yes…
| [F#m] | [B] | [E] | [E] |
What…
| [E] | [B] | [F#m] | [F#m] |
I…
| [F#m] | [B] | [E] | [E] |

{section: Chorus}
Oh, I get…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |
Mm…
| [D] | [A] | [E] | [E] |

{section: Bridge}
Do you need…
| [C#m] | [F#7] |
I…
| [E] | [D] [A] |
Could…
| [C#m] | [F#7] |
I…
| [E] | [D] [A] |

{section: Outro}
Oh, I get…
| [D] | [A] | [E] | [E] |
With…
| [D] | [A] | [C] | [D] |
| [E] | [E] |`,
  },
  {
    title: "Nowhere Man",
    artist: "The Beatles",
    key: "E",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Verse 1}
He's a real…
| [E] | [B] |
Sitting…
| [A] | [E] |
Making…
| [F#m] | [Am] | [E] | [E] |

{section: Verse 2}
Doesn't have a…
| [E] | [B] |
Knows…
| [A] | [E] |
Isn't…
| [F#m] | [Am] | [E] | [E] |

{section: Bridge}
Nowhere man, please…
| [G#m] | [A] |
You…
| [G#m] | [A] |
Nowhere…
| [G#m] | [G#m] | [F#m] | [B7] |

{section: Verse 3}
He's as blind…
| [E] | [B] |
Just…
| [A] | [E] |
Nowhere…
| [F#m] | [Am] | [E] | [E] |

{section: Solo}
| [E] | [B] | [A] | [E] |
| [F#m] | [Am] | [E] | [E] |

{section: Bridge}
Nowhere man, don't…
| [G#m] | [A] |
Take…
| [G#m] | [A] |
Leave…
| [G#m] | [G#m] | [F#m] | [B7] |

{section: Verse 4}
He's a real…
| [E] | [B] |
Sitting…
| [A] | [E] |
Making…
| [F#m] | [Am] | [E] | [E] |

{section: Outro}
Making all his…
| [F#m] | [Am] | [E] | [E] |
Making…
| [F#m] | [Am] | [E] | [E] |`,
  },
  {
    title: "Brown Eyed Girl",
    artist: "Van Morrison",
    key: "G",
    capo: 0,
    bpm: 150,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [D] |
| [G] | [C] | [G] | [D] |

{section: Verse 1}
Hey, where did…
| [G] | [C] |
Days…
| [G] | [D] |
Down…
| [G] | [C] |
Playin'…
| [G] | [D] |
Laughing…
| [G] | [C] |
Skipping…
| [G] | [D] |
In…
| [G] | [C] |
Our…
| [G] | [D] |

{section: Chorus}
You, my brown-eyed…
| [C] | [D] | [G] | [Em] |
You…
| [C] | [D] | [G] | [D] |

{section: Interlude}
| [G] | [C] | [G] | [D] |
| [G] | [C] | [G] | [D] |

{section: Verse 2}
Whatever happened to…
| [G] | [C] |
To…
| [G] | [D] |
Going…
| [G] | [C] |
With…
| [G] | [D] |
Standing…
| [G] | [C] |
Hiding…
| [G] | [D] |
Slipping…
| [G] | [C] |
All…
| [G] | [D] |

{section: Chorus}
You, my brown-eyed…
| [C] | [D] | [G] | [Em] |
You…
| [C] | [D] | [G] | [D] |

{section: Interlude}
| [G] | [C] | [G] | [D] |
| [G] | [C] | [G] | [D] |

{section: Verse 3}
So hard to…
| [G] | [C] |
Now…
| [G] | [D] |
I…
| [G] | [C] |
My…
| [G] | [D] |
Cast…
| [G] | [C] |
Sometimes…
| [G] | [D] |
Making…
| [G] | [C] |
Behind…
| [G] | [D] |

{section: Chorus}
You, my brown-eyed…
| [C] | [D] | [G] | [Em] |
You…
| [C] | [D] | [G] | [D] |

{section: Bridge}
Do you remember…
| [D7] | [D7] |

{section: Refrain}
Sha la la…
| [G] | [C] | [G] | [D] |
Sha…
| [G] | [C] | [G] | [D] |

{section: Outro}
Sha la la…
| [G] | [C] | [G] | [D] |
Sha…
| [G] | [C] | [G] | [D] |`,
  },
  {
    title: "Gloria",
    artist: "Them",
    key: "E",
    capo: 0,
    bpm: 130,
    body: `{time: 4/4}
{section: Intro}
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Verse 1}
Like to tell…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Chorus}
G-L-O-R-I-A…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Verse 2}
She comes around…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Chorus}
G-L-O-R-I-A…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Solo}
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Verse 3}
She comes to…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Chorus}
G-L-O-R-I-A…
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |

{section: Outro}
| [E] [D] [A] | [E] [D] [A] | [E] [D] [A] | [E] [D] [A] |`,
  },
  {
    title: "House of the Rising Sun",
    artist: "The Animals",
    key: "Am",
    capo: 0,
    bpm: 76,
    body: `{time: 6/8}
{section: Intro}
| [Am] | [C] | [D] | [F] |
| [Am] | [C] | [E] | [E] |

{section: Verse 1}
There is a…
| [Am] | [C] | [D] | [F] |
They…
| [Am] | [C] | [E] | [E] |
And…
| [Am] | [C] | [D] | [F] |
And…
| [Am] | [E] | [Am] | [E] |

{section: Verse 2}
My mother was…
| [Am] | [C] | [D] | [F] |
She…
| [Am] | [C] | [E] | [E] |
My…
| [Am] | [C] | [D] | [F] |
Down…
| [Am] | [E] | [Am] | [E] |

{section: Verse 3}
Now the only…
| [Am] | [C] | [D] | [F] |
Is…
| [Am] | [C] | [E] | [E] |
And…
| [Am] | [C] | [D] | [F] |
Is…
| [Am] | [E] | [Am] | [E] |

{section: Verse 4}
Oh, mother, tell…
| [Am] | [C] | [D] | [F] |
Not…
| [Am] | [C] | [E] | [E] |
Spend…
| [Am] | [C] | [D] | [F] |
In…
| [Am] | [E] | [Am] | [E] |

{section: Organ solo}
| [Am] | [C] | [D] | [F] |
| [Am] | [C] | [E] | [E] |
| [Am] | [C] | [D] | [F] |
| [Am] | [E] | [Am] | [E] |

{section: Verse 5}
Well, I got…
| [Am] | [C] | [D] | [F] |
The…
| [Am] | [C] | [E] | [E] |
I'm…
| [Am] | [C] | [D] | [F] |
To…
| [Am] | [E] | [Am] | [E] |

{section: Verse 6}
Well, there is…
| [Am] | [C] | [D] | [F] |
They…
| [Am] | [C] | [E] | [E] |
And…
| [Am] | [C] | [D] | [F] |
And…
| [Am] | [E] | [Am] | [E] |

{section: Outro}
| [Am] | [C] | [D] | [F] |
| [Am] | [E] | [Am] | [Am] |`,
  },
  {
    title: "Sweet Home Alabama",
    artist: "Lynyrd Skynyrd",
    key: "D",
    capo: 0,
    bpm: 98,
    body: `{time: 4/4}
{section: Intro}
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Verse 1}
Big wheels keep…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Verse 2}
Well, I heard…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Chorus}
Sweet home Alabama…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Solo}
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Verse 3}
In Birmingham they…
| [F] [C] | [D] | [F] [C] | [D] |
| [F] [C] | [D] | [F] [C] | [D] |

{section: Verse 4}
Now Watergate does…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Chorus}
Sweet home Alabama…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Verse 5}
Now Muscle Shoals…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Chorus}
Sweet home Alabama…
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |

{section: Outro}
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |
| [D] [C] | [G] | [D] [C] | [G] |`,
  },
  {
    title: "Simple Man",
    artist: "Lynyrd Skynyrd",
    key: "Am",
    capo: 0,
    bpm: 62,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 1}
Mama told me…
| [C] | [G] | [Am] | [Am] |
Come…
| [C] | [G] | [Am] | [Am] |
And…
| [C] | [G] | [Am] | [Am] |
And…
| [C] | [G] | [Am] | [Am] |

{section: Verse 2}
Oh, take your…
| [C] | [G] | [Am] | [Am] |
Troubles…
| [C] | [G] | [Am] | [Am] |
Go…
| [C] | [G] | [Am] | [Am] |
And…
| [C] | [G] | [Am] | [Am] |

{section: Chorus}
And be a…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |
Baby…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |

{section: Verse 3}
Forget your lust…
| [C] | [G] | [Am] | [Am] |
All…
| [C] | [G] | [Am] | [Am] |
And…
| [C] | [G] | [Am] | [Am] |
All…
| [C] | [G] | [Am] | [Am] |

{section: Chorus}
And be a…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |
Baby…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |

{section: Solo}
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |

{section: Verse 4}
Boy, don't you…
| [C] | [G] | [Am] | [Am] |
Follow…
| [C] | [G] | [Am] | [Am] |
And…
| [C] | [G] | [Am] | [Am] |
All…
| [C] | [G] | [Am] | [Am] |

{section: Chorus}
And be a…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |
Baby…
| [C] | [G] | [Am] | [Am] |
Oh…
| [C] | [G] | [Am] | [Am] |

{section: Outro}
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |`,
  },
  {
    title: "Free Bird",
    artist: "Lynyrd Skynyrd",
    key: "G",
    capo: 0,
    bpm: 60,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D/F#] | [Em] | [Em] |
| [F] | [C] | [D] | [D] |
| [G] | [D/F#] | [Em] | [Em] |
| [F] | [C] | [D] | [D] |

{section: Verse 1}
If I leave…
| [G] | [D/F#] | [Em] | [Em] |
Would…
| [F] | [C] | [D] | [D] |
For…
| [G] | [D/F#] | [Em] | [Em] |
'Cause…
| [F] | [C] | [D] | [D] |

{section: Chorus}
'Cause I'm as…
| [G] | [D/F#] | [Em] | [Em] |
And…
| [F] | [C] | [D] | [D] |

{section: Tag}
Lord knows I…
| [F] | [C] | [D] | [D] |
Lord…
| [F] | [C] | [D] | [D] |

{section: Interlude}
| [G] | [D/F#] | [Em] | [Em] |
| [F] | [C] | [D] | [D] |

{section: Verse 2}
Bye-bye, it's been…
| [G] | [D/F#] | [Em] | [Em] |
Though…
| [F] | [C] | [D] | [D] |
But…
| [G] | [D/F#] | [Em] | [Em] |
'Cause…
| [F] | [C] | [D] | [D] |

{section: Chorus}
'Cause I'm as…
| [G] | [D/F#] | [Em] | [Em] |
And…
| [F] | [C] | [D] | [D] |

{section: Tag}
Lord knows I…
| [F] | [C] | [D] | [D] |
Lord…
| [F] | [C] | [D] | [D] |

{section: Slide solo}
| [G] | [D/F#] | [Em] | [Em] |
| [F] | [C] | [D] | [D] |
| [G] | [D/F#] | [Em] | [Em] |
| [F] | [C] | [D] | [D] |

{section: Outro solo (fast)}
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |
| [G] | [Bb] | [C] | [C] |`,
  },
  {
    title: "Daydream Believer",
    artist: "The Monkees",
    key: "G",
    capo: 2,
    bpm: 132,
    body: `{time: 4/4}
{section: Verse 1}
Oh, I could…
| [G] | [Am] |
Of…
| [Bm] | [C] |
The…
| [G] | [Em] | [A7] | [D7] |
But…
| [G] | [Am] |
Wipe…
| [Bm] | [C] |
My…
| [G] | [Em] | [D7] | [G] |

{section: Chorus}
Cheer up, sleepy…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [A7] | [D7] |
Cheer…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [D7] | [G] |

{section: Verse 2}
You once thought…
| [G] | [Am] |
As…
| [Bm] | [C] |
Now…
| [G] | [Em] | [A7] | [D7] |
Oh…
| [G] | [Am] |
Without…
| [Bm] | [C] |
But…
| [G] | [Em] | [D7] | [G] |

{section: Chorus}
Cheer up, sleepy…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [A7] | [D7] |
Cheer…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [D7] | [G] |

{section: Instrumental}
| [G] | [Am] | [Bm] | [C] |
| [G] | [Em] | [A7] | [D7] |
| [G] | [Am] | [Bm] | [C] |
| [G] | [Em] | [D7] | [G] |

{section: Chorus}
Cheer up, sleepy…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [A7] | [D7] |
Cheer…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [D7] | [G] |
Cheer…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [A7] | [D7] |
Cheer…
| [C] | [D] |
Oh…
| [Em] | [C] |
To…
| [G] | [C] |
And…
| [D7] | [G] |`,
  },
  {
    title: "I'm a Believer",
    artist: "The Monkees",
    key: "G",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [G] | [G] |

{section: Verse 1}
I thought love…
| [G] | [D] | [G] | [G] |
Meant…
| [G] | [D] | [G] | [G] |
Love…
| [C] | [G] |
That's…
| [C] | [G] |
Disappointment…
| [C] | [G] | [D] | [D] |

{section: Chorus}
Then I saw…
| [G] [C] | [G] |
Now…
| [G] [C] | [G] |
Not…
| [G] [C] | [G] |
Of…
| [G] [C] | [G] |
I'm…
| [C] | [G] |
I'm…
| [C] | [G] |
I…
| [D] | [D] |

{section: Verse 2}
I thought love…
| [G] | [D] | [G] | [G] |
Seems…
| [G] | [D] | [G] | [G] |
What's…
| [C] | [G] |
All…
| [C] | [G] |
When…
| [C] | [G] | [D] | [D] |

{section: Chorus}
Then I saw…
| [G] [C] | [G] |
Now…
| [G] [C] | [G] |
Not…
| [G] [C] | [G] |
Of…
| [G] [C] | [G] |
I'm…
| [C] | [G] |
I'm…
| [C] | [G] |
I…
| [D] | [D] |

{section: Instrumental}
| [G] | [D] | [G] | [G] |
| [G] | [D] | [G] | [G] |

{section: Chorus}
Then I saw…
| [G] [C] | [G] |
Now…
| [G] [C] | [G] |
Not…
| [G] [C] | [G] |
Of…
| [G] [C] | [G] |
I'm…
| [C] | [G] |
I'm…
| [C] | [G] |
I…
| [D] | [D] |
Then…
| [G] [C] | [G] |
Now…
| [G] [C] | [G] |
Not…
| [G] [C] | [G] |
Of…
| [G] [C] | [G] |
I'm…
| [C] | [G] |
I'm…
| [C] | [G] |
I…
| [D] | [D] |`,
  },
  {
    title: "Sloop John B",
    artist: "The Beach Boys",
    key: "G",
    capo: 1,
    bpm: 124,
    body: `{time: 4/4}
{section: Verse 1}
We come on…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Chorus}
So hoist up…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Verse 2}
The first mate…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Chorus}
So hoist up…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Verse 3}
The poor cook…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |

{section: Chorus}
So hoist up…
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [G] | [G] | [D] | [D] |
| [G] | [G7] | [C] | [Am] |
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "Barbara Ann",
    artist: "The Beach Boys",
    key: "G",
    capo: 0,
    bpm: 140,
    body: `{time: 4/4}
{section: Chorus}
Ba-ba-ba, ba-Barbara…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Verse 1}
Went to a…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Chorus}
Ba-ba-ba, ba-Barbara…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Verse 2}
Played my favourite…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Chorus}
Ba-ba-ba, ba-Barbara…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Verse 3}
Went to a…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |

{section: Chorus}
Ba-ba-ba, ba-Barbara…
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |
| [G] | [G] | [G] | [G] |
| [C] | [C] | [G] | [G] |
| [D] | [C] | [G] | [G] |`,
  },
  {
    title: "That'll Be the Day",
    artist: "Buddy Holly",
    key: "A",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [E7] | [E7] | [A] | [A] |

{section: Chorus}
Well, that'll be…
| [D] | [D] | [A] | [A] |
Yes…
| [D] | [D] | [A] | [A] |
You…
| [D] | [D] | [A] | [A] |
'Cause…
| [E7] | [E7] | [A] | [A] |

{section: Verse 1}
Well, you give…
| [D] | [D] | [A] | [A] |
All…
| [D] | [D] | [A] | [A] |
Well…
| [D] | [D] |
Still…
| [A] | [A] |
That…
| [B7] | [B7] | [E7] | [E7] |

{section: Chorus}
Well, that'll be…
| [D] | [D] | [A] | [A] |
Yes…
| [D] | [D] | [A] | [A] |
You…
| [D] | [D] | [A] | [A] |
'Cause…
| [E7] | [E7] | [A] | [A] |

{section: Solo}
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |

{section: Verse 2}
When Cupid shot…
| [D] | [D] | [A] | [A] |
So…
| [D] | [D] | [A] | [A] |
You…
| [D] | [D] | [A] | [A] |
That…
| [B7] | [B7] | [E7] | [E7] |

{section: Chorus}
Well, that'll be…
| [D] | [D] | [A] | [A] |
Yes…
| [D] | [D] | [A] | [A] |
You…
| [D] | [D] | [A] | [A] |
'Cause…
| [E7] | [E7] | [A] | [A] |

{section: Outro}
That'll be the…
| [E7] | [E7] | [A] | [A] |`,
  },
  {
    title: "Johnny B. Goode",
    artist: "Chuck Berry",
    key: "A",
    capo: 1,
    bpm: 168,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 1}
Deep down in…
| [A] | [A] |
Way…
| [A] | [A] |
There…
| [D] | [D] |
Where…
| [A] | [A] |
Who…
| [E] | [E] |
But…
| [A] | [A] |

{section: Chorus}
Go, go, go…
| [A] | [A] |
Go…
| [A] | [A] |
Go…
| [D] | [D] |
Go…
| [A] | [A] |
Go…
| [E] | [E] |
Johnny…
| [A] | [A] |

{section: Verse 2}
He used to…
| [A] | [A] |
Go…
| [A] | [A] |
Oh…
| [D] | [D] |
Strumming…
| [A] | [A] |
The…
| [E] | [E] |
Oh…
| [A] | [A] |

{section: Chorus}
Go, go, go…
| [A] | [A] |
Go…
| [A] | [A] |
Go…
| [D] | [D] |
Go…
| [A] | [A] |
Go…
| [E] | [E] |
Johnny…
| [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |

{section: Verse 3}
His mother told…
| [A] | [A] |
And…
| [A] | [A] |
Many…
| [D] | [D] |
To…
| [A] | [A] |
Maybe…
| [E] | [E] |
Saying…
| [A] | [A] |

{section: Chorus}
Go, go, go…
| [A] | [A] |
Go…
| [A] | [A] |
Go…
| [D] | [D] |
Go…
| [A] | [A] |
Go…
| [E] | [E] |
Johnny…
| [A] | [A] |

{section: Outro}
| [A] | [A] | [A] | [A] |
| [D] | [D] | [A] | [A] |
| [E] | [E] | [A] | [A] |`,
  },
  {
    title: "Roll Over Beethoven",
    artist: "Chuck Berry",
    key: "D",
    capo: 0,
    bpm: 170,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 1}
I'm gonna write…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 2}
You know my…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 3}
I got the…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Solo}
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 4}
Well, if you…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Verse 5}
Roll over Beethoven…
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |

{section: Outro}
| [D] | [D] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [A] | [G] | [D] | [D] |`,
  },
  {
    title: "La Bamba",
    artist: "Ritchie Valens",
    key: "C",
    capo: 0,
    bpm: 148,
    body: `{time: 4/4}
{section: Intro}
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Verse 1}
Para bailar la…
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Verse 2}
Yo no soy…
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Chorus}
Bamba, bamba…
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Solo}
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Verse 3}
Para bailar la…
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Chorus}
Bamba, bamba…
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |

{section: Outro}
| [C] [F] | [G] | [C] [F] | [G] |
| [C] [F] | [G] | [C] [F] | [G] |`,
  },
  {
    title: "All I Have to Do Is Dream",
    artist: "The Everly Brothers",
    key: "C",
    capo: 4,
    bpm: 66,
    body: `{time: 4/4}
{section: Intro}
Dream…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |

{section: Verse 1}
When I want…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] | [C7] |

{section: Verse 2}
When I feel…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] | [C7] |

{section: Bridge}
I can make…
| [F] | [Em] | [Dm] [G] | [C] [C7] |
| [F] | [Em] | [D7] | [G] [G7] |

{section: Verse 3}
I need you…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] | [C7] |

{section: Bridge}
I can make…
| [F] | [Em] | [Dm] [G] | [C] [C7] |
| [F] | [Em] | [D7] | [G] [G7] |

{section: Verse 4}
I need you…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] [Am] | [F] [G] | [C] | [C7] |

{section: Outro}
Dream, dream, dream…
| [C] [Am] | [F] [G] | [C] [Am] | [F] [G] |
| [C] |`,
  },
  {
    title: "Rock Around the Clock",
    artist: "Bill Haley & His Comets",
    key: "A",
    capo: 0,
    bpm: 180,
    body: `{time: 4/4}
{section: Intro}
One, two, three…
| [A] | [A] |
Five…
| [A] | [A] |
Nine…
| [A] | [A] |
We're…
| [E7] | [E7] |

{section: Verse 1}
Put your glad…
| [A] | [A] |
We'll…
| [A] | [A] |
We're…
| [D7] | [D7] |
We're…
| [A] | [A] |
We're…
| [E7] | [E7] | [A] | [A] |

{section: Verse 2}
When the clock…
| [A] | [A] |
If…
| [A] | [A] |
We're…
| [D7] | [D7] |
We're…
| [A] | [A] |
We're…
| [E7] | [E7] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D7] | [D7] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |

{section: Verse 3}
When the chimes…
| [A] | [A] |
We'll…
| [A] | [A] |
We're…
| [D7] | [D7] |
We're…
| [A] | [A] |
We're…
| [E7] | [E7] | [A] | [A] |

{section: Verse 4}
When it's eight…
| [A] | [A] |
I'll…
| [A] | [A] |
We're…
| [D7] | [D7] |
We're…
| [A] | [A] |
We're…
| [E7] | [E7] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D7] | [D7] | [A] | [A] |
| [E7] | [E7] | [A] | [A] |

{section: Verse 5}
When the clock…
| [A] | [A] |
Start…
| [A] | [A] |
We're…
| [D7] | [D7] |
We're…
| [A] | [A] |
We're…
| [E7] | [E7] | [A] | [A] |

{section: Outro}
| [A] | [A] |`,
  },
  {
    title: "Shake, Rattle and Roll",
    artist: "Bill Haley & His Comets",
    key: "A",
    capo: 0,
    bpm: 176,
    body: `{time: 4/4}
{section: Intro}
| [A] | [A] | [A] | [A] |
| [D7] | [D7] | [A] | [A] |
| [E7] | [D7] | [A] | [A] |

{section: Verse 1}
Get out from…
| [A] | [A] | [A] | [A] |
Get…
| [D7] | [D7] | [A] | [A] |
Well…
| [E7] | [D7] | [A] | [A] |

{section: Chorus}
I said shake…
| [A] | [A] |
I…
| [A] | [A] |
I…
| [D7] | [D7] |
I…
| [A] | [A] |
Well…
| [E7] | [D7] | [A] | [A] |

{section: Verse 2}
Wearin' those dresses…
| [A] | [A] | [A] | [A] |
Wearin'…
| [D7] | [D7] | [A] | [A] |
You…
| [E7] | [D7] | [A] | [A] |

{section: Chorus}
I said shake…
| [A] | [A] |
I…
| [A] | [A] |
I…
| [D7] | [D7] |
I…
| [A] | [A] |
Well…
| [E7] | [D7] | [A] | [A] |

{section: Solo}
| [A] | [A] | [A] | [A] |
| [D7] | [D7] | [A] | [A] |
| [E7] | [D7] | [A] | [A] |

{section: Verse 3}
I'm like a…
| [A] | [A] | [A] | [A] |
I'm…
| [D7] | [D7] | [A] | [A] |
Well…
| [E7] | [D7] | [A] | [A] |

{section: Chorus}
I said shake…
| [A] | [A] |
I…
| [A] | [A] |
I…
| [D7] | [D7] |
I…
| [A] | [A] |
Well…
| [E7] | [D7] | [A] | [A] |

{section: Outro}
| [A] | [A] |`,
  },
  {
    title: "Hound Dog",
    artist: "Elvis Presley",
    key: "C",
    capo: 0,
    bpm: 174,
    body: `{time: 4/4}
{section: Chorus}
You ain't nothin'…
| [C] | [C] | [C] | [C] |
You…
| [F] | [F] | [C] | [C] |
Well…
| [G] | [F] | [C] | [C] |

{section: Verse 1}
Well, they said…
| [C] | [C] | [C] | [C] |
Yeah…
| [F] | [F] | [C] | [C] |
Yeah…
| [G] | [F] | [C] | [C] |

{section: Chorus}
You ain't nothin'…
| [C] | [C] | [C] | [C] |
You…
| [F] | [F] | [C] | [C] |
Well…
| [G] | [F] | [C] | [C] |

{section: Solo}
| [C] | [C] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 2}
Well, they said…
| [C] | [C] | [C] | [C] |
Yeah…
| [F] | [F] | [C] | [C] |
Yeah…
| [G] | [F] | [C] | [C] |

{section: Solo}
| [C] | [C] | [C] | [C] |
| [F] | [F] | [C] | [C] |
| [G] | [F] | [C] | [C] |

{section: Verse 3}
Well, they said…
| [C] | [C] | [C] | [C] |
Yeah…
| [F] | [F] | [C] | [C] |
Yeah…
| [G] | [F] | [C] | [C] |

{section: Chorus}
You ain't nothin'…
| [C] | [C] | [C] | [C] |
You…
| [F] | [F] | [C] | [C] |
Well…
| [G] | [F] | [C] | [C] |`,
  },
  {
    title: "California Dreamin'",
    artist: "The Mamas & the Papas",
    key: "Am",
    capo: 4,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am] | [Esus4] | [E] |

{section: Verse 1}
All the leaves…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |

{section: Chorus}
I'd be safe…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |

{section: Verse 2}
Stopped into a…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |

{section: Chorus}
You know the…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |

{section: Flute solo}
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |

{section: Verse 3}
All the leaves…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [F] [C] | [E] [Am] | [F] | [Esus4] [E] |

{section: Chorus}
If I didn't…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |

{section: Outro}
California dreamin'…
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [Am] [G] | [F] [G] | [Esus4] | [E] |
| [Fmaj7] | [Fmaj7] |`,
  },
  {
    title: "Wild Thing",
    artist: "The Troggs",
    key: "A",
    capo: 0,
    bpm: 106,
    body: `{time: 4/4}
{section: Intro}
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |

{section: Chorus}
Wild thing, you…
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |

{section: Verse}
You make everything…
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |

{section: Bridge}
Wild thing, I…
| [D] [E] | [D] [E] | [D] [E] | [D] [E] |

{section: Ocarina solo}
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |

{section: Chorus}
Wild thing, you…
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |

{section: Bridge}
Wild thing, I…
| [D] [E] | [D] [E] | [D] [E] | [D] [E] |

{section: Outro}
Wild thing, you…
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |
| [A] [D] | [E] [D] | [A] [D] | [E] [D] |`,
  },
  {
    title: "Louie Louie",
    artist: "The Kingsmen",
    key: "A",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Chorus}
Louie Louie, oh…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Verse 1}
A fine little…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Chorus}
Louie Louie, oh…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Verse 2}
Three nights and…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Chorus}
Louie Louie, oh…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Solo}
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Verse 3}
Me see Jamaica…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Chorus}
Louie Louie, oh…
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |

{section: Outro}
| [A] [D] | [Em] [D] | [A] [D] | [Em] [D] |`,
  },
  {
    title: "Hang On Sloopy",
    artist: "The McCoys",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Verse 1}
Sloopy lives in…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
And…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Chorus}
Hang on Sloopy…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
Hang…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Verse 2}
Sloopy, I don't…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
'Cause…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Chorus}
Hang on Sloopy…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
Hang…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Solo}
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Chorus}
Hang on Sloopy…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |
Hang…
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |

{section: Outro}
| [G] [C] | [D] [C] | [G] [C] | [D] [C] |`,
  },
  {
    title: "Hey Joe",
    artist: "Jimi Hendrix",
    key: "E",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Verse 1}
Hey Joe, where…
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Verse 2}
Hey Joe, I…
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Solo}
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Verse 3}
Hey Joe, I…
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Verse 4}
Hey Joe, I…
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |

{section: Outro}
| [C] [G] | [D] [A] | [E] | [E] |
| [C] [G] | [D] [A] | [E] | [E] |`,
  },
  {
    title: "All Along the Watchtower",
    artist: "Jimi Hendrix",
    key: "Am",
    capo: 4,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |

{section: Verse 1}
There must be…
| [Am] [G] | [F] [G] |
Said…
| [Am] [G] | [F] [G] |
There's…
| [Am] [G] | [F] [G] |
I…
| [Am] [G] | [F] [G] |
Businessmen…
| [Am] [G] | [F] [G] |
Plowmen…
| [Am] [G] | [F] [G] |
None…
| [Am] [G] | [F] [G] |
Know…
| [Am] [G] | [F] [G] |

{section: Verse 2}
No reason to…
| [Am] [G] | [F] [G] |
The…
| [Am] [G] | [F] [G] |
There…
| [Am] [G] | [F] [G] |
Who…
| [Am] [G] | [F] [G] |
But…
| [Am] [G] | [F] [G] |
And…
| [Am] [G] | [F] [G] |
So…
| [Am] [G] | [F] [G] |
The…
| [Am] [G] | [F] [G] |

{section: Solo}
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |

{section: Verse 3}
All along the…
| [Am] [G] | [F] [G] |
Princes…
| [Am] [G] | [F] [G] |
While…
| [Am] [G] | [F] [G] |
Barefoot…
| [Am] [G] | [F] [G] |
Well…
| [Am] [G] | [F] [G] |
A…
| [Am] [G] | [F] [G] |
Two…
| [Am] [G] | [F] [G] |
And…
| [Am] [G] | [F] [G] |

{section: Outro}
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |
| [Am] [G] | [F] [G] | [Am] [G] | [F] [G] |`,
  },
  {
    title: "The Weight",
    artist: "The Band",
    key: "A",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Verse 1}
I pulled into…
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Chorus}
Take a load…
| [A] [D] | [A] [D] | [A] [D] | [A] [D] |
| [D] | [D] |

{section: Verse 2}
I picked up…
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Chorus}
Take a load…
| [A] [D] | [A] [D] | [A] [D] | [A] [D] |
| [D] | [D] |

{section: Verse 3}
Go down, Miss…
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Chorus}
Take a load…
| [A] [D] | [A] [D] | [A] [D] | [A] [D] |
| [D] | [D] |

{section: Verse 4}
Crazy Chester followed…
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Chorus}
Take a load…
| [A] [D] | [A] [D] | [A] [D] | [A] [D] |
| [D] | [D] |

{section: Verse 5}
Catch a cannonball…
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |

{section: Chorus}
Take a load…
| [A] [D] | [A] [D] | [A] [D] | [A] [D] |
| [D] | [D] |

{section: Outro}
| [A] [C#m] | [D] [A] | [A] [C#m] | [D] [A] |`,
  },
  {
    title: "The Lion Sleeps Tonight",
    artist: "The Tokens",
    key: "G",
    capo: 0,
    bpm: 124,
    body: `{time: 4/4}
{section: Intro}
Wimoweh, a-wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |

{section: Verse 1}
In the jungle…
| [G] | [C] |
The…
| [G] | [D] |
In…
| [G] | [C] |
The…
| [G] | [D] |

{section: Chorus}
Wimoweh, a-wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |

{section: Verse 2}
Near the village…
| [G] | [C] |
The…
| [G] | [D] |
Near…
| [G] | [C] |
The…
| [G] | [D] |

{section: Chorus}
Wimoweh, a-wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |

{section: Verse 3}
Hush, my darling…
| [G] | [C] |
The…
| [G] | [D] |
Hush…
| [G] | [C] |
The…
| [G] | [D] |

{section: Chorus}
Wimoweh, a-wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |
Wimoweh…
| [G] | [C] | [G] | [D] |`,
  },
  {
    title: "Bad, Bad Leroy Brown",
    artist: "Jim Croce",
    key: "G",
    capo: 0,
    bpm: 136,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [G] | [G] |

{section: Verse 1}
Well, the South…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Chorus}
And he's bad…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Verse 2}
Now Leroy, he…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Chorus}
And he's bad…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Verse 3}
Well, Friday 'bout…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Chorus}
And he's bad…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Verse 4}
Well, the two…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |

{section: Chorus}
And he's bad…
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |
| [G] | [G] | [A7] | [A7] |
| [B7] | [B7] | [C] [D7] | [G] |`,
  },
  {
    title: "Teach Your Children",
    artist: "Crosby, Stills, Nash & Young",
    key: "D",
    capo: 0,
    bpm: 110,
    body: `{time: 4/4}
{section: Intro}
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Verse 1}
You who are…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Chorus}
Teach your children…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Tag}
Don't you ever…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] [A] | [D] |

{section: Interlude}
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Verse 2}
And you, of…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Chorus}
Teach your parents…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] | [A] |

{section: Tag}
Don't you ever…
| [D] | [G] | [D] | [A] |
| [D] | [G] | [D] [A] | [D] |`,
  },
  {
    title: "Stuck in the Middle with You",
    artist: "Stealers Wheel",
    key: "D",
    capo: 0,
    bpm: 124,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [D] | [D] |

{section: Verse 1}
Well, I don't…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Chorus}
Clowns to the…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Verse 2}
Yes, I'm stuck…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Chorus}
Trying to make…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Bridge}
Well, you started…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Verse 3}
Well, I don't…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Chorus}
Clowns to the…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Bridge}
Well, you started…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Verse 4}
Well, I don't…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Chorus}
Clowns to the…
| [D] | [D] | [D] | [D] |
| [G7] | [G7] | [D] | [D] |
| [A] | [C] [G] | [D] | [D] |

{section: Outro}
| [D] | [D] | [D] | [D] |`,
  },
  {
    title: "Don't Stop Believin'",
    artist: "Journey",
    key: "E",
    capo: 0,
    bpm: 119,
    body: `{time: 4/4}
{section: Intro}
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Verse 1}
Just a small…
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Interlude}
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Verse 2}
A singer in…
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Pre-Chorus}
Strangers waiting, up…
| [A] | [A] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [B] | [B] |

{section: Interlude}
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Verse 3}
Working hard to…
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Pre-Chorus}
Strangers waiting, up…
| [A] | [A] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [E] | [E] |
| [A] | [A] | [B] | [B] |

{section: Solo}
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Chorus}
Don't stop believin'…
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |
| [E] | [B] | [C#m] | [A] |
| [E] | [B] | [G#m] | [A] |

{section: Outro}
| [E] |`,
  },
  {
    title: "Summer of '69",
    artist: "Bryan Adams",
    key: "D",
    capo: 0,
    bpm: 139,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [A] | [A] |
| [D] | [D] | [A] | [A] |

{section: Verse 1}
I got my…
| [D] | [D] |
Bought…
| [A] | [A] |
Played…
| [D] | [D] |
Was…
| [A] | [A] |

{section: Verse 2}
Me and some…
| [D] | [D] |
Had…
| [A] | [A] |
Jimmy…
| [D] | [D] |
I…
| [A] | [A] |

{section: Chorus}
Oh, when I…
| [Bm] | [A] |
That…
| [D] | [G] |
And…
| [Bm] | [A] |
Yeah…
| [D] | [G] |
Those…
| [Bm] | [A] | [A] | [A] |

{section: Interlude}
| [D] | [D] | [A] | [A] |

{section: Verse 3}
Ain't no use…
| [D] | [D] |
When…
| [A] | [A] |
Spent…
| [D] | [D] |
And…
| [A] | [A] |

{section: Chorus}
Standin' on your…
| [Bm] | [A] |
You…
| [D] | [G] |
Oh…
| [Bm] | [A] |
I…
| [D] | [G] |
Those…
| [Bm] | [A] | [A] | [A] |

{section: Interlude}
| [D] | [D] | [A] | [A] |

{section: Bridge}
Man, we were…
| [F] | [Bb] |
We…
| [C] | [Bb] |
We…
| [F] | [Bb] |
I…
| [C] | [C] |

{section: Verse 4}
And now the…
| [D] | [D] |
Look…
| [A] | [A] |
Sometimes…
| [D] | [D] |
I…
| [A] | [A] |

{section: Chorus}
Standin' on your…
| [Bm] | [A] |
You…
| [D] | [G] |
Oh…
| [Bm] | [A] |
I…
| [D] | [G] |
Those…
| [Bm] | [A] | [A] | [A] |

{section: Outro}
Back in the…
| [D] | [D] | [A] | [A] |
Me…
| [D] | [D] | [A] | [A] |`,
  },
  {
    title: "Mad World",
    artist: "Tears for Fears",
    key: "Em",
    capo: 1,
    bpm: 116,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Verse 1}
All around me…
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Chorus}
And I find…
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |

{section: Interlude}
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Verse 2}
Children waiting for…
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |
| [Em] | [G] | [D] | [A] |

{section: Chorus}
And I find…
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |

{section: Outro}
Enlarge your world…
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |
| [Em] | [A] | [Em] | [A] |`,
  },
  {
    title: "Zombie",
    artist: "The Cranberries",
    key: "Em",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Verse 1}
Another head hangs…
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Chorus}
In your head…
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Interlude}
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Verse 2}
Another mother's breaking…
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Chorus}
In your head…
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |

{section: Outro}
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |
| [Em] | [C] | [G] | [D/F#] |`,
  },
  {
    title: "What's Up?",
    artist: "4 Non Blondes",
    key: "G",
    capo: 2,
    bpm: 134,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Verse 1}
Twenty-five years and…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Pre-Chorus}
And so I…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
And I say…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Verse 2}
And I try…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Pre-Chorus}
And so I…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Chorus}
And I say…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |

{section: Outro}
Twenty-five years and…
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |
| [G] | [G] | [Am] | [Am] |
| [C] | [C] | [G] | [G] |`,
  },
  {
    title: "Save Tonight",
    artist: "Eagle-Eye Cherry",
    key: "Am",
    capo: 0,
    bpm: 121,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 1}
Go on and…
| [Am] | [F] |
'Cause…
| [C] | [G] |
You…
| [Am] | [F] |
Gonna…
| [C] | [G] |
Well…
| [Am] | [F] |
And…
| [C] | [G] |
So…
| [Am] | [F] |
And…
| [C] | [G] |

{section: Chorus}
Save tonight and…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |
Save…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |

{section: Verse 2}
There's a log…
| [Am] | [F] |
And…
| [C] | [G] |
Tomorrow…
| [Am] | [F] |
To…
| [C] | [G] |
It…
| [Am] | [F] |
Darling…
| [C] | [G] |
'Cause…
| [Am] | [F] |
And…
| [C] | [G] |

{section: Chorus}
Save tonight and…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |
Save…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |

{section: Bridge}
Tomorrow comes with…
| [Am] | [F] | [C] | [G] |
I…
| [Am] | [F] | [C] | [G] |
Girl…
| [Am] | [F] | [C] | [G] |
And…
| [Am] | [F] | [C] | [G] |

{section: Chorus}
Save tonight and…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |
Save…
| [Am] | [F] | [C] | [G] |
Come…
| [Am] | [F] | [C] | [G] |

{section: Outro}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] |`,
  },
  {
    title: "Closing Time",
    artist: "Semisonic",
    key: "G",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Verse 1}
Closing time, open…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Verse 2}
Closing time, time…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Chorus}
I know who…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Interlude}
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Verse 3}
Closing time, one…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Chorus}
I know who…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Solo}
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Verse 4}
Closing time, time…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Chorus}
I know who…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |

{section: Outro}
Closing time, every…
| [G] | [D/F#] | [Am] | [C] |
| [G] | [D/F#] | [Am] | [C] |
| [G] |`,
  },
  {
    title: "Every Breath You Take",
    artist: "The Police",
    key: "G",
    capo: 1,
    bpm: 117,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Em] | [Em] |

{section: Verse 1}
Every breath you…
| [G] | [G] |
Every…
| [Em] | [Em] |
Every…
| [C] |
Every…
| [D] |
I'll…
| [G] | [G] |

{section: Verse 2}
Every single day…
| [G] | [G] |
Every…
| [Em] | [Em] |
Every…
| [C] |
Every…
| [D] |
I'll…
| [G] | [G] |

{section: Bridge}
Oh, can't you…
| [C] | [C] |
You…
| [G] | [G] |
How…
| [A] | [A] |
With…
| [D] | [D] |

{section: Verse 3}
Every move you…
| [G] | [G] |
Every…
| [Em] | [Em] |
Every…
| [C] |
Every…
| [D] |
I'll…
| [G] | [G] |

{section: Middle Eight}
Since you've gone…
| [Eb] | [Eb] |
I…
| [F] | [F] |
I…
| [Eb] | [Eb] |
I…
| [G] |
I…
| [G] |

{section: Instrumental}
| [Eb] | [Eb] | [F] | [F] |
| [Eb] | [Eb] | [G] | [G] |

{section: Bridge}
Oh, can't you…
| [C] | [C] |
You…
| [G] | [G] |
How…
| [A] | [A] |
With…
| [D] | [D] |

{section: Verse 4}
Every move you…
| [G] | [G] |
Every…
| [Em] | [Em] |
Every…
| [C] |
Every…
| [D] |
I'll…
| [G] | [G] |

{section: Outro}
I'll be watching…
| [Em] | [Em] | [C] | [D] |
I'll…
| [G] | [G] | [G] | [G] |`,
  },
  {
    title: "Torn",
    artist: "Natalie Imbruglia",
    key: "F",
    capo: 0,
    bpm: 96,
    body: `{time: 4/4}
{section: Intro}
| [F] | [F] | [Am] | [Am] |
| [Bb] | [Bb] | [F] | [F] |

{section: Verse 1}
I thought I…
| [F] | [F] | [Am] | [Am] |
| [Bb] | [Bb] | [F] | [F] |
| [F] | [F] | [Am] | [Am] |
| [Bb] | [Bb] | [F] | [F] |

{section: Pre-Chorus}
There's nothing where…
| [Dm] | [C] | [Bb] | [Bb] |
| [Dm] | [C] | [Bb] | [C] |

{section: Chorus}
I'm all out…
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |

{section: Verse 2}
So I guess…
| [F] | [F] | [Am] | [Am] |
| [Bb] | [Bb] | [F] | [F] |
| [F] | [F] | [Am] | [Am] |
| [Bb] | [Bb] | [F] | [F] |

{section: Pre-Chorus}
And now I…
| [Dm] | [C] | [Bb] | [Bb] |
| [Dm] | [C] | [Bb] | [C] |

{section: Chorus}
I'm all out…
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |

{section: Pre-Chorus}
There's nothing where…
| [Dm] | [C] | [Bb] | [Bb] |
| [Dm] | [C] | [Bb] | [C] |

{section: Chorus}
I'm all out…
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |
| [F] | [C] | [Dm] | [Bb] |

{section: Outro}
| [F] |`,
  },
  {
    title: "Friday I'm in Love",
    artist: "The Cure",
    key: "D",
    capo: 0,
    bpm: 136,
    body: `{time: 4/4}
{section: Intro}
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Verse 1}
I don't care…
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Verse 2}
Monday you can…
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus}
Saturday wait and…
| [G] | [A] | [Bm] | [G] |
| [D] | [A] |

{section: Verse 3}
I don't care…
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Verse 4}
Monday you can…
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |

{section: Chorus}
Saturday wait and…
| [G] | [A] | [Bm] | [G] |
| [D] | [A] |

{section: Bridge}
Dressed up to…
| [Em] | [F#m] | [G] | [A] |
| [Em] | [F#m] | [G] | [A] |
| [Em] | [F#m] | [G] | [A] |
| [D] | [G] | [D] | [A] |

{section: Chorus}
Saturday wait and…
| [G] | [A] | [Bm] | [G] |
| [D] | [A] |

{section: Outro}
| [D] | [G] | [D] | [A] |
| [Bm] | [G] | [D] | [A] |
| [D] |`,
  },
  {
    title: "Hey There Delilah",
    artist: "Plain White T's",
    key: "D",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [D] | [F#m] | [D] | [F#m] |

{section: Verse 1}
Hey there Delilah…
| [D] | [F#m] | [D] | [F#m] |
| [Bm] | [G] | [A] | [Bm] |
| [G] | [A] | [D] | [F#m] |
| [D] | [F#m] | [Bm] | [G] |
| [A] | [Bm] | [G] | [A] |

{section: Chorus}
Oh, it's what…
| [D] | [Bm] | [D] | [Bm] |
| [D] | [Bm] | [D] | [D] |

{section: Verse 2}
Hey there Delilah…
| [D] | [F#m] | [D] | [F#m] |
| [Bm] | [G] | [A] | [Bm] |
| [G] | [A] | [D] | [F#m] |
| [D] | [F#m] | [Bm] | [G] |
| [A] | [Bm] | [G] | [A] |

{section: Chorus}
Oh, it's what…
| [D] | [Bm] | [D] | [Bm] |
| [D] | [Bm] | [D] | [D] |

{section: Bridge}
A thousand miles…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [Bm] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [Bm] | [Bm] |
| [G] | [A] | [Bm] | [Bm] |
| [A] | [A] |

{section: Verse 3}
Hey there Delilah…
| [D] | [F#m] | [D] | [F#m] |
| [Bm] | [G] | [A] | [Bm] |
| [G] | [A] |

{section: Chorus}
Oh, it's what…
| [D] | [Bm] | [D] | [Bm] |
| [D] | [Bm] | [D] | [D] |
| [D] | [Bm] | [D] | [Bm] |
| [D] | [Bm] | [D] | [D] |

{section: Outro}
| [D] |`,
  },
  {
    title: "Last Christmas",
    artist: "Wham!",
    key: "D",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [Bm] | [Bm] |
| [Em] | [Em] | [A] | [A] |

{section: Chorus}
Last Christmas, I…
| [D] | [D] | [Bm] | [Bm] |
But…
| [Em] | [Em] | [A] | [A] |
This…
| [D] | [D] | [Bm] | [Bm] |
I'll…
| [Em] | [Em] | [A] | [A] |

{section: Verse 1}
Once bitten and…
| [D] | [D] | [Bm] | [Bm] |
I…
| [Em] | [Em] | [A] | [A] |
Tell…
| [D] | [D] | [Bm] | [Bm] |
Well…
| [Em] | [Em] | [A] | [A] |

{section: Chorus}
Last Christmas, I…
| [D] | [D] | [Bm] | [Bm] |
But…
| [Em] | [Em] | [A] | [A] |
This…
| [D] | [D] | [Bm] | [Bm] |
I'll…
| [Em] | [Em] | [A] | [A] |

{section: Verse 2}
A crowded room…
| [D] | [D] | [Bm] | [Bm] |
I'm…
| [Em] | [Em] | [A] | [A] |
My…
| [D] | [D] | [Bm] | [Bm] |
Me…
| [Em] | [Em] | [A] | [A] |

{section: Chorus}
Last Christmas, I…
| [D] | [D] | [Bm] | [Bm] |
But…
| [Em] | [Em] | [A] | [A] |
This…
| [D] | [D] | [Bm] | [Bm] |
I'll…
| [Em] | [Em] | [A] | [A] |

{section: Verse 3}
A face on…
| [D] | [D] | [Bm] | [Bm] |
A…
| [Em] | [Em] | [A] | [A] |
Now…
| [D] | [D] | [Bm] | [Bm] |
You'll…
| [Em] | [Em] | [A] | [A] |

{section: Chorus}
Last Christmas, I…
| [D] | [D] | [Bm] | [Bm] |
But…
| [Em] | [Em] | [A] | [A] |
This…
| [D] | [D] | [Bm] | [Bm] |
I'll…
| [Em] | [Em] | [A] | [A] |

{section: Outro}
| [D] | [D] | [Bm] | [Bm] |
| [Em] | [Em] | [A] | [A] |
| [D] |`,
  },
  {
    title: "There She Goes",
    artist: "The La's",
    key: "G",
    capo: 0,
    bpm: 127,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |

{section: Verse 1}
There she goes…
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |

{section: Verse 2}
There she blows…
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |

{section: Bridge}
She calls my…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 3}
There she goes…
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |

{section: Bridge}
She calls my…
| [C] | [D] | [G] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 4}
There she goes…
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |

{section: Outro}
| [G] | [D] | [C] | [C] |
| [G] | [D] | [C] | [C] |
| [G] |`,
  },
  {
    title: "So Lonely",
    artist: "The Police",
    key: "C",
    capo: 0,
    bpm: 160,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Verse 1}
Well, someone told…
| [C] | [G] |
That…
| [Am] | [F] |
You…
| [C] | [G] |
You…
| [Am] | [F] |
But…
| [C] | [G] |
I…
| [Am] | [F] |
And…
| [C] | [G] |
And…
| [Am] | [F] |

{section: Chorus}
So lonely, so…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |

{section: Verse 2}
Now no one's…
| [C] | [G] |
For…
| [Am] | [F] |
All…
| [C] | [G] |
Welcome…
| [Am] | [F] |
Just…
| [C] | [G] |
No…
| [Am] | [F] |
In…
| [C] | [G] |
I…
| [Am] | [F] |

{section: Chorus}
So lonely, so…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |

{section: Instrumental}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Chorus}
So lonely, so…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |
So…
| [C] | [G] | [Am] | [F] |

{section: Outro}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] |`,
  },
  {
    title: "Down Under",
    artist: "Men at Work",
    key: "Bm",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Verse 1}
Traveling in a…
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Chorus}
Do you come…
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |

{section: Interlude}
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Verse 2}
Buying bread from…
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Chorus}
Do you come…
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |

{section: Interlude}
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Verse 3}
Lying in a…
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |

{section: Chorus}
Do you come…
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |
| [D] | [A] | [Bm] | [G] [A] |

{section: Outro}
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] | [A] | [Bm] | [G] [A] |
| [Bm] |`,
  },
  {
    title: "Across the Universe",
    artist: "The Beatles",
    key: "D",
    capo: 0,
    bpm: 76,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] |

{section: Verse 1}
Words are flowing…
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [A7] | [A7] |
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [Gm] | [Gm] |

{section: Chorus}
Jai guru deva…
| [D] | [D] | [A7] | [A7] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |

{section: Verse 2}
Images of broken…
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [A7] | [A7] |
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [Gm] | [Gm] |

{section: Chorus}
Jai guru deva…
| [D] | [D] | [A7] | [A7] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |

{section: Verse 3}
Sounds of laughter…
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [A7] | [A7] |
| [D] | [Bm] | [F#m] | [F#m] | [Em7] | [Em7] | [Gm] | [Gm] |

{section: Chorus}
Jai guru deva…
| [D] | [D] | [A7] | [A7] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |
| [G] | [G] | [D] | [D] | [G] | [G] | [D] | [D] |

{section: Outro}
Jai guru deva…
| [D] | [D] | [A7] | [A7] | [D] | [D] | [A7] | [A7] |
| [D] | [D] |`,
  },
  {
    title: "Angie",
    artist: "The Rolling Stones",
    key: "Am",
    capo: 0,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [E7] | [G] | [F] | [C] | [G] |

{section: Verse 1}
Angie, Angie…
| [Am] | [E7] | [G] | [F] | [C] | [G] |
| [Am] | [E7] | [G] | [F] | [C] | [C] |

{section: Bridge}
With no loving…
| [G] | [Dm] | [Am] | [Am] | [C] | [F] | [G] | [G] |
| [Dm] | [Am] | [C] | [F] | [G] | [G] |

{section: Verse 2}
Angie, you're beautiful…
| [Am] | [E7] | [G] | [F] | [C] | [G] |
| [Am] | [E7] | [G] | [F] | [C] | [C] |

{section: Bridge}
All the dreams…
| [G] | [Dm] | [Am] | [Am] | [C] | [F] | [G] | [G] |
| [Dm] | [Am] | [C] | [F] | [G] | [G] |

{section: Solo}
| [Am] | [E7] | [G] | [F] | [C] | [G] |
| [Am] | [E7] | [G] | [F] | [C] | [C] |

{section: Verse 3}
Angie, I still…
| [Am] | [E7] | [G] | [F] | [C] | [G] |
| [Am] | [E7] | [G] | [F] | [C] | [C] |

{section: Outro}
| [Am] | [E7] | [G] | [F] | [C] | [G] | [Am] |`,
  },
  {
    title: "Wild Horses",
    artist: "The Rolling Stones",
    key: "G",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [Bm] | [G] | [Bm] | [G] |

{section: Verse 1}
Childhood living is…
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |

{section: Chorus}
Wild horses…
| [C] | [D] | [Bm] | [G] | [C] | [D] | [G] | [G] |

{section: Verse 2}
I watched you…
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |

{section: Chorus}
Wild horses…
| [C] | [D] | [Bm] | [G] | [C] | [D] | [G] | [G] |

{section: Solo}
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |

{section: Verse 3}
I know I've…
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |
| [Bm] | [G] | [Bm] | [G] | [Am] | [C] | [D] | [D] |

{section: Chorus}
Wild horses…
| [C] | [D] | [Bm] | [G] | [C] | [D] | [G] | [G] |

{section: Outro}
| [Bm] | [G] | [Bm] | [G] |`,
  },
  {
    title: "Ruby Tuesday",
    artist: "The Rolling Stones",
    key: "C",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [G] | [F] | [G] | [C] | [C] |

{section: Verse 1}
She would never…
| [Am] | [G] | [F] | [G] | [C] | [C] |
Yesterday…
| [Am] | [G] | [F] | [G] | [C] | [C] |
While…
| [Am] | [D] | [G] | [C] |
Or…
| [Am] | [D] | [G] | [G7] |

{section: Chorus}
Goodbye, Ruby Tuesday…
| [C] | [G] | [C] | [G] |
Who…
| [C] | [Bb] [F] | [G] | [G] |
When…
| [C] | [G] | [C] | [G] |
Still…
| [F] | [G] | [C] | [C] |

{section: Verse 2}
Don't question why…
| [Am] | [G] | [F] | [G] | [C] | [C] |
She'll…
| [Am] | [G] | [F] | [G] | [C] | [C] |
She…
| [Am] | [D] | [G] | [C] |
To…
| [Am] | [D] | [G] | [G7] |

{section: Chorus}
Goodbye, Ruby Tuesday…
| [C] | [G] | [C] | [G] |
Who…
| [C] | [Bb] [F] | [G] | [G] |
When…
| [C] | [G] | [C] | [G] |
Still…
| [F] | [G] | [C] | [C] |

{section: Verse 3}
There's no time…
| [Am] | [G] | [F] | [G] | [C] | [C] |
Catch…
| [Am] | [G] | [F] | [G] | [C] | [C] |
Dying…
| [Am] | [D] | [G] | [C] |
Lose…
| [Am] | [D] | [G] | [G7] |

{section: Chorus}
Goodbye, Ruby Tuesday…
| [C] | [G] | [C] | [G] |
Who…
| [C] | [Bb] [F] | [G] | [G] |
When…
| [C] | [G] | [C] | [G] |
Still…
| [F] | [G] | [C] | [C] |`,
  },
  {
    title: "Babe I'm Gonna Leave You",
    artist: "Led Zeppelin",
    key: "Am",
    capo: 0,
    bpm: 70,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |

{section: Verse 1}
Babe, babe, babe…
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |

{section: Heavy Section}
I can hear…
| [F] [G] | [A] | [F] [G] | [A] |
| [F] [G] | [A] | [F] [G] | [A] |

{section: Verse 2}
Babe, babe, babe…
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] |

{section: Heavy Section}
I can hear…
| [F] [G] | [A] | [F] [G] | [A] |
| [F] [G] | [A] | [F] [G] | [A] |

{section: Outro}
| [Am] | [Am/G] | [Am/F#] | [F] [E] |
| [Am] | [Am/G] | [Am/F#] | [F] [E] | [Am] |`,
  },
  {
    title: "D'yer Mak'er",
    artist: "Led Zeppelin",
    key: "C",
    capo: 0,
    bpm: 82,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Am] | [F] | [G] |

{section: Verse 1}
Oh, oh, oh…
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |

{section: Verse 2}
Oh, oh, oh…
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |

{section: Bridge}
When I read…
| [F] | [G] | [C] | [Am] | [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [Am] | [F] | [G] | [C] | [C] |

{section: Verse 3}
Oh, oh, oh…
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |

{section: Solo}
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] |

{section: Bridge}
When I read…
| [F] | [G] | [C] | [Am] | [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [Am] | [F] | [G] | [C] | [C] |

{section: Outro}
Oh, oh, oh…
| [C] | [Am] | [F] | [G] | [C] | [Am] | [F] | [G] | [C] |`,
  },
  {
    title: "Crazy Little Thing Called Love",
    artist: "Queen",
    key: "D",
    capo: 0,
    bpm: 154,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] |

{section: Verse 1}
This thing called…
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Verse 2}
This thing called…
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Bridge}
There goes my…
| [G] | [G] | [C] | [G] | [G] | [G] | [C] | [G] |
| [Bb] | [Bb] | [E] | [E] | [A] | [A] | [A] | [A] |

{section: Verse 3}
I gotta be…
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Solo}
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Verse 4}
This thing called…
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Bridge}
There goes my…
| [G] | [G] | [C] | [G] | [G] | [G] | [C] | [G] |
| [Bb] | [Bb] | [E] | [E] | [A] | [A] | [A] | [A] |

{section: Verse 5}
I gotta be…
| [D] | [D] | [G] [C] | [G] | [D] | [D] | [G] [C] | [G] |
| [D] | [D] | [Bb] [C] | [D] |

{section: Outro}
Crazy little thing…
| [Bb] [C] | [D] | [Bb] [C] | [D] | [Bb] [C] | [D] |`,
  },
  {
    title: "Desperado",
    artist: "Eagles",
    key: "G",
    capo: 0,
    bpm: 60,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] [D7] | [G] |

{section: Verse 1}
Desperado, why don't…
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] | [D7] |
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] [D7] | [G] |

{section: Bridge}
Don't you draw…
| [Em] | [Bm] | [C] | [G] | [Em] | [A7] | [D] | [D] |
| [Em] | [Bm] | [C] | [G] | [Em] | [A7] | [D7] | [D7] |

{section: Verse 2}
Desperado, oh you…
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] | [D7] |
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] [D7] | [G] |

{section: Bridge}
Don't your feet…
| [Em] | [Bm] | [C] | [G] | [Em] | [A7] | [D] | [D] |
| [Em] | [Bm] | [C] | [G] | [Em] | [A7] | [D7] | [D7] |

{section: Verse 3}
Desperado, why don't…
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] | [D7] |
| [G] | [G7] | [C] | [Cm] | [G] | [Em] | [A7] [D7] | [G] |

{section: Outro}
You better let…
| [C] | [D7] | [G] [Em] | [C] | [D7] | [G] |`,
  },
  {
    title: "Lyin' Eyes",
    artist: "Eagles",
    key: "G",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Gmaj7] | [C] | [C] |

{section: Verse 1}
City girls just…
| [G] | [Gmaj7] | [C] | [C] |
How…
| [Am] | [D7] | [G] | [G] |
A…
| [G] | [Gmaj7] | [C] | [C] |
She'll…
| [Am] | [D7] | [G] | [G] |

{section: Verse 2}
Late at night…
| [G] | [Gmaj7] | [C] | [C] |
I…
| [Am] | [D7] | [G] | [G] |
And…
| [G] | [Gmaj7] | [C] | [C] |
Given…
| [Am] | [D7] | [G] | [G] |

{section: Chorus}
You can't hide…
| [G] | [Gmaj7] | [C] | [C] |
And…
| [Am] | [C] | [G] | [G] |
I…
| [G] | [Gmaj7] | [Em] | [Em] |
There…
| [Am] | [D7] | [G] | [G] |

{section: Verse 3}
On the other…
| [G] | [Gmaj7] | [C] | [C] |
With…
| [Am] | [D7] | [G] | [G] |
She…
| [G] | [Gmaj7] | [C] | [C] |
'Cause…
| [Am] | [D7] | [G] | [G] |

{section: Verse 4}
She gets up…
| [G] | [Gmaj7] | [C] | [C] |
And…
| [Am] | [D7] | [G] | [G] |
Another…
| [G] | [Gmaj7] | [C] | [C] |
She…
| [Am] | [D7] | [G] | [G] |

{section: Chorus}
You can't hide…
| [G] | [Gmaj7] | [C] | [C] |
And…
| [Am] | [C] | [G] | [G] |
I…
| [G] | [Gmaj7] | [Em] | [Em] |
There…
| [Am] | [D7] | [G] | [G] |

{section: Verse 5}
My, oh my…
| [G] | [Gmaj7] | [C] | [C] |
You…
| [Am] | [D7] | [G] | [G] |
Ain't…
| [G] | [Gmaj7] | [C] | [C] |
You're…
| [Am] | [D7] | [G] | [G] |

{section: Chorus}
You can't hide…
| [G] | [Gmaj7] | [C] | [C] |
And…
| [Am] | [C] | [G] | [G] |
I…
| [G] | [Gmaj7] | [Em] | [Em] |
There…
| [Am] | [D7] | [G] | [G] |`,
  },
  {
    title: "Tequila Sunrise",
    artist: "Eagles",
    key: "G",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |

{section: Verse 1}
It's another tequila…
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |

{section: Bridge}
Take another shot…
| [Em] | [Bm] | [Em] | [Bm] | [C] | [D] | [C] | [D] |

{section: Verse 2}
Every night when…
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |

{section: Solo}
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |

{section: Bridge}
Take another shot…
| [Em] | [Bm] | [Em] | [Bm] | [C] | [D] | [C] | [D] |

{section: Verse 3}
It's another tequila…
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |
| [G] | [G] | [Am] | [Am] | [D] | [D] | [G] | [G] |`,
  },
  {
    title: "Peaceful Easy Feeling",
    artist: "Eagles",
    key: "E",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [E] | [A] | [E] | [A] |

{section: Verse 1}
I like the…
| [E] | [A] | [E] | [A] |
Against…
| [E] | [A] | [B] | [B] |
And…
| [E] | [A] | [E] | [A] |
With…
| [E] | [A] | [B] | [B] |

{section: Chorus}
I get this…
| [A] | [A] | [E] | [E] |
And…
| [A] | [A] | [B] | [B] |
'Cause…
| [E] | [A] | [F#m] | [B] | [E] | [A] | [E] | [E] |

{section: Verse 2}
And I found…
| [E] | [A] | [E] | [A] |
What…
| [E] | [A] | [B] | [B] |
Ah…
| [E] | [A] | [E] | [A] |
You…
| [E] | [A] | [B] | [B] |

{section: Chorus}
I get this…
| [A] | [A] | [E] | [E] |
And…
| [A] | [A] | [B] | [B] |
'Cause…
| [E] | [A] | [F#m] | [B] | [E] | [A] | [E] | [E] |

{section: Solo}
| [E] | [A] | [E] | [A] | [E] | [A] | [B] | [B] |

{section: Verse 3}
I get the…
| [E] | [A] | [E] | [A] |
As…
| [E] | [A] | [B] | [B] |
But…
| [E] | [A] | [E] | [A] |
Tells…
| [E] | [A] | [B] | [B] |

{section: Chorus}
I get this…
| [A] | [A] | [E] | [E] |
And…
| [A] | [A] | [B] | [B] |
'Cause…
| [E] | [A] | [F#m] | [B] | [E] | [A] | [E] | [E] |`,
  },
  {
    title: "Landslide",
    artist: "Fleetwood Mac",
    key: "C",
    capo: 3,
    bpm: 80,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G/B] | [Am7] | [G/B] | [C] | [G/B] | [Am7] | [G/B] |

{section: Verse 1}
I took my…
| [C] | [G/B] | [Am7] | [G/B] |
Climbed…
| [C] | [G/B] | [Am7] | [G/B] |
And…
| [C] | [G/B] | [Am7] | [G/B] |
'Til…
| [C] | [G/B] | [Am7] | [G/B] |

{section: Chorus 1}
Oh, mirror in…
| [G] | [D/F#] | [Em7] | [Em7] |
Can…
| [G] | [D/F#] | [Em7] | [Em7] |
Can…
| [C] | [G/B] | [Am7] | [Am7] |
Can…
| [C] | [G/B] | [Am7] | [G/B] |

{section: Interlude}
| [C] | [G/B] | [Am7] | [G/B] | [C] | [G/B] | [Am7] | [G/B] |

{section: Chorus 2}
Well, I've been…
| [G] | [D/F#] | [Em7] | [Em7] |
'Cause…
| [G] | [D/F#] | [Em7] | [Em7] |
But…
| [C] | [G/B] |
Even…
| [Am7] | [Am7] |
And…
| [C] | [G/B] | [Am7] | [G/B] |

{section: Solo}
| [C] | [G/B] | [Am7] | [G/B] | [C] | [G/B] | [Am7] | [G/B] |

{section: Verse 2}
Take my love…
| [C] | [G/B] | [Am7] | [G/B] |
Climb…
| [C] | [G/B] | [Am7] | [G/B] |
And…
| [C] | [G/B] | [Am7] | [G/B] |
Well…
| [C] | [G/B] | [Am7] | [G/B] |

{section: Outro}
| [C] | [G/B] | [Am7] | [G/B] | [C] |`,
  },
  {
    title: "Go Your Own Way",
    artist: "Fleetwood Mac",
    key: "F",
    capo: 0,
    bpm: 135,
    body: `{time: 4/4}
{section: Intro}
| [F] | [F] |

{section: Verse 1}
Loving you isn't…
| [F] | [F] | [C] | [C] |
How…
| [Bb] | [Bb] | [F] | [F] |
If…
| [F] | [F] | [C] | [C] |
How…
| [Bb] | [Bb] | [F] | [F] |

{section: Chorus}
You can go…
| [Dm] | [Bb] | [C] | [C] |
Go…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |

{section: Verse 2}
Tell me why…
| [F] | [F] | [C] | [C] |
Packing…
| [Bb] | [Bb] | [F] | [F] |
If…
| [F] | [F] | [C] | [C] |
Open…
| [Bb] | [Bb] | [F] | [F] |

{section: Chorus}
You can go…
| [Dm] | [Bb] | [C] | [C] |
Go…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |

{section: Solo}
| [Dm] | [Bb] | [C] | [C] | [Dm] | [Bb] | [C] | [C] |
| [Dm] | [Bb] | [C] | [C] | [Dm] | [Bb] | [C] | [C] |

{section: Outro}
You can go…
| [Dm] | [Bb] | [C] | [C] |
Go…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |
You…
| [Dm] | [Bb] | [C] | [C] |`,
  },
  {
    title: "Your Song",
    artist: "Elton John",
    key: "D",
    capo: 0,
    bpm: 64,
    body: `{time: 4/4}
{section: Intro}
| [D] | [Gmaj7] | [D] | [Gmaj7] |

{section: Verse 1}
It's a little…
| [D] | [Gmaj7] | [A/C#] | [F#m] |
I'm…
| [Bm] | [Bm/A] | [Bm/G#] | [Gmaj7] |
I…
| [D/F#] | [A/E] | [F#/A#] | [Bm] |
I'd…
| [D] | [Em] | [G] | [A] |

{section: Verse 2}
If I was…
| [D] | [Gmaj7] | [A/C#] | [F#m] |
Or…
| [Bm] | [Bm/A] | [Bm/G#] | [Gmaj7] |
I…
| [D/F#] | [A/E] | [F#/A#] | [Bm] |
My…
| [D] | [Em] | [G] | [A] |

{section: Chorus}
And you can…
| [Gmaj7] | [A] | [F#m] | [Bm] |
It…
| [Em] | [G] | [D] | [A] |
I…
| [Gmaj7] | [A] | [F#m] | [Bm] |
How…
| [Em] | [Em] | [G] | [A] | [D] | [D] |

{section: Verse 3}
I sat on…
| [D] | [Gmaj7] | [A/C#] | [F#m] |
Well…
| [Bm] | [Bm/A] | [Bm/G#] | [Gmaj7] |
But…
| [D/F#] | [A/E] | [F#/A#] | [Bm] |
It's…
| [D] | [Em] | [G] | [A] |

{section: Verse 4}
So excuse me…
| [D] | [Gmaj7] | [A/C#] | [F#m] |
You…
| [Bm] | [Bm/A] | [Bm/G#] | [Gmaj7] |
Anyway…
| [D/F#] | [A/E] | [F#/A#] | [Bm] |
Yours…
| [D] | [Em] | [G] | [A] |

{section: Chorus}
And you can…
| [Gmaj7] | [A] | [F#m] | [Bm] |
It…
| [Em] | [G] | [D] | [A] |
I…
| [Gmaj7] | [A] | [F#m] | [Bm] |
How…
| [Em] | [Em] | [G] | [A] | [D] | [D] |

{section: Outro}
| [D] | [Gmaj7] | [D] |`,
  },
  {
    title: "Heroes",
    artist: "David Bowie",
    key: "D",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] |

{section: Verse 1}
I, I will…
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] |

{section: Chorus}
Though nothing will…
| [C] | [C] | [D] | [D] | [Am] | [Em] | [D] | [D] |
| [C] | [C] | [D] | [D] |

{section: Verse 2}
And you, you…
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] |

{section: Chorus}
Though nothing will…
| [C] | [C] | [D] | [D] | [Am] | [Em] | [D] | [D] |
| [C] | [C] | [D] | [D] |

{section: Verse 3}
I, I wish…
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] |

{section: Chorus}
Though nothing will…
| [C] | [C] | [D] | [D] | [Am] | [Em] | [D] | [D] |
| [C] | [C] | [D] | [D] |

{section: Verse 4}
I, I can…
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] |

{section: Chorus}
And the shame…
| [C] | [C] | [D] | [D] | [Am] | [Em] | [D] | [D] |
| [C] | [C] | [D] | [D] |

{section: Outro}
We can be…
| [D] | [D] | [G] | [G] | [D] | [D] | [G] | [G] | [D] |`,
  },
  {
    title: "Annie's Song",
    artist: "John Denver",
    key: "D",
    capo: 0,
    bpm: 100,
    body: `{time: 3/4}
{section: Intro}
| [D] | [Em] | [A] | [A7] |
| [D] | [D] |

{section: Verse 1}
You fill up…
| [D] | [G] [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [Em] | [A] | [A7] | [A7] |
| [G] | [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [A] | [A7] | [D] | [D] |

{section: Verse 2}
Come let me…
| [D] | [G] [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [Em] | [A] | [A7] | [A7] |
| [G] | [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [A] | [A7] | [D] | [D] |

{section: Instrumental}
| [D] | [G] [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [Em] | [A] | [A7] | [A7] |
| [G] | [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [A] | [A7] | [D] | [D] |

{section: Verse 3}
You fill up…
| [D] | [G] [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [Em] | [A] | [A7] | [A7] |
| [G] | [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [A] | [A7] | [D] | [D] |

{section: Verse 4}
Come let me…
| [D] | [G] [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [Em] | [A] | [A7] | [A7] |
| [G] | [A] | [Bm] | [G] |
| [D] | [D] | [D] | [Em] |
| [A] | [A7] | [D] | [D] |

{section: Outro}
| [D] | [Em] | [A] | [A7] |
| [D] | [D] |`,
  },
  {
    title: "Sunshine on My Shoulders",
    artist: "John Denver",
    key: "G",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [G] | [C] | [G] | [C] |

{section: Chorus}
Sunshine on my…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [Em] |
Sunshine…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [G] |

{section: Verse 1}
If I had…
| [C] | [D] | [G] | [Em] |
I'd…
| [C] | [D] | [G] | [G] |
If…
| [C] | [D] | [G] | [Em] |
I'd…
| [Am] | [D] | [G] | [G] |

{section: Chorus}
Sunshine on my…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [Em] |
Sunshine…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [G] |

{section: Verse 2}
If I had…
| [C] | [D] | [G] | [Em] |
I'd…
| [C] | [D] | [G] | [G] |
If…
| [C] | [D] | [G] | [Em] |
I'd…
| [Am] | [D] | [G] | [G] |

{section: Chorus}
Sunshine on my…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [Em] |
Sunshine…
| [G] | [C] | [G] | [C] |
Sunshine…
| [G] | [C] | [D] | [G] |

{section: Outro}
Sunshine almost always…
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "Coat of Many Colors",
    artist: "Dolly Parton",
    key: "G",
    capo: 0,
    bpm: 100,
    body: `{time: 4/4}
{section: Intro}
| [G] | [G] | [D] | [G] |

{section: Verse 1}
Back through the…
| [G] | [G] | [C] | [G] |
Back…
| [G] | [G] | [D] | [D] |
I…
| [G] | [G] | [C] | [G] |
And…
| [G] | [D] | [G] | [G] |

{section: Verse 2}
As she sewed…
| [G] | [G] | [C] | [G] |
About…
| [G] | [G] | [D] | [D] |
Perhaps…
| [G] | [G] | [C] | [G] |
And…
| [G] | [D] | [G] | [G] |

{section: Verse 3}
My coat of…
| [G] | [G] | [C] | [G] |
Made…
| [G] | [G] | [D] | [D] |
Although…
| [G] | [G] | [C] | [G] |
In…
| [G] | [D] | [G] | [G] |

{section: Verse 4}
So with patches…
| [G] | [G] | [C] | [G] |
In…
| [G] | [G] | [D] | [D] |
Just…
| [G] | [G] | [C] | [G] |
In…
| [G] | [D] | [G] | [G] |

{section: Verse 5}
And oh, I…
| [G] | [G] | [C] | [G] |
And…
| [G] | [G] | [D] | [D] |
And…
| [G] | [G] | [C] | [G] |
And…
| [G] | [D] | [G] | [G] |

{section: Verse 6}
Now I know…
| [G] | [G] | [C] | [G] |
In…
| [G] | [G] | [D] | [D] |
Made…
| [G] | [G] | [C] | [G] |
| [G] | [D] | [G] | [G] |

{section: Outro}
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "The Times They Are A-Changin'",
    artist: "Bob Dylan",
    key: "G",
    capo: 0,
    bpm: 92,
    body: `{time: 3/4}
{section: Intro}
| [G] | [Em] | [C] | [G] |

{section: Verse 1}
Come gather 'round…
| [G] | [Em] | [C] | [G] |
And…
| [G] | [Am] | [C] | [D] |
And…
| [G] | [Em] | [C] | [G] |
If…
| [G] | [Am] | [D] | [D] |
Then…
| [G] | [Em] | [C] | [G] |
For…
| [Am] | [C] | [D] | [D] |
| [G] | [D] | [G] | [C] |
| [G] | [D] | [G] | [G] |

{section: Verse 2}
Come writers and…
| [G] | [Em] | [C] | [G] |
And…
| [G] | [Am] | [C] | [D] |
And…
| [G] | [Em] | [C] | [G] |
And…
| [G] | [Am] | [D] | [D] |
For…
| [G] | [Em] | [C] | [G] |
For…
| [Am] | [C] | [D] | [D] |
| [G] | [D] | [G] | [C] |
| [G] | [D] | [G] | [G] |

{section: Verse 3}
Come senators, congressmen…
| [G] | [Em] | [C] | [G] |
Don't…
| [G] | [Am] | [C] | [D] |
For…
| [G] | [Em] | [C] | [G] |
There's…
| [G] | [Am] | [D] | [D] |
It'll…
| [G] | [Em] | [C] | [G] |
For…
| [Am] | [C] | [D] | [D] |
| [G] | [D] | [G] | [C] |
| [G] | [D] | [G] | [G] |

{section: Verse 4}
Come mothers and…
| [G] | [Em] | [C] | [G] |
And…
| [G] | [Am] | [C] | [D] |
Your…
| [G] | [Em] | [C] | [G] |
Your…
| [G] | [Am] | [D] | [D] |
Please…
| [G] | [Em] | [C] | [G] |
For…
| [Am] | [C] | [D] | [D] |
| [G] | [D] | [G] | [C] |
| [G] | [D] | [G] | [G] |

{section: Verse 5}
The line it…
| [G] | [Em] | [C] | [G] |
The…
| [G] | [Am] | [C] | [D] |
As…
| [G] | [Em] | [C] | [G] |
The…
| [G] | [Am] | [D] | [D] |
And…
| [G] | [Em] | [C] | [G] |
For…
| [Am] | [C] | [D] | [D] |
| [G] | [D] | [G] | [C] |
| [G] | [D] | [G] | [G] |`,
  },
  {
    title: "Mr. Tambourine Man",
    artist: "Bob Dylan",
    key: "D",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [G] | [A] | [D] [G] | [D] |

{section: Chorus}
Hey, Mr. Tambourine…
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |

{section: Verse 1}
Though I know…
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |

{section: Chorus}
Hey, Mr. Tambourine…
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |

{section: Verse 2}
Take me on…
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [A] | [D] [G] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |

{section: Chorus}
Hey, Mr. Tambourine…
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |
| [G] | [D] [G] | [A] | [A] |
| [G] | [A] | [D] [G] | [D] |`,
  },
  {
    title: "Don't Think Twice, It's All Right",
    artist: "Bob Dylan",
    key: "C",
    capo: 4,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [Am] |
| [F] | [F] | [C] | [G] |

{section: Verse 1}
It ain't no…
| [C] | [G] | [Am] | [Am] |
It…
| [F] | [F] | [C] | [G] |
An'…
| [C] | [G] | [Am] | [D7] |
If…
| [G] | [G] | [G7] | [G7] |
When…
| [C] | [C7] |
Look…
| [F] | [D7] |
You're…
| [C] | [G] | [Am] |
Don't…
| [F] |
| [C] | [G] | [C] | [F] |
| [C] | [G] | [C] | [G] |

{section: Verse 2}
It ain't no…
| [C] | [G] | [Am] | [Am] |
That…
| [F] | [F] | [C] | [G] |
An'…
| [C] | [G] | [Am] | [D7] |
I'm…
| [G] | [G] | [G7] | [G7] |
Still…
| [C] | [C7] |
To…
| [F] | [D7] |
We…
| [C] | [G] | [Am] |
So…
| [F] |
| [C] | [G] | [C] | [F] |
| [C] | [G] | [C] | [G] |

{section: Verse 3}
It ain't no…
| [C] | [G] | [Am] | [Am] |
Like…
| [F] | [F] | [C] | [G] |
It…
| [C] | [G] | [Am] | [D7] |
I…
| [G] | [G] | [G7] | [G7] |
I'm…
| [C] | [C7] |
I…
| [F] | [D7] |
I…
| [C] | [G] | [Am] |
But…
| [F] |
| [C] | [G] | [C] | [F] |
| [C] | [G] | [C] | [G] |

{section: Verse 4}
I'm walkin' down…
| [C] | [G] | [Am] | [Am] |
Where…
| [F] | [F] | [C] | [G] |
But…
| [C] | [G] | [Am] | [D7] |
So…
| [G] | [G] | [G7] | [G7] |
I…
| [C] | [C7] |
You…
| [F] | [D7] |
You…
| [C] | [G] | [Am] |
But…
| [F] |
| [C] | [G] | [C] | [F] |
| [C] | [G] | [C] | [C] |`,
  },
  {
    title: "Homeward Bound",
    artist: "Simon & Garfunkel",
    key: "C",
    capo: 0,
    bpm: 104,
    body: `{time: 4/4}
{section: Intro}
| [C] | [Cmaj7] | [C7] | [A7] |

{section: Verse 1}
I'm sittin' in…
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |

{section: Chorus}
Homeward bound, I…
| [C] | [F] | [G] | [C] |
| [C] | [F] | [G] | [C] |
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] | [C] |

{section: Verse 2}
Every day's an…
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |

{section: Chorus}
Homeward bound, I…
| [C] | [F] | [G] | [C] |
| [C] | [F] | [G] | [C] |
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] | [C] |

{section: Verse 3}
Tonight I'll sing…
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |
| [C] | [Cmaj7] | [C7] | [A7] |
| [Dm] | [Dm/C] | [G] | [G7] |

{section: Chorus}
Homeward bound, I…
| [C] | [F] | [G] | [C] |
| [C] | [F] | [G] | [C] |
| [F] | [G] | [C] | [Am] |
| [F] | [G] | [C] | [Am] |
| [Dm] | [G] | [C] | [C] |`,
  },
  {
    title: "A Hazy Shade of Winter",
    artist: "Simon & Garfunkel",
    key: "Am",
    capo: 0,
    bpm: 132,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [G] | [F] | [E] |
| [Am] | [G] | [F] | [E] |

{section: Verse 1}
Time, time, time…
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [F] | [E] |
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [F] | [E] |

{section: Chorus}
But look around…
| [C] | [G] | [C] | [G] |
| [F] | [G] | [Am] | [Am] |

{section: Verse 2}
Hear the Salvation…
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [F] | [E] |
| [Am] | [G] | [Am] | [G] |
| [Am] | [G] | [F] | [E] |

{section: Chorus}
But look around…
| [C] | [G] | [C] | [G] |
| [F] | [G] | [Am] | [Am] |

{section: Bridge}
Hang on to…
| [C] | [G] | [Am] | [Am] |
| [C] | [G] | [Am] | [Am] |
| [F] | [F] | [E] | [E] |

{section: Chorus}
Look around, leaves…
| [C] | [G] | [C] | [G] |
| [F] | [G] | [Am] | [Am] |

{section: Outro}
| [Am] | [G] | [F] | [E] |
| [Am] | [Am] | [Am] | [Am] |`,
  },
  {
    title: "Carolina in My Mind",
    artist: "James Taylor",
    key: "D",
    capo: 0,
    bpm: 92,
    body: `{time: 4/4}
{section: Intro}
| [D] | [Bm] | [Gmaj7] | [A7] |

{section: Verse 1}
Karin, she's a…
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [G] | [A] | [D] | [D] |

{section: Chorus}
In my mind…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Verse 2}
Dark and silent…
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [G] | [A] | [D] | [D] |

{section: Chorus}
In my mind…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Verse 3}
With a holy…
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [D] | [Bm] | [Gmaj7] | [A7] |
| [G] | [A] | [D] | [D] |

{section: Chorus}
In my mind…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |`,
  },
  {
    title: "Sweet Baby James",
    artist: "James Taylor",
    key: "D",
    capo: 0,
    bpm: 132,
    body: `{time: 3/4}
{section: Intro}
| [D] | [Bm] | [G] | [A] |

{section: Verse 1}
There is a…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [A] | [A] |
| [D] | [D] | [Bm] | [Bm] |
| [Em] | [Em] | [A] | [A] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [A] | [A] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Chorus}
Goodnight you moonlight…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [Bm] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Verse 2}
Now the first…
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [A] | [A] |
| [D] | [D] | [Bm] | [Bm] |
| [Em] | [Em] | [A] | [A] |
| [D] | [D] | [Bm] | [Bm] |
| [G] | [G] | [A] | [A] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |

{section: Chorus}
Goodnight you moonlight…
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [D] | [D] |
| [G] | [A] | [D] | [Bm] |
| [G] | [A] | [Bm] | [Bm] |
| [G] | [A] | [D] | [D] |`,
  },
  {
    title: "Both Sides, Now",
    artist: "Joni Mitchell",
    key: "D",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [D] | [G] | [D] | [D] |

{section: Verse 1}
Rows and flows…
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [G] | [A] |
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [Em] | [A] |

{section: Chorus}
I've looked at…
| [D] | [G] | [D] | [G] |
| [D] | [Bm] | [Em] | [A] |
| [D] | [Bm] | [G] | [A] |
| [D] | [G] | [D] | [D] |

{section: Verse 2}
Moons and Junes…
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [G] | [A] |
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [Em] | [A] |

{section: Chorus}
I've looked at…
| [D] | [G] | [D] | [G] |
| [D] | [Bm] | [Em] | [A] |
| [D] | [Bm] | [G] | [A] |
| [D] | [G] | [D] | [D] |

{section: Verse 3}
Tears and fears…
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [G] | [A] |
| [D] | [Bm] | [G] | [D] |
| [G] | [D] | [Em] | [A] |

{section: Chorus}
I've looked at…
| [D] | [G] | [D] | [G] |
| [D] | [Bm] | [Em] | [A] |
| [D] | [Bm] | [G] | [A] |
| [D] | [G] | [D] | [D] |`,
  },
  {
    title: "Harvest Moon",
    artist: "Neil Young",
    key: "D",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [D] [Dmaj7] | [D6] [Dmaj7] | [D] [Dmaj7] | [D6] [Dmaj7] |
| [Em7] | [Em7] | [A7] | [A7] |

{section: Verse 1}
Come a little…
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Chorus}
Because I'm still…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |
| [D] [Dmaj7] | [D6] [Dmaj7] | [D] [Dmaj7] | [D6] [Dmaj7] |

{section: Verse 2}
When we were…
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Chorus}
Because I'm still…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |
| [D] [Dmaj7] | [D6] [Dmaj7] | [D] [Dmaj7] | [D6] [Dmaj7] |

{section: Solo}
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |
| [D] [Dmaj7] | [D6] [Dmaj7] | [Em7] | [Em7] |

{section: Chorus}
Because I'm still…
| [G] | [G] | [D] | [D] |
| [G] | [G] | [A] | [A] |

{section: Outro}
| [D] [Dmaj7] | [D6] [Dmaj7] | [D] [Dmaj7] | [D] |`,
  },
  {
    title: "Old Man",
    artist: "Neil Young",
    key: "D",
    capo: 0,
    bpm: 72,
    body: `{time: 4/4}
{section: Intro}
| [D] | [F] [C] | [G] | [D] |

{section: Verse 1}
Old man lookin'…
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |

{section: Chorus}
Old man, look…
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Bridge}
Lullabies, look in…
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [D] |
| [F] | [C] | [G] | [D] |

{section: Verse 2}
Old man, look…
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |

{section: Chorus}
Old man, look…
| [D] | [F] [C] | [G] | [D] |
| [D] | [F] [C] | [G] | [D] |
| [Dm] | [Dm] | [Dm] | [Dm] |

{section: Outro}
| [D] | [F] [C] | [G] | [D] |`,
  },
  {
    title: "Down by the River",
    artist: "Neil Young",
    key: "D",
    capo: 0,
    bpm: 112,
    body: `{time: 4/4}
{section: Intro}
| [Em7] | [A] | [Em7] | [A] |

{section: Verse 1}
Be on my…
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |

{section: Chorus}
Down by the…
| [C] | [D] | [G] | [G] |
| [C] | [D] | [G] | [G] |
| [C] | [D] | [Em7] | [A] |

{section: Solo}
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |

{section: Verse 2}
You take my…
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [A] |

{section: Chorus}
Down by the…
| [C] | [D] | [G] | [G] |
| [C] | [D] | [G] | [G] |
| [C] | [D] | [Em7] | [A] |

{section: Outro}
| [Em7] | [A] | [Em7] | [A] |
| [Em7] | [A] | [Em7] | [Em7] |`,
  },
  {
    title: "Suzanne",
    artist: "Leonard Cohen",
    key: "E",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
Suzanne takes you…
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
And you want…
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |

{section: Verse 2}
And Jesus was…
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
And you want…
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |

{section: Verse 3}
Now Suzanne takes…
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [F#m] | [F#m] | [E] | [E] |
| [G#m] | [G#m] | [A] | [A] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |

{section: Chorus}
And you want…
| [G#m] | [G#m] | [A] | [A] |
| [E] | [E] | [E] | [E] |
| [G#m] | [G#m] | [F#m] | [F#m] |
| [E] | [E] | [E] | [E] |`,
  },
  {
    title: "Moonshadow",
    artist: "Cat Stevens",
    key: "D",
    capo: 0,
    bpm: 120,
    body: `{time: 4/4}
{section: Intro}
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |

{section: Chorus}
I'm bein' followed…
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |

{section: Verse 1}
And if I…
| [G] [D] | [G] [D] | [G] [D] | [G] [D] |
| [Bm] [Em] | [A] [D] | [Bm] [Em] | [A] [A] |

{section: Chorus}
I'm bein' followed…
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |

{section: Verse 2}
And if I…
| [G] [D] | [G] [D] | [G] [D] | [G] [D] |
| [Bm] [Em] | [A] [D] | [Bm] [Em] | [A] [A] |

{section: Verse 3}
And if I…
| [G] [D] | [G] [D] | [G] [D] | [G] [D] |
| [Bm] [Em] | [A] [D] | [Bm] [Em] | [A] [A] |

{section: Chorus}
I'm bein' followed…
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |

{section: Bridge}
Did it take…
| [Em] | [A] | [D] | [Bm] |
| [Em] | [A] | [D] | [D] |
| [Em] | [A] | [D] | [Bm] |
| [Em] | [A] | [A] | [A] |

{section: Chorus}
I'm bein' followed…
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |
| [D] [G] | [D] [G] | [D] [G] | [A] [D] |`,
  },
  {
    title: "High and Dry",
    artist: "Radiohead",
    key: "E",
    capo: 0,
    bpm: 87,
    body: `{time: 4/4}
{section: Intro}
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Verse 1}
Two jumps in…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Chorus}
Don't leave me…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Verse 2}
Drying up in…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Chorus}
Don't leave me…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Bridge}
Oh, it's the…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Chorus}
Don't leave me…
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |
| [F#m7] | [Asus2] | [E] | [E] |

{section: Outro}
| [F#m7] | [Asus2] | [E] | [E] |`,
  },
  {
    title: "Live Forever",
    artist: "Oasis",
    key: "G",
    capo: 0,
    bpm: 89,
    body: `{time: 4/4}
{section: Intro}
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |

{section: Verse 1}
Maybe I don't…
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |

{section: Chorus}
Maybe I just…
| [C] | [D] | [Em] | [D] |
| [C] | [D] | [Em] | [D] |
| [C] | [D] | [G] | [D] |
| [Am7] | [Am7] | [C] | [D] |

{section: Verse 2}
Maybe I will…
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |

{section: Chorus}
Maybe I just…
| [C] | [D] | [Em] | [D] |
| [C] | [D] | [Em] | [D] |
| [C] | [D] | [G] | [D] |
| [Am7] | [Am7] | [C] | [D] |

{section: Solo}
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [C] | [D] | [Em] | [D] |
| [C] | [D] | [G] | [G] |

{section: Outro}
Gonna live forever…
| [G] | [D] | [Am7] | [Am7] |
| [G] | [D] | [Am7] | [Am7] |
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "The A Team",
    artist: "Ed Sheeran",
    key: "G",
    capo: 2,
    bpm: 85,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Em] | [C] | [G] |

{section: Verse 1}
White lips, pale…
| [G] | [Em] | [C] | [G] |
| [G] | [Em] | [C] | [G] |

{section: Pre-Chorus}
And they say…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [D] | [D] |

{section: Chorus}
'Cause we're just…
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Ripped gloves, raincoat…
| [G] | [Em] | [C] | [G] |
| [G] | [Em] | [C] | [G] |

{section: Pre-Chorus}
And they say…
| [Em] | [C] | [G] | [D] |
| [Em] | [C] | [D] | [D] |

{section: Chorus}
'Cause we're just…
| [C] | [G] | [D] | [Em] |
| [C] | [G] | [D] | [D] |
| [C] | [G] | [D] | [Em] |
| [C] | [D] | [G] | [G] |

{section: Outro}
| [C] | [D] | [G] | [G] |`,
  },
  {
    title: "All Too Well",
    artist: "Taylor Swift",
    key: "C",
    capo: 0,
    bpm: 93,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Verse 1}
I walked through…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Pre-Chorus}
Oh, your sweet…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
'Cause there we…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Verse 2}
Photo album on…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Pre-Chorus}
And I forget…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
'Cause there we…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Bridge}
Maybe we got…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
'Cause there we…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |

{section: Outro}
All too well…
| [C] | [G] | [Am] | [F] |
| [C] | [G] | [Am] | [F] |
| [C] | [C] |`,
  },
  {
    title: "When I Was Your Man",
    artist: "Bruno Mars",
    key: "C",
    capo: 0,
    bpm: 73,
    body: `{time: 4/4}
{section: Intro}
| [C] | [C] |

{section: Verse 1}
Same bed but…
| [C] | [Em/B] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |
| [C] | [Em/B] | [Am] | [Am] |
| [F] | [Dm] | [G] | [G] |

{section: Pre-Chorus}
'Cause my heart…
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [Fm] | [C] | [C] |

{section: Chorus}
Too young, too…
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |

{section: Verse 2}
My pride, my…
| [C] | [Em/B] | [Am] | [Am] |
| [F] | [F] | [C] | [C] |
| [C] | [Em/B] | [Am] | [Am] |
| [F] | [Dm] | [G] | [G] |

{section: Pre-Chorus}
'Cause my heart…
| [Dm] | [G] | [C] | [Am] |
| [Dm] | [Fm] | [C] | [C] |

{section: Chorus}
Too young, too…
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |

{section: Bridge}
Although it hurts…
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |
| [F] | [G] | [Em] | [Am] |
| [Dm] | [G] | [C] | [C] |

{section: Outro}
| [Dm] | [G] | [C] | [C] |`,
  },
  {
    title: "Green Eyes",
    artist: "Coldplay",
    key: "G",
    capo: 0,
    bpm: 98,
    body: `{time: 4/4}
{section: Intro}
| [G] | [Am] | [C] | [G] |

{section: Verse 1}
Honey you are…
| [G] | [Am] | [C] | [G] |
| [G] | [Am] | [C] | [G] |

{section: Chorus}
And green eyes…
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |
| [C] | [D] | [G] | [G] |

{section: Verse 2}
Honey you are…
| [G] | [Am] | [C] | [G] |
| [G] | [Am] | [C] | [G] |

{section: Chorus}
And green eyes…
| [C] | [G] | [C] | [G] |
| [Am] | [C] | [G] | [G] |
| [C] | [D] | [G] | [G] |

{section: Outro}
| [G] | [Am] | [C] | [G] |
| [G] |`,
  },
  {
    title: "Stay with Me",
    artist: "Sam Smith",
    key: "C",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [C] | [C] |

{section: Verse 1}
Guess it's true…
| [Am] | [F] | [C] | [C] |
But…
| [Am] | [F] | [C] | [C] |
These…
| [Am] | [F] | [C] | [C] |
I…
| [Am] | [F] | [C] | [C] |

{section: Chorus}
Oh, won't you…
| [Am] | [F] | [C] | [C] |
'Cause…
| [Am] | [F] | [C] | [C] |
This…
| [Am] | [F] | [C] | [C] |
But…
| [Am] | [F] | [C] | [C] |

{section: Verse 2}
Why am I…
| [Am] | [F] | [C] | [C] |
No…
| [Am] | [F] | [C] | [C] |
And…
| [Am] | [F] | [C] | [C] |
But…
| [Am] | [F] | [C] | [C] |

{section: Chorus}
Oh, won't you…
| [Am] | [F] | [C] | [C] |
'Cause…
| [Am] | [F] | [C] | [C] |
This…
| [Am] | [F] | [C] | [C] |
But…
| [Am] | [F] | [C] | [C] |

{section: Chorus}
Oh, won't you…
| [Am] | [F] | [C] | [C] |
'Cause…
| [Am] | [F] | [C] | [C] |
This…
| [Am] | [F] | [C] | [C] |
But…
| [Am] | [F] | [C] | [C] |

{section: Outro}
| [Am] | [F] | [C] | [C] |
| [C] |`,
  },
  {
    title: "Losing My Religion",
    artist: "R.E.M.",
    key: "Am",
    capo: 0,
    bpm: 125,
    body: `{time: 4/4}
{section: Intro}
| [F] | [Am] | [F] | [Am] |
| [F] | [Am] | [G] | [G] |

{section: Verse 1}
Oh, life is…
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |

{section: Chorus}
That's me in…
| [F] | [Am] | [F] | [Am] |
| [F] | [Am] | [G] | [G] |

{section: Verse 2}
Every whisper of…
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |

{section: Chorus}
That's me in…
| [F] | [Am] | [F] | [Am] |
| [F] | [Am] | [G] | [G] |

{section: Bridge}
I thought that…
| [C] | [C] | [Dm] | [Dm] |
| [C] | [C] | [Dm] | [G] |

{section: Verse 3}
Consider this, consider…
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |

{section: Chorus}
That's me in…
| [F] | [Am] | [F] | [Am] |
| [F] | [Am] | [G] | [G] |

{section: Outro}
But that was…
| [Am] | [Em] | [Am] | [Em] |
| [Am] | [Em] | [Dm] | [G] |
| [Am] | [Am] |`,
  },
  {
    title: "Everybody Hurts",
    artist: "R.E.M.",
    key: "D",
    capo: 0,
    bpm: 64,
    body: `{time: 6/8}
{section: Intro}
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |

{section: Verse 1}
When your day…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |
| [Em] | [A] | [Em] | [A] |

{section: Chorus}
Don't let yourself…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |

{section: Verse 2}
Sometimes everything is…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |
| [Em] | [A] | [Em] | [A] |

{section: Chorus}
Everybody hurts…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |

{section: Bridge}
Don't throw your…
| [F#m] | [G] | [F#m] | [G] |
| [F#m] | [G] | [Em] | [A] |

{section: Chorus}
If you feel…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |

{section: Outro}
Hold on, hold…
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |
| [D] | [G] | [D] | [G] |`,
  },
  {
    title: "Otherside",
    artist: "Red Hot Chili Peppers",
    key: "Am",
    capo: 0,
    bpm: 123,
    body: `{time: 4/4}
{section: Intro}
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
How long, how…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 1}
Pour my life…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
How long, how…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Verse 2}
Scarlet starlet and…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Chorus}
How long, how…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Bridge}
Turn me on…
| [Em] | [C] | [Em] | [C] |
| [Em] | [C] | [G] | [G] |

{section: Chorus}
How long, how…
| [Am] | [F] | [C] | [G] |
| [Am] | [F] | [C] | [G] |

{section: Outro}
| [Am] | [F] | [C] | [G] |
| [Am] |`,
  },
  {
    title: "Patience",
    artist: "Guns N' Roses",
    key: "C",
    capo: 0,
    bpm: 118,
    body: `{time: 4/4}
{section: Intro}
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |

{section: Verse 1}
Shed a tear…
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |

{section: Chorus}
Said woman, take…
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |
| [Am] | [D] | [Am] | [D] |
| [Am] | [D] | [G] | [G] |

{section: Verse 2}
I sit here…
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |

{section: Chorus}
Said sugar, take…
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |
| [Am] | [D] | [Am] | [D] |
| [Am] | [D] | [G] | [G] |

{section: Solo}
| [C] | [G] | [A] | [D] |
| [C] | [G] | [E] | [E] |

{section: Outro}
I've been walkin'…
| [C] | [G] | [A] | [D] |
| [C] | [G] | [A] | [D] |
| [C] | [G] | [A] | [D] |
| [C] | [G] | [A] | [D] |`,
  },
  {
    title: "Wanted Dead or Alive",
    artist: "Bon Jovi",
    key: "D",
    capo: 0,
    bpm: 75,
    body: `{time: 4/4}
{section: Intro}
| [D] | [C] [G] | [D] | [C] [G] |

{section: Verse 1}
It's all the…
| [D] | [C] [G] | [D] | [D] |
| [D] | [C] [G] | [D] | [D] |

{section: Chorus}
I'm a cowboy…
| [C] [D] | [G] [F] | [C] [D] | [G] [F] |
| [C] [D] | [C] [D] | [D] | [D] |

{section: Verse 2}
Sometimes I sleep…
| [D] | [C] [G] | [D] | [D] |
| [D] | [C] [G] | [D] | [D] |

{section: Chorus}
I'm a cowboy…
| [C] [D] | [G] [F] | [C] [D] | [G] [F] |
| [C] [D] | [C] [D] | [D] | [D] |

{section: Solo}
| [D] | [C] [G] | [D] | [D] |
| [D] | [C] [G] | [D] | [D] |

{section: Verse 3}
I walk these…
| [D] | [C] [G] | [D] | [D] |
| [D] | [C] [G] | [D] | [D] |

{section: Chorus}
I'm a cowboy…
| [C] [D] | [G] [F] | [C] [D] | [G] [F] |
| [C] [D] | [C] [D] | [D] | [D] |

{section: Outro}
| [D] | [C] [G] | [D] | [C] [G] |
| [D] |`,
  },
  {
    title: "Under the Bridge",
    artist: "Red Hot Chili Peppers",
    key: "E",
    capo: 0,
    bpm: 84,
    body: `{time: 4/4}
{section: Intro}
| [D] | [F#] | [D] | [F#] |

{section: Verse 1}
Sometimes I feel…
| [E] | [B] | [C#m] | [G#m] |
Sometimes…
| [A] | [E] | [B] | [B] |
Is…
| [E] | [B] | [C#m] | [G#m] |
Lonely…
| [A] | [E] | [B] | [B] |

{section: Verse 2}
I drive on…
| [E] | [B] | [C#m] | [G#m] |
I…
| [A] | [E] | [B] | [B] |
She…
| [E] | [B] | [C#m] | [G#m] |
Well…
| [A] | [E] | [B] | [B] |

{section: Chorus}
I don't ever…
| [Em] | [D] | [Em] | [D] |
| [Em] | [D] | [C] | [C] |

{section: Verse 3}
It's hard to…
| [E] | [B] | [C#m] | [G#m] |
It's…
| [A] | [E] | [B] | [B] |
At…
| [E] | [B] | [C#m] | [G#m] |
Lonely…
| [A] | [E] | [B] | [B] |

{section: Chorus}
I don't ever…
| [Em] | [D] | [Em] | [D] |
| [Em] | [D] | [C] | [C] |

{section: Outro}
Under the bridge…
| [A] | [E] | [F#m] | [D] |
| [A] | [E] | [F#m] | [D] |
| [A] | [E] | [F#m] | [D] |
| [A] | [E] | [F#m] | [D] |`,
  },
  {
    title: "Dancing in the Dark",
    artist: "Bruce Springsteen",
    key: "A",
    capo: 2,
    bpm: 149,
    body: `{time: 4/4}
{section: Intro}
| [A] | [F#m] | [A] | [F#m] |

{section: Verse 1}
I get up…
| [A] | [F#m] | [A] | [F#m] |
| [A] | [F#m] | [A] | [F#m] |
| [D] | [Bm] | [D] | [Bm] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
You can't start…
| [D] | [E] | [F#m] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Verse 2}
Message keeps getting…
| [A] | [F#m] | [A] | [F#m] |
| [A] | [F#m] | [A] | [F#m] |
| [D] | [Bm] | [D] | [Bm] |
| [A] | [A] | [A] | [A] |

{section: Chorus}
You can't start…
| [D] | [E] | [F#m] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Bridge}
You sit around…
| [D] | [E] | [F#m] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Chorus}
You can't start…
| [D] | [E] | [F#m] | [F#m] |
| [D] | [E] | [A] | [A] |
| [D] | [E] | [F#m] | [F#m] |
| [D] | [E] | [A] | [A] |

{section: Outro}
| [A] | [F#m] | [A] | [F#m] |
| [A] | [F#m] | [A] | [F#m] |`,
  },
  {
    title: "I'm on Fire",
    artist: "Bruce Springsteen",
    key: "E",
    capo: 0,
    bpm: 108,
    body: `{time: 4/4}
{section: Intro}
| [E] | [E] | [E] | [E] |

{section: Verse 1}
Hey little girl…
| [E] | [E] |
Did…
| [A] | [E] |
I…
| [E] | [E] |
Oh…
| [A] [B] | [E] |

{section: Verse 2}
Tell me now…
| [E] | [E] |
Can…
| [A] | [E] |
I…
| [E] | [E] |
Oh…
| [A] [B] | [E] |

{section: Bridge}
Sometimes it's like…
| [A] | [E] | [A] | [E] |
And…
| [C#m] | [B] | [A] | [E] |

{section: Verse 3}
At night I…
| [C#m] | [B] |
And…
| [A] | [E] |
Only…
| [C#m] | [B] |
Oh…
| [A] | [E] |

{section: Outro}
| [E] | [E] | [A] | [E] |
| [E] | [E] | [E] | [E] |`,
  },
];
