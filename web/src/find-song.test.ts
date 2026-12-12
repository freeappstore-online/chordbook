// @vitest-environment happy-dom
import { expect, it, vi } from "vitest";
vi.mock("./fas", () => ({ fas: {} }));
import { buildChordTask } from "./agent";
import { parseCleanup } from "./ai";
import { bodyChords, keepPageChords, knownSong, pageCapo, pageChords, sameName, shapeKey } from "./find-song";
import { aiReply } from "./fixtures/positions";
import { newSong } from "./song";

const PAGE = "Capo: \n4th fret\n[Intro]\nG    |     |C   D  |G     || x2\n\n   Gsus4   G/B\nGreen lanterns glow\nA quiet word on paper";

it("knows songs already saved or in the catalog, whatever the spelling of the name", () => {
  const mine = { ...newSong(), title: "Paper Lanterns", artist: "The Synthetics" };
  expect(knownSong([mine], { title: " paper lanterns", artist: "synthetics" })).toBe(mine);
  expect(knownSong([], { title: "take me home country roads", artist: "John Denver" })?.kind).toBe("chart");
  expect(knownSong([], { title: "Paper Lanterns", artist: "Synthetics" })).toBeUndefined();
  expect(sameName({ title: "Song", artist: "The The" }, { title: "Song", artist: "Other" })).toBe(false);
});

it("reads a page's own chords and capo, and drops chords the page does not show", () => {
  expect([...pageChords(PAGE)].sort()).toEqual(["C", "D", "G", "G/B", "Gsus4"]);
  expect(keepPageChords("[Gsus4]Green [F#m]lanterns [G/B]glow", PAGE)).toBe("[Gsus4]Green lanterns [G/B]glow");
  expect([...bodyChords("[G]a [G]b [C]")]).toEqual(["G", "C"]);
  expect(pageChords("A quiet word on paper\nnothing here").size).toBe(0);
  expect(pageCapo(PAGE)).toBe(4);
  expect(pageCapo("Tuning: E A D G B EKey: ECapo: \n4th fret\n[Intro]")).toBe(4);
  expect(shapeKey("E", 4, new Set(["C", "G", "Em"]))).toBe("C");
  expect(shapeKey("G", 2, new Set(["G", "D"]))).toBe("G");
  expect(pageCapo("Capo 2")).toBe(2);
  expect(pageCapo("No capo\n\n1965 recording")).toBe(0);
  expect(pageCapo("Standard tuning")).toBe(0);
});

it("asks the agent for a verbatim copy of a chord page, within the platform's limit", () => {
  const { type, input } = buildChordTask({ title: "Paper Lanterns", artist: "The Synthetics" });
  expect(type).toBe("web.extract");
  expect(input.mode).toBe("copy");
  expect(input.instruction).toContain("value=Paper%20Lanterns");
  expect(input.instruction).not.toMatch(/\bwrite\b|from memory/i);
  expect(new TextEncoder().encode(buildChordTask({ title: "Long title ".repeat(8), artist: "Long artist ".repeat(6) }).input.instruction).length).toBeLessThan(4096);
});

it("keeps a chord placed at a word's very start or right after its last letter", () => {
  const text = "Green lanterns glow";
  const song = parseCleanup(aiReply({ title: "T", lines: [{ from: 0, to: 3, chords: [{ at: "0+0", chord: "G" }, { at: "1", chord: "D" }, { at: "2+4", chord: "C" }] }] }), text);
  expect(song.body).toBe("[G]Green [D]lanterns glow[C]");
});
