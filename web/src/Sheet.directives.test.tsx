import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { readLyricReview } from "./lyric-review";
import { chordsIn } from "./chords";
import { fromChordPro } from "./chordpro";
import { Sheet } from "./Sheet";

const headings = (body: string) =>
  [...renderToStaticMarkup(createElement(Sheet, { body })).matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].map((match) => match[1]);
const text = (body: string) => renderToStaticMarkup(createElement(Sheet, { body })).replace(/<[^>]+>/g, "");

it("never shows a ChordPro directive it does not draw", () => {
  for (const line of ["{capo: 3}", "{composer: A. Writer}", "{copyright: 1900}", "{columns: 2}", "{define: G 3 2 0 0 0 3}", "{new_page}", "{End_Of_Chorus} "])
    expect(text(`${line}\n[C]la`)).not.toMatch(/[{}]|apo|omposer|opyright|olumns/);
});

it("names unlabelled sections after their own kind", () => {
  expect(headings("{start_of_verse}\n[C]a\n{soc}\n[C]b\n{start_of_bridge}\n[C]c\n{chorus}\n{section: Coda}\n[C]d\n{comment: Slowly}"))
    .toEqual(["Verse", "Chorus", "Bridge", "Chorus", "Coda", "Slowly"]);
  expect(readLyricReview("{sov}\n[C]one").occurrences[0].section).toBe("Verse");
});

it("counts every chord the sheet can play and skips ChordPro comment lines on import", () => {
  expect(chordsIn("[Dm7b5]a [E7#9]b [C]c [not a chord]d")).toEqual(["Dm7b5", "E7#9", "C"]);
  expect(fromChordPro("# made by a tool\n{title: Demo}\n[C]la").body).toBe("[C]la");
  expect(fromChordPro("# 1 song\n[C]la").body).toBe("# 1 song\n[C]la");
});
