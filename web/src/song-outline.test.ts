import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { fromChordPro } from "./chordpro";
import { chordTimeline } from "./timeline";

// People and AI assistants copy the example, so the app has to read it.
it("imports the example in docs/song-outline.md", () => {
  const doc = readFileSync("../docs/song-outline.md", "utf8");
  const song = fromChordPro(doc.match(/```\n(\{title:[\s\S]*?)```/)![1]);
  expect(song).toMatchObject({ title: "Paper Boats", artist: "Example Song", key: "G", capo: 0, bpm: 92 });
  const chords = chordTimeline(song.body);
  expect(chords.map((c) => c.chord).join(" ")).toBe("G C G D G C G D G C D G C D G");
  expect(chords.reduce((beats, c) => beats + c.beats, 0)).toBe(12 * 4);
});
