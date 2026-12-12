// Run by .github/workflows/contributed-charts.yml on a "Chord chart:" issue:
//   node scripts/contributed-chart.mjs check|publish reply.md
// Writes the reply and, for publish, the song's file. The issue is read from
// the event file: its text comes from anyone and never reaches a shell.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const [, , mode, replyFile] = process.argv;
const { issue } = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
const vite = await createServer({ configFile: false, appType: "custom", server: { middlewareMode: true }, logLevel: "error" });
const { readContribution } = await vite.ssrLoadModule("/src/chart-check.ts");
const { identity } = await vite.ssrLoadModule("/src/catalog.ts");
const { song, genre, chart, errors, warnings, bars, words } = readContribution(issue.body ?? "");
await vite.close();

// Shown as text, so a chart cannot mention people or add links to the reply.
const list = (items) => items.map((item) => `- \`${item.replace(/[`\n]/g, " ")}\``).join("\n");
const passed = !errors.length;
let reply;
if (!passed) reply = `This chart needs changes before it can be reviewed:\n\n${list(errors)}\n\nEdit the issue and it is checked again. The format is in [What a chord chart is](https://github.com/freeappstore-online/chordbook/blob/main/docs/chord-chart.md).`;
else if (mode === "publish") {
  const slug = identity(song.title, song.artist).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `issue-${issue.number}`;
  const note = `Contributed by ${issue.user.login} on GitHub (issue #${issue.number}), CC0. Chords and short cues only; key, capo and tempo are practice settings and may differ from the recording.`;
  const { title, artist, key, capo, bpm, body } = song;
  writeFileSync(`src/contributed/${slug}.json`, JSON.stringify({ title, artist, genre, key, capo, bpm, body, note }, null, 2) + "\n");
  reply = "Approved, thank you. It will be in Discover in a few minutes, with your name on it.";
} else {
  const link = `https://chordbook.freeappstore.online/#chart=${encodeURIComponent(chart).replace(/\(/g, "%28").replace(/\)/g, "%29")}`;
  reply = `The format is fine: ${bars} bars, ${words} words.${warnings.length ? `\n\nWorth a look:\n\n${list(warnings)}` : ""}\n\n**Next:** an admin [plays it in Chordbook](${link}) along with the song, then adds the \`approved\` label to publish it.`;
}
writeFileSync(replyFile, reply + "\n");
if (mode === "publish" && !passed) process.exitCode = 1;
