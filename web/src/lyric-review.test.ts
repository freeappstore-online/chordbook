import { describe, expect, it } from "vitest";
import { chordTimeline } from "./timeline";
import { readLyricReview, writeLyricReview, moveReviewBoundary, splitReviewLine, joinReviewLine } from "./lyric-review";
import { HALLELUJAH_BODY } from "./hallelujah";
import { LET_IT_BE_BODY } from "./let-it-be";
import { composePlacements } from "./lyric-placement";
import { preserveChartTiming } from "./ai-chart";
import { ticksPerPulse } from "./timeline";
const clock = (body: string) => chordTimeline(body).map(({ chord, beats, meter, barBeat }) => ({ chord, beats, meter, barBeat }));
const source = `{comment: Personal provenance}
{time: 3/4}
{section: Verse}
{pickup: 1}
{beats: 1}
[G]Before
{beats: 2,1,3}
[G]Alpha beta [D7]gamma\n[G]delta.
{time: 2/4}
{section: Chorus}
{beats: 2}
[C]Garden grows.
{time: 3/4}
{beats: 3}
[(G/B)]`;

describe("manual lyric review", () => {
  it("round trips words, sections, provenance and every original occurrence including pickups and short bars", () => {
    const review = readLyricReview(source), texts = review.occurrences.map(item => item.text);
    expect(review.occurrences.map(({ chord }) => chord)).toEqual(["G", "G", "D7", "G", "C", "(G/B)"]);
    expect(review.occurrences.map(({ section }) => section)).toEqual(["Verse", "Verse", "Verse", "Verse", "Chorus", "Chorus"]);
    expect(texts.join("").replace(/\s+/g, " ").trim()).toBe("Before Alpha beta gamma delta. Garden grows.");
    const body = writeLyricReview(review, texts);
    expect(clock(body)).toEqual(clock(review.reference));
    expect(body.match(/Personal provenance/g)).toHaveLength(1);
    expect(readLyricReview(body).occurrences.map(item => item.text)).toEqual(texts);
  });

  it("edits text, split/join lines and moves word boundaries without changing any musical event", () => {
    const review = readLyricReview(source), original = review.occurrences.map(item => item.text);
    const shifted = moveReviewBoundary(original, 1, 1);
    expect(shifted.join("")).toBe(original.join(""));
    expect(shifted[2]).toMatch(/^beta /);
    const previous = moveReviewBoundary(shifted, 2, -1);
    expect(previous.join("")).toBe(original.join(""));
    for (const texts of [shifted, previous, splitReviewLine(original, 1, 6), joinReviewLine(original, 2)]) {
      const body = writeLyricReview(review, texts);
      expect(clock(body)).toEqual(clock(review.reference));
      expect(body).toContain("{section: Chorus}");
    }
    expect(original).toEqual(review.occurrences.map(item => item.text));
  });

  it("can move complete lyric lines while retaining every character in order", () => {
    const texts = ["Alpha beta\nGamma delta\n", "Epsilon zeta\nEta theta", ""];
    const next = moveReviewBoundary(texts, 0, 1, "line");
    expect(next).toEqual(["Alpha beta\n", "Gamma delta\nEpsilon zeta\nEta theta", ""]);
    expect(next.join("")).toBe(texts.join(""));
    expect(moveReviewBoundary(next, 1, -1, "line")).toEqual(texts);
    expect(moveReviewBoundary(texts, 0, -1)).toEqual(texts);
    expect(moveReviewBoundary(texts, 2, 1)).toEqual(texts);
    expect(moveReviewBoundary(["Prefix ", "\nAlpha line\nBeta line\n\n", "Suffix"], 1, -1, "line"))
      .toEqual(["Prefix \nAlpha line\n", "Beta line\n\n", "Suffix"]);
    expect(moveReviewBoundary(["Alpha line\nBeta line\n\n", "Suffix"], 0, 1, "line"))
      .toEqual(["Alpha line\n", "Beta line\n\nSuffix"]);
  });

  it("joins a physical lyric row without letting old beat directives force it back, retaining the pickup clock", () => {
    const body = "{time: 3/4}\n{section: Verse}\n{beats: 2,1}\n[C]Alpha [G]beta\n{beats: 3}\n[C]gamma";
    const review = readLyricReview(body), texts = review.occurrences.map(item => item.text);
    const joined = writeLyricReview(review, joinReviewLine(texts, 1));
    expect(joined).toContain("[C]Alpha [G]beta [C]gamma");
    expect(clock(joined)).toEqual(clock(review.reference));
    const split = writeLyricReview(review, splitReviewLine(texts, 0, 3));
    expect(split.split("\n").filter(line => !line.trim().startsWith("{")).join("\n")).toContain("Alp\nha ");
    expect(clock(split)).toEqual(clock(review.reference));
  });

  it("keeps blank holds and normalizes printed bar syntax without treating pipes as lyrics", () => {
    const body = "{time: 4/4}\n{section: Verse}\n| [G] | [G] [D] |";
    const review = readLyricReview(body);
    expect(review.occurrences).toHaveLength(3);
    expect(review.occurrences.every(item => !item.text.trim())).toBe(true);
    expect(clock(writeLyricReview(review, review.occurrences.map(item => item.text)))).toEqual(clock(review.reference));
    expect(writeLyricReview(review, ["Alpha ", "", "beta"])).toContain("[G]Alpha [G][D]beta");
  });

  it("rejects injected music and incomplete text lists, and exposes chordless text as a plain result", () => {
    const review = readLyricReview(source), texts = review.occurrences.map(item => item.text);
    for (const text of ["[Am]new", "{time: 6/8}", "a|b", "<script>"])
      expect(() => writeLyricReview(review, [text, ...texts.slice(1)])).toThrow(/lyrics only/);
    expect(() => writeLyricReview(review, texts.slice(1))).toThrow();
    expect(readLyricReview("Plain supplied words")).toMatchObject({ occurrences: [], leading: "Plain supplied words" });
  });

  it.each([LET_IT_BE_BODY, HALLELUJAH_BODY])("retains a complete prepared arrangement's clock and counting unit through manual changes", chart => {
    const placements = chordTimeline(chart).map((_, id) => ({ id, text: `synthetic${id} word${id}${id % 3 === 0 ? "\n" : " "}` }));
    const placed = composePlacements({ title: "Synthetic", placements }, chart);
    const body = preserveChartTiming(String(placed.body), chart);
    const review = readLyricReview(body), texts = review.occurrences.map(item => item.text);
    for (const change of [moveReviewBoundary(texts, 10, -1), moveReviewBoundary(texts, 11, 1, "line"), joinReviewLine(texts, 12), splitReviewLine(texts, 13, 8)]) {
      const updated = writeLyricReview(review, change);
      expect(clock(updated)).toEqual(clock(review.reference));
      expect(ticksPerPulse(updated)).toBe(ticksPerPulse(body));
      const before = texts.join("").match(/(?:synthetic|word)\d+/g);
      expect(readLyricReview(updated).occurrences.map(item => item.text).join("").replace(/\s/g, ""))
        .toBe(change.join("").replace(/\s/g, ""));
      expect(change.join("").replace(/\s/g, "").match(/(?:synthetic|word)\d+/g)).toEqual(before);
    }
  });
});
