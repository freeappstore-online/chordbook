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
];
