import { CATALOG, GENRES } from "./catalog";
import { isChordToken } from "./chords";
import { fromChordPro } from "./chordpro";
import { KEY_RE, type Song } from "./song";
import { songKeys } from "./song-names";
import { BAR_LINE, bars, leadIn, meterOf } from "./timeline";

// Checks a contributed chord chart (docs/chord-chart.md) before a person plays
// it: readable by the app, whole bars, and no more words than a chart may have.
export interface ChartReport { song: Song; errors: string[]; warnings: string[]; bars: number; words: number }

const wordCount = (text: string) => text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
const HEADER = /^\s*\{(title|artist|key|capo|tempo):\s*([^}]*)\}\s*$/i;

export function checkChart(text: string): ChartReport {
  const errors: string[] = [], warnings: string[] = [];
  const header = new Map(text.split("\n").flatMap((line) => {
    const match = line.match(HEADER);
    return match ? [[match[1].toLowerCase(), match[2].trim()] as const] : [];
  }));
  const song: Song = { ...fromChordPro(text), kind: "chart" };
  for (const name of ["title", "artist"]) {
    const value = header.get(name);
    if (!value) errors.push(`Add a {${name}: …} line.`);
    else if (value.length > 160) errors.push(`The ${name} is too long.`);
  }
  if (!KEY_RE.test(header.get("key") ?? "")) errors.push("Add a {key: …} line, such as {key: G} or {key: Am}.");
  if (!/^(\d|1[0-2])$/.test(header.get("capo") ?? "0")) errors.push("{capo: …} must be 0 to 12.");
  const tempo = Number(header.get("tempo"));
  if (!(tempo >= 30 && tempo <= 240)) errors.push("Add a {tempo: …} line, 30 to 240.");
  if (!/\{time:/i.test(text)) errors.push("Add a {time: …} line, such as {time: 4/4}.");

  let meter = 4, sections = 0, first = true, barCount = 0, words = 0, beats: number[] | undefined, partial = false;
  song.body.split("\n").forEach((raw) => {
    const line = raw.trim(), where = `“${line.slice(0, 60)}”`;
    if (!line) return;
    if (line.startsWith("{")) {
      const time = meterOf(line);
      if (time) meter = time.beats;
      else if (/^\{section:\s*[^}]+\}$/i.test(line)) {
        sections++; first = true;
        if (line.length > 50) errors.push(`${where}: the section name is too long.`);
      } else if (/^\{beats:\s*\d+(\s*,\s*\d+)*\s*\}$/i.test(line)) beats = line.match(/\d+/g)!.map(Number);
      else if (/^\{pickup:\s*\d+\s*\}$/i.test(line)) partial = true;
      else if (!/^\{pulse:\s*\d+\s*\}$/i.test(line)) errors.push(`${where} is not used in a chord chart.`);
      return;
    }
    if (!sections) { errors.push(`${where} comes before the first {section: …}.`); sections = 1; }
    if (!BAR_LINE.test(line)) {
      const count = wordCount(line), most = first ? 3 : 1;
      if (/[[\]|]/.test(line)) errors.push(`${where}: start the line with | and put each chord in [ ].`);
      else if (count > most) errors.push(`${where} has ${count} words; ${first ? "the first line of a section may have 3" : "later lines may have 1"}.`);
      words += count; first = false;
      return;
    }
    const lead = wordCount(leadIn(line));
    if (lead > 3) errors.push(`${where}: at most 3 words before the first bar.`);
    words += lead;
    if (lead) first = false;
    const row = bars(line);
    barCount += row.length;
    const durations = beats; beats = undefined;
    if (durations && durations.length !== row.reduce((n, bar) => n + bar.chords.length, 0)) errors.push(`${where}: the {beats: …} line must have one number for each chord.`);
    else if (durations && !partial && durations.reduce((a, b) => a + b, 0) % meter) warnings.push(`${where}: the beats do not add up to whole bars.`);
    for (const bar of row) if (!durations && bar.chords.length > meter) errors.push(`${where}: more chords than beats in a bar.`);
    for (const [, chord, after] of line.matchAll(/\[([^\]]*)\]([^[|]*)/g)) {
      if (chord.length > 12 || !isChordToken(chord)) errors.push(`[${chord.slice(0, 20)}] is not a chord the app knows.`);
      const count = wordCount(after);
      if (count > 1) errors.push(`${where}: only the one word a chord lands on.`);
      words += count;
    }
  });
  if (!barCount) errors.push("There are no bars. Write them as | [G] | [C] |.");
  else if (words / barCount > 1.5) errors.push(`Too many words: ${words} in ${barCount} bars.`);
  else if (words / barCount > 0.75) warnings.push(`More words than most charts: ${words} in ${barCount} bars.`);

  const names = new Set(songKeys(song.title, song.artist));
  const known = CATALOG.find((entry) => (entry.kind === "chart" || entry.kind === "sheet") && songKeys(entry.title, entry.artist).some((key) => names.has(key)));
  if (known) errors.push(`${known.title} by ${known.artist} is already in the app. To correct it, open an ordinary issue that says what is wrong.`);
  return { song, errors: [...new Set(errors)], warnings: [...new Set(warnings)], bars: barCount, words };
}

// The answers of the "Contribute a chord chart" issue form.
export function readContribution(issue: string) {
  const text = issue.replace(/\r\n?/g, "\n");
  const answer = (heading: string) => text.split(`### ${heading}\n`)[1]?.split("\n### ")[0].trim() ?? "";
  const chart = answer("Chord chart").replace(/^```\w*\n/, "").replace(/\n?```$/, "");
  const report = checkChart(chart), genre = answer("Genre");
  if (!GENRES.includes(genre)) report.errors.push(`Choose a genre: ${GENRES.join(", ")}.`);
  const confirmed = answer("Before you send it").split("\n").filter((line) => /^- \[x\]/i.test(line)).length;
  if (confirmed < 3) report.errors.push("Tick all three boxes once they are true.");
  return { ...report, genre, chart };
}
