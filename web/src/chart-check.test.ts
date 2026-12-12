import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { GENRES } from "./catalog";
import { checkChart, readContribution } from "./chart-check";
import { CHARTS } from "./charts";
import { CONTRIBUTED } from "./contributed";
import { chordTimeline } from "./timeline";

const doc = readFileSync("../docs/chord-chart.md", "utf8");
const example = doc.match(/```\n(\{title:[\s\S]*?)\n```/)![1];
const form = readFileSync("../.github/ISSUE_TEMPLATE/chord-chart.yml", "utf8");
const issue = (chart: string, { genre = "Pop", ticks = 3 } = {}) =>
  `### Chord chart\n\n\`\`\`text\n${chart}\n\`\`\`\n\n### Genre\n\n${genre}\n\n### How it was made\n\nBy ear\n\n### Before you send it\n\n${"- [x] yes\n".repeat(ticks)}${"- [ ] no\n".repeat(3 - ticks)}`;

// People and AI assistants copy the example, so the app has to read it.
it("accepts the example in docs/chord-chart.md", () => {
  const { song, errors, warnings, bars } = checkChart(example);
  expect({ errors, warnings, bars }).toEqual({ errors: [], warnings: [], bars: 12 });
  expect(song).toMatchObject({ title: "Paper Boats", artist: "Example Song", key: "G", capo: 0, bpm: 92, kind: "chart" });
  const chords = chordTimeline(song.body);
  expect(chords.map((c) => c.chord).join(" ")).toBe("G C G D G C G D G C D G C D G");
  expect(chords.reduce((beats, c) => beats + c.beats, 0)).toBe(12 * 4);
});

it("refuses lyrics, unknown chords, unreadable lines and missing details", () => {
  const errors = (from: string, to: string) => checkChart(example.replace(from, to)).errors.join("\n");
  expect(errors("Paper boats are…", "Paper boats are sailing…")).toContain("has 4 words");
  expect(errors("Drifting…", "Drifting out…")).toContain("later lines may have 1");
  expect(errors("follow [D]", "follow the river [D]")).toContain("only the one word");
  expect(errors("And I |", "And so then I |")).toContain("at most 3 words");
  expect(errors("[G] | [C] | [G]", "[H] | [C] | [G]")).toContain("[H] is not a chord");
  expect(errors("[G] | [C] | [G]", "[G(a whole line of words)] | [C] | [G]")).toContain("is not a chord");
  expect(errors("{section: Intro}", "{section: Intro}\n{comment: words words words}")).toContain("not used in a chord chart");
  expect(errors("{key: G}\n", "")).toContain("{key: …}");
  expect(errors("{title: Paper Boats}\n", "")).toContain("{title: …}");
  expect(errors("[G] [D] |", "[G] [D] [G] [D] [G] |")).toContain("more chords than beats");
  expect(checkChart("hello").errors.length).toBeGreaterThan(3);
});

it("refuses a song that already has a chart, however it is written", () => {
  const hey = example.replace("Paper Boats", "Hey Jude (Remastered)").replace("Example Song", "Beatles");
  expect(checkChart(hey).errors.join()).toContain("Hey Jude by The Beatles is already in the app");
  const traditional = example.replace("Paper Boats", "Down in the Valley").replace("Example Song", "Traditional");
  expect(checkChart(traditional).errors.join()).toContain("Down in the Valley by Traditional · Public domain is already in the app");
});

it("keeps almost every chart already in the app within the same limits", () => {
  const over = CHARTS.filter((c) => checkChart(`{title: ${c.title}}\n{artist: ${c.artist}}\n{key: ${c.key}}\n{capo: ${c.capo}}\n{tempo: ${c.bpm}}\n${c.body}`)
    .errors.some((error) => !error.includes("already in the app")));
  expect(over.length).toBeLessThan(10); // Hand-annotated ones.
});

it("reads the issue form's answers", () => {
  expect(readContribution(issue(example))).toMatchObject({ genre: "Pop", errors: [], song: { title: "Paper Boats" } });
  expect(readContribution(issue(example).replace(/\n/g, "\r\n")).errors).toEqual([]);
  expect(readContribution(issue(example, { ticks: 2 })).errors.join()).toContain("Tick all three boxes");
  expect(readContribution(issue(example, { genre: "Polka" })).errors.join()).toContain("Choose a genre");
  expect(readContribution("").errors.length).toBeGreaterThan(0);
  for (const label of ["Chord chart", "Genre", "Before you send it"]) expect(form).toContain(`label: ${label}\n`);
  expect([...form.matchAll(/^ {8}- "(.+)"$/gm)].map((m) => m[1])).toEqual([...GENRES].sort());
});

it("has only valid contributed charts", () => {
  for (const c of CONTRIBUTED) {
    const { errors } = checkChart(`{title: ${c.title}}\n{artist: ${c.artist}}\n{key: ${c.key}}\n{capo: ${c.capo}}\n{tempo: ${c.bpm}}\n${c.body}`);
    expect(errors.filter((error) => !error.includes("already in the app"))).toEqual([]);
    expect(GENRES).toContain(c.genre);
  }
});
