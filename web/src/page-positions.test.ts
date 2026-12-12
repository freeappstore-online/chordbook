import { describe, expect, it, vi } from "vitest";
vi.mock("./fas", () => ({ fas: {} }));
import { parseCleanup } from "./ai";
import { chartContext } from "./chart-context";
import { aiReply } from "./fixtures/positions";
import { pageChords } from "./page-positions";
import { newSong } from "./song";

const chart = "{time: 4/4}\n{section: Verse 1}\nOver paper…\n| [D] | [A] | [G] | [D] |";
// Words 0-3 are "[Verse 1]" and the first chord line; the page is a tone lower.
const page = "[Verse 1]\n     C          G7\nOver paper boats drifting\nF         C\nslow, and home again";
const word = (text: string, find: string) => text.slice(0, text.indexOf(find)).split(/\s+/).length - 1;
const reply = (source: string, cuts: [string, string?][]) => aiReply({ title: "Paper Boats", placements: cuts.map(([from, to], id) =>
  ({ id, from: word(source, from), to: to ? word(source, to) : source.split(/\s+/).length })) });
const importSong = (source: string, cuts: [string, string?][], body = chart) => {
  const context = chartContext({ ...newSong(), kind: "chart", body })!;
  return parseCleanup(reply(source, cuts), source, context.body, context.wordCues, context.cueOnly, context.onsetAnchors);
};
const sung = (body: string) => body.split("\n").filter(line => !line.startsWith("{")).join(" ").replace(/\s+/g, " ").trim();

describe("chord positions read from the pasted page", () => {
  it("puts chords on the word the page shows, whatever the AI chose and whatever the page's key", () => {
    const { body, check } = importSong(page, [["Over", "boats"], ["boats", "drifting"], ["drifting", "and"], ["and"]]);
    expect(sung(body)).toBe("[D]Over paper boats [A]drifting [G]slow, and [D]home again");
    expect(check).toBeUndefined();
  });

  it("keeps the AI's placement when the page has other chords or none", () => {
    const cuts: [string, string?][] = [["Over", "boats"], ["boats", "drifting"], ["drifting", "and"], ["and"]];
    for (const source of [page.replace("     C          G7", "     Em         Bm").replace("F         C", "Bm        Em"), page.replace("     C          G7\n", "").replace("F         C\n", "")])
      expect(sung(importSong(source, cuts).body)).toBe("[D]Over paper [A]boats [G]drifting slow, [D]and home again");
  });

  it("restores a pickup word the AI skipped between two ranges", () => {
    const source = "Over paper boats drifting\nslow, and home again";
    expect(sung(importSong(source, [["Over", "boats"], ["boats", "drifting"], ["slow", "and"], ["home"]]).body))
      .toBe("[D]Over paper [A]boats drifting [G]slow, and [D]home again");
  });

  it("reads a chord over a space, punctuation, a word, inside a held word and past the line", () => {
    const at = (chords: string, lyric: string) => pageChords(`${chords}\n${lyric}`).map(({ at }) => lyric.slice(at - chords.length - 1).split(" ")[0]);
    expect(at("     C    G", "Over, paper")).toEqual(["paper", "paper".slice(4)]);
    expect(at("    C", "Over, paper")).toEqual(["paper"]);
    expect(at("G      C", "Hallelujah")).toEqual(["Hallelujah", "jah"]);
    expect(at("        C", "Over")).toEqual([""]);
  });
});

describe("landing words a contributed chart marks", () => {
  const marked = "{time: 4/4}\n{section: Verse 1}\nOver paper…\n| [D] | [A] drifting | [G] missing | [D] home |";
  it("holds the AI to them, lists one the page lacks and never blocks the song", () => {
    const source = "Over paper boats drifting\nslow, and home again";
    const { body, check } = importSong(source, [["Over", "boats"], ["boats", "drifting"], ["slow", "and"], ["and"]], marked);
    expect(sung(body)).toBe("[D]Over paper boats [A]drifting [G]slow, and [D]home again");
    expect(check).toEqual([2]);
  });
});
