import { KEY_RE, type Song, newSong } from "./song";
import { isChordToken } from "./chords";

export function toChordPro(song: Song) {
  return `{title: ${song.title}}\n{artist: ${song.artist}}\n{key: ${song.key}}\n{capo: ${song.capo}}\n{tempo: ${song.bpm}}\n\n${song.body}`;
}
const FILLER = /^(?:\|+|-+|%|\(?x\d+\)?|N\.?C\.?)$/i;
const SECTION =
  /^(?:\[([^\]]+)\]|((?:intro|verse|pre-?chorus|chorus|bridge|outro|solo|instrumental|interlude|refrain)(?: ?\d+)?):?)$/i;
export const isChordLine = (line: string) => {
  const tokens = line.trim().split(/\s+/);
  return (
    tokens.some(isChordToken) &&
    tokens.every((t) => isChordToken(t) || FILLER.test(t))
  );
};
// The same text with chord lines, section labels and [chord] marks blanked out,
// every other character at its old place: what is left is the lyric (#117).
export const blankChords = (text: string) =>
  text.split("\n").map((line) => {
    const label = line.trim().match(SECTION);
    return label || isChordLine(line) ? " ".repeat(line.length)
      : line.replace(/\[([^\]\s]+)\]/g, (mark, chord: string) => isChordToken(chord) ? " ".repeat(mark.length) : mark);
  }).join("\n");
// Chord sites put chords on their own line above the lyric. Fold each chord
// line into the lyric below it; text that is already ChordPro passes through.
export function inlineChords(text: string, sections = true): string {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const section = line.trim().match(SECTION);
    const label = section?.[1] ?? section?.[2];
    if (sections && label && !isChordToken(label) && !FILLER.test(label)) {
      out.push(`{section: ${label}}`);
      continue;
    }
    if (!isChordLine(line)) {
      out.push(line);
      continue;
    }
    const next = lines[i + 1];
    if (
      !next?.trim() ||
      /[[{]/.test(next) ||
      isChordLine(next) ||
      SECTION.test(next.trim())
    ) {
      out.push(
        line.replace(/\S+/g, (t) => (isChordToken(t) ? `[${t}]` : t)),
      );
      continue;
    }
    let lyric = next.padEnd(line.length);
    for (const m of [...line.matchAll(/\S+/g)].reverse())
      if (isChordToken(m[0]))
        lyric = `${lyric.slice(0, m.index)}[${m[0]}]${lyric.slice(m.index)}`;
    out.push(lyric.trimEnd());
    i++;
  }
  return out.join("\n");
}
export function fromChordPro(text: string): Song {
  if (text.length > 200000)
    throw new Error("Please use a file smaller than 200 KB.");
  const song = newSong();
  song.title = "Imported song";
  // In a ChordPro file sections are {section} directives, so a lyric line
  // that reads "Intro" or "Chorus" stays a lyric line.
  const chordPro = /^\s*\{[a-z_]+\s*:/im.test(text);
  song.body = inlineChords(chordPro ? text.replace(/^#.*\r?\n?/gm, "") : text, !chordPro)
    .replace(
      /\{(title|t|artist|subtitle|st|key|capo|tempo):\s*([^}]*)\}/gi,
      (_, tag: string, value: string) => {
        const k = tag.toLowerCase();
        value = value.trim();
        if (["title", "t"].includes(k)) song.title = value;
        if (["artist", "subtitle", "st"].includes(k)) song.artist = value;
        if (k === "key" && KEY_RE.test(value)) song.key = value;
        if (k === "capo" && /^\d+$/.test(value) && +value <= 12)
          song.capo = +value;
        // A song exported while slowed down or sped up can be outside the range.
        if (k === "tempo" && +value > 0) song.bpm = Math.min(240, Math.max(30, +value));
        return "";
      },
    )
    .trim();
  return song;
}
