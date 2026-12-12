# Chord chart

A **chord chart** in Chordbook is the skeleton of a song: every section and every chord, bar by bar,
with only a few words to show where you are. You can play along with it if you already know the song.
You cannot learn the lyrics from it.

Other sites also use the name for sheets with full lyrics; here it never includes them. It is not a
*lead sheet* (melody and full lyrics) or a *cue sheet* (the list of music used in a film or broadcast).

Anyone can [contribute one](#contribute-one).

## What is in it

| Part | Rule |
|---|---|
| Title, artist | As released. One chart per song and artist. |
| Key, capo, tempo, time signature | Practice settings. They may differ from the recording. |
| Sections | Every section, in order, with repeats written out. |
| Chords | All of them, in full: every bar starts with its chord, and every change inside a bar is shown. |
| First lyric line of a section | Its first 1 to 3 words. |
| Every other lyric line | Its first word. |
| A chord change | Optionally, the one word it lands on. |

**Nothing else**: no other lyrics, melody, riffs, tabs or solos.

Use as few words as the player needs. Most charts in the app have about one word for every four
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

The app reads this example in its tests (`web/src/chart-check.test.ts`).

## Where it may come from

Work the chords out yourself: by ear, by playing, or from knowing the song. A published source may be
used to **check** them, and should be named. Do not copy or convert a page from a chord or lyric site,
or a songbook. A song brought in with **Find and add** is such a copy, so it stays in your own library:
the words and the arrangement are that page's, and it has no bars or timing, which a chart needs. You can
still have an AI assistant look a song up, compare sources and write a new chart with the prompt below.

An AI assistant can write the chart, but it can be confidently wrong about chords, bars and which
word a chord lands on. A person has to play it along with the song before it is shared. Leave out any
word you are not sure of; a missing word does no harm and a wrong one does.

### Is it free of copyright?

Not guaranteed, so do not describe it that way. Titles, single words and common chord progressions are
generally not protected on their own, and a chart is meant to stay within that. But the song itself
is still protected, the law differs by country, and a chart with enough of the words or a distinctive
arrangement could cross the line. That is why the word limits are strict and why a chart is removed
if the rights holder objects. This is a working rule, not legal advice.

## Contribute one

You need a GitHub account.

1. Write the chart yourself, or give your AI assistant the prompt below.
2. Save it as a `.cho` file, import it in Chordbook (the arrow icon above the song list) and play it along with the song. Fix what is wrong.
3. Open [Contribute a chord chart](https://github.com/freeappstore-online/chordbook/issues/new?template=chord-chart.yml),
   paste it and tick the boxes. They say that you played it, that it is not copied, and that you release it
   under [CC0](https://creativecommons.org/publicdomain/zero/1.0/), so anyone can use it freely.

A reply says within a few minutes whether the format is fine. Edit the issue to correct it. Then an admin
of the app plays it and, if it is right, publishes it in Discover with your GitHub name in the song's
information.

To correct or remove a chart that is already in the app,
[open an ordinary issue](https://github.com/freeappstore-online/chordbook/issues/new).

### For admins

Open the link in the reply: it plays the chart without saving it. To publish, add the `approved` label; only
repository admins can. The chart is saved in `web/src/contributed/` and deployed. To decline, say why and
close the issue. To remove a published chart, delete its file.

## Prompt for an AI assistant

```
Write a chord chart for "TITLE" by ARTIST in the format described at
https://github.com/freeappstore-online/chordbook/blob/main/docs/chord-chart.md

- Give every section in order and every chord, bar by bar.
- Words: the first 1 to 3 words of each section, then only the first word of each later line.
  Never a whole line, and no other lyrics.
- Do not copy from chord or lyric websites. List any source you used to check the chords.
- If you are unsure of a chord, a bar count or a word, say so. Do not guess.

Return the ChordPro text, then the list of things I should check by playing along.
Do not submit it for me before I have played it.
```
