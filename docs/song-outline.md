# Song outline

A **song outline** is the skeleton of a song: every section and every chord, bar by bar, with only a
few words to show where you are. You can play along with it if you already know the song. You cannot
learn the lyrics from it.

In the app these are labelled **Song chart**. Musicians would also say *chord chart*. It is not a
*lead sheet* (melody and full lyrics) or a *cue sheet* (the list of music used in a film or broadcast).

> Outlines from other people are not being accepted yet:
> [#116](https://github.com/freeappstore-online/chordbook/issues/116).

## What is in it

| Part | Rule |
|---|---|
| Title, artist | As released. One outline per song and artist. |
| Key, capo, tempo, time signature | Practice settings. They may differ from the recording. |
| Sections | Every section, in order, with repeats written out. |
| Chords | All of them, in full: every bar starts with its chord, and every change inside a bar is shown. |
| First lyric line of a section | Its first 1 to 3 words. |
| Every other lyric line | Its first word. |
| A chord change | Optionally, the one word it lands on. |

**Nothing else**: no other lyrics, melody, riffs, tabs or solos.

Use as few words as the player needs. Most outlines in the app have about one word for every four
bars, and nine in ten have no more than about one for every two. If the words alone read like the
lyrics, there are too many. Never give a whole line, unless it is
a single word.

## Format

Plain ChordPro text, which the app imports.

```
{title: Paper Boats}
{artist: Example Song}
{key: G}
{capo: 0}
{tempo: 92}
{time: 4/4}

{section: Intro}
| [G] | [C] | [G] | [D] |

{section: Verse 1}
Paper boats are…
| [G] | [C] |
Drifting…
| [G] [D] | [G] |

{section: Chorus}
And I | [C] follow [D] down | [G] |
Until…
| [C] [D] | [G] |
```

- `|` separates bars. The chords in a bar share its beats equally.
- For an unequal split, put the beats of each chord on the line above: `{beats: 3,1}`.
- A line of words ending in `…` sits above the bar where that lyric line starts.
- `[C] follow` means the chord lands on that word. Words before the first `|` are sung before the first chord.
- `{time: 3/4}` can appear again where the time signature changes.

The app reads this example in its tests (`web/src/song-outline.test.ts`).

## Where it may come from

Work the chords out yourself: by ear, by playing, or from knowing the song. A published source may be
used to **check** them, and should be named. Do not copy or convert a page from a chord or lyric site,
or a songbook. This also rules out songs brought in with **Find and add** or pasted from such a page:
those are for your own library.

An AI assistant can write the outline, but it can be confidently wrong about chords, bars and which
word a chord lands on. A person has to play it along with the song before it is shared. Leave out any
word you are not sure of; a missing word does no harm and a wrong one does.

### Is it free of copyright?

Not guaranteed, so do not describe it that way. Titles, single words and common chord progressions are
generally not protected on their own, and an outline is meant to stay within that. But the song itself
is still protected, the law differs by country, and an outline with enough of the words or a distinctive
arrangement could cross the line. That is why the word limits are strict and why an outline is removed
if the rights holder objects. This is a working rule, not legal advice.

## Prompt for an AI assistant

```
Write a song outline for "TITLE" by ARTIST in the format described at
https://github.com/freeappstore-online/chordbook/blob/main/docs/song-outline.md

- Give every section in order and every chord, bar by bar.
- Words: the first 1 to 3 words of each section, then only the first word of each later line.
  Never a whole line, and no other lyrics.
- Do not copy from chord or lyric websites. List any source you used to check the chords.
- If you are unsure of a chord, a bar count or a word, say so. Do not guess.

Return the ChordPro text, then the list of things I should check by playing along.
```
