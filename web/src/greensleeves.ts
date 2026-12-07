// Chappell, Popular Music of the Olden Time, vol. I, p. 230 (1859),
// "Tune of Green Sleeves. Oldest copy", harmonised by G. A. Macfarren:
// https://en.wikisource.org/wiki/Page:Popular_Music_of_the_Olden_Time,_Volume_1.pdf/264
// The historical score has lyric underlay, 6/8 and a one-eighth pickup.
// Its E-minor harmony is transposed to A minor and reduced to root-position
// guitar chords; doubled notes, inversions and passing tones are omitted.
// The repository's existing lyric variant is retained. Its "For I have loved
// you well and long" fits the source's third-line rhythm, with "loved you"
// occupying the two attacks used by the printed "lov-ed".
// Each playback tick/dot is an EIGHTH note, not a dotted-quarter beat.
export const GREENSLEEVES_BPM = 180; // dotted-quarter = 60; practice tempo.
export const GREENSLEEVES_KEY = "Am";
export const GREENSLEEVES_NOTE = "Traditional English melody; historical Macfarren setting in Chappell, Popular Music of the Olden Time I, p. 230 (1859), transposed to A minor and reduced to root-position guitar chords. Existing verse and refrain selection, followed by the verse melody instrumentally. 6/8: each dot and BPM tick counts an eighth note; count 1–2–3, 4–5–6 (180 ticks = 60 dotted-quarter pulses per minute). The one-eighth instrumental pickup continues under the preceding held Am box. Source: https://en.wikisource.org/wiki/Page:Popular_Music_of_the_Olden_Time,_Volume_1.pdf/264";

export const GREENSLEEVES_BODY = `{time: 6/8}
{pickup: 1}
{section: Verse}
{beats: 1,3,3,6}
[Am]A[F]las, my [C]love, you [G]do me wrong,
{beats: 3,3,5,1}
To [Am]cast me [F]off dis[E]courteously.[Am]
{beats: 3,3,6}
For [F]I have [C]loved you [G]well and long,
{beats: 3,3,6}
De[Am]lighting in [E]your [Am]company.

{section: Chorus}
{beats: 3,3,6}
[Em]Green[C]sleeves was [G]all my joy,
{beats: 3,3,6}
[Am]Green[F]sleeves was [E]my delight,
{beats: 3,3,6}
[Em]Green[C]sleeves was my [G]heart of gold,
{beats: 3,3,6}
And [Am]who but my [E]lady [Am]Greensleeves.

{section: Instrumental}
{beats: 3,3,6}
[F] [C] [G]
{beats: 3,3,5,1}
[Am] [F] [E] [Am]
{beats: 3,3,6}
[F] [C] [G]
{beats: 3,3,5}
[Am] [E] [Am]`;
