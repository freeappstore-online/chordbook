import { describe, expect, it, vi } from "vitest";
vi.mock("./fas", () => ({ fas: {} }));
import { buildRequest, parseArrangementSong, parseCleanup } from "./ai";
import { chartContext, validChartContext } from "./chart-context";
import { anchorPhraseCues, anchorReviewedOnsets, anchorWordCues, annotateOccurrences, LYRIC_FORMAT, PLACEMENT_RULES } from "./lyric-placement";
import { chordTimeline, parseLine, ticksPerPulse } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { newSong } from "./song";
import { aiReply, positional, savedImport } from "./fixtures/positions";

const result = (texts: string[]) => ({ title: "Synthetic", placements: texts.map((text, id) => ({ id, text })) });
const words = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).map(line => parseLine(line).map(piece => piece.text).join("")).join("\n");
const timing = (body: string) => chordTimeline(body).map(({ chord, beats, meter }) => ({ chord, beats, meter }));

describe("occurrence lyric placement", () => {
  it("recognizes correct phrase anchors after leading whitespace without choosing another repeated word", () => {
    const chart = "{section: Verse}\nYou…\n[C] [G]\nShe…\n[F] [C]\nShe…\n[G] [C]";
    const texts = ["\nYou know you ", "glow. ", "\nShe sees she ", "shines. ", "\nShe hears she ", "sings."];
    const cleaned = parseArrangementSong(result(texts), chart, LYRIC_FORMAT, false, true);
    const flowing = cleaned.body.split("\n").filter(line => !line.trim().startsWith("{")).join("\n");
    const pieces = [...flowing.matchAll(/\[[^\]]+\]([^[]*)/g)].map(match => ({ text: match[1] }));
    expect(pieces[0].text.trim()).toBe("You know you");
    expect(pieces[2].text.trim()).toBe("She sees she");
    expect(pieces[4].text.trim()).toBe("She hears she");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe(texts.join("").replace(/\s+/g, " ").trim());
  });
  it("keeps the AI placement and flags a repeated phrase cue it cannot tell apart", () => {
    const chart = "{section: Chorus}\nSunlight… | [F] | [Am] |\nSunlight… | [F] [C] [G] | [C] |";
    // The second phrase's first slot begins inside word two, so either later
    // word could be meant: no choice is made and no word is added or lost.
    const texts = ["Sun", "light, Sun", "light, Sun", "li", "ght\n", ""];
    const song = parseArrangementSong(result(texts), chart, LYRIC_FORMAT, false, true);
    expect(song.check).toEqual([2]);
    expect(words(song.body).replace(/\s/g, "")).toBe(texts.join("").replace(/\s/g, ""));
    expect(timing(song.body)).toEqual(timing(chart));
  });

  it("imports lyrics whose page omits a cue word, flagging only that phrase (#110)", () => {
    const chart = "{section: Bridge}\nMorning…\n| [Em] | [D] |\nAnd…\n| [C] | [G] |\nEvening…\n| [Em] | [D] |";
    const texts = ["Morning glow ", "shines\n", "Walking down ", "the lane\n", "Evening falls ", "slowly"];
    const song = parseArrangementSong(result(texts), chart, LYRIC_FORMAT, false, true);
    expect(song.check).toEqual([2]);
    expect([...song.body.matchAll(/\[C\]([^[]*)/g)][0][1].trim()).toBe("Walking down");
    expect(timing(song.body)).toEqual(timing(chart));
    expect(parseArrangementSong(result(texts), chart.replace("And…", "Walkin'…"), LYRIC_FORMAT, false, true).check).toEqual([2]);
    expect(parseArrangementSong(result(texts.map(t => t.replace("Walking", "Walkin'"))), chart.replace("And…", "Walking…"), LYRIC_FORMAT, false, true)).not.toHaveProperty("check");
  });

  it("refuses lyrics in which none of the chart's phrases appear", () => {
    const chart = "{section: Verse}\nMorning…\n| [C] | [G] |\nEvening…\n| [C] | [G] |";
    expect(() => parseArrangementSong(result(["Other words ", "entirely\n", "from another ", "song"]), chart, LYRIC_FORMAT, false, true)).toThrow(/None of this chart's phrases/);
  });

  it("carries a supplied line-prefix pickup under the immediate uncued chord before a reviewed onset", () => {
    const chart = "{time: 4/4}\n{section: Verse}\n[C]Alpha [C] [G] [C]Gamma";
    const texts = ["Alpha glow. ", "\nBefore ", "", "Gamma rises."];
    const cleaned = parseArrangementSong(result(texts), chart, LYRIC_FORMAT, false, false, [0, 3]);
    const flowing = cleaned.body.split("\n").filter(line => !line.trim().startsWith("{")).join("\n");
    const pieces = [...flowing.matchAll(/\[([^\]]+)\]([^[]*)/g)].map(match => ({ chord: match[1], text: match[2] }));
    expect(pieces[2]).toEqual({ chord: "G", text: "Before " });
    expect(pieces[3].text).toBe("Gamma rises.");
    expect(pieces[1].text.trim()).toBe("");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe(texts.join("").replace(/\s+/g, " ").trim());
    expect(timing(cleaned.body)).toEqual(timing(chart));
  });

  it("does not invent pickup boundaries without a newline or cross a consecutive reviewed onset", () => {
    const chart = "{section: Verse}\n[C]Alpha [C] [G] [C]Gamma";
    const unbroken = ["Alpha glow. ", "Before ", "", "Gamma rises."];
    const unchanged = anchorReviewedOnsets(unbroken, chart, [0, 3]).texts;
    expect(unchanged[2]).toBe("");
    expect(unchanged.join("")).toBe(unbroken.join(""));
    const noPrefix = ["Alpha glow. ", "\n", "", "Gamma rises."];
    expect(anchorReviewedOnsets(noPrefix, chart, [0, 3]).texts[2]).toBe("");
    const consecutive = "{section: Verse}\n[C]Alpha [G]Before [C]Gamma";
    const exact = ["Alpha glow.\n", "Before ", "Gamma rises."];
    expect(anchorReviewedOnsets(exact, consecutive, [0, 1, 2])).toEqual({ texts: exact, check: [] });
    expect(anchorReviewedOnsets(["Alpha ", "\nBefore Gamma then Gamma", "", ""], chart, [0, 3]).check).toEqual([3]);
  });

  it("never copies the page's chord lines, section labels or chord marks as lyrics", () => {
    const chart = "{time: 4/4}\n{section: Verse}\n[C]Alpha [G]\n{section: Chorus}\n[C]Gamma [G]";
    const page = "[Verse 1]\nG    D\nAlpha glow\n[Chorus]\nG   D\nGamma [D]rises";
    const reply = { title: "Synthetic", placements: [{ id: 0, from: 4, to: 5 }, { id: 1, from: 5, to: 9 }, { id: 2, from: 8, to: 10 }, { id: 3, from: 10, to: 11 }] };
    const song = parseCleanup({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(reply) }] }, page, chart);
    expect(timing(song.body)).toEqual(timing(chart));
    expect(words(song.body).replace(/\s+/g, " ").trim()).toBe("Alpha glow Gamma rises");
  });

  it("sends stable ids for repeated and optional harmonies and asks for positions, not lyric text", () => {
    const chart = "{time: 3/4}\n{section: Verse}\n{beats: 2,1,3}\n[G]Green [(D7)]garden [G]";
    expect(annotateOccurrences("{comment: [C] is an example}\n[C][C]")).toContain("[0:C][1:C]");
    const paste = buildRequest("Green garden", chart);
    expect(paste.system).toBe(PLACEMENT_RULES);
    expect(paste.system).toContain('{"id":0,"from":A,"to":B}');
    expect(paste.system).not.toMatch(/"text"/);
    expect(paste.messages[0].content).toContain("[0:G]Green [1:(D7)]garden [2:G]");
    expect(paste.messages[0].content).toContain("<source>\n«0»Green «1»garden\n</source>");
  });

  it("attaches cue-only phrase locators to the first id of their own row without touching full lyrics", () => {
    const chart = "{time: 4/4}\n{section: Verse}\nAlpha beta…\n| [C] | [G] |\nGamma… | [F] — [C] — |";
    const paste = buildRequest("Alpha beta gamma", chart, true);
    expect(paste.messages[0].content).toContain("[0:C] <phrase-cue>Alpha beta…</phrase-cue>");
    expect(paste.messages[0].content).toContain("[2:F] <phrase-cue>Gamma…</phrase-cue>");
    expect(paste.system).toContain("never add the missing cue word");
    expect(annotateOccurrences(chart)).toContain("Alpha beta…\n| [0:C]");
    expect(annotateOccurrences(chart)).not.toContain("<phrase-cue>");
    const context = chartContext({ ...newSong(), kind: "chart", body: chart })!;
    expect(context.cueOnly).toBe(true);
    expect(chartContext({ ...newSong(), kind: "original", body: chart })?.cueOnly).toBeUndefined();
  });

  it("repairs declared phrase starts and restores two flowing phrases over four immutable slots", () => {
    const chart = "{time: 4/4}\n{section: Verse}\nAlpha…\n| [C] | [G] |\nGamma…\n| [F] | [C] |";
    // The AI packed phrase two into slot 1 and omitted the boundary space.
    const original = ["Alpha beta", "Gamma delta", "", ""];
    const cleaned = parseArrangementSong(result(original), chart, LYRIC_FORMAT, false, true);
    const rows = cleaned.body.split("\n").filter(line => line.includes("["));
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain("[C]Alpha beta[G]");
    expect(rows[1]).toContain("[F]Gamma delta[C]");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("Alpha beta Gamma delta");
    expect(timing(cleaned.body)).toEqual(timing(chart));
  });

  it("keeps an unsourced section empty without dropping its source occurrences", () => {
    const chart = "{section: Verse 1}\nAlpha…\n| [C] | [G] |\n{section: Verse 2}\nGamma…\n| [F] | [C] |";
    const cleaned = parseArrangementSong(result(["Alpha beta", "", "", ""]), chart, LYRIC_FORMAT, false, true);
    expect(chordTimeline(cleaned.body)).toHaveLength(4);
    expect(cleaned.body).toContain("{section: Verse 2}");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("Alpha beta");
  });

  it("starts a repeated chant at its first syllable before locking a later matching slot", () => {
    const chart = "{section: Verse}\nAlpha…\n| [C] |\nNa…\n| [F] | [G] |";
    const original = ["Alpha Na ", "Na ", "Na"];
    const anchored = anchorPhraseCues(original, chart).texts;
    expect(anchored[0].trim()).toBe("Alpha");
    expect(anchored[1]).toBe("Na Na ");
    expect(anchored.join("")).toBe(original.join(""));
  });

  it("keeps sourced section-start variants and flags ambiguous or missing phrase locators", () => {
    const variant = "{section: Verse}\nAlpha beta gamma…\n| [C] | [G] |";
    const cleaned = parseArrangementSong(result(["beta gamma delta", ""]), variant, LYRIC_FORMAT, false, true);
    expect(words(cleaned.body).trim()).toBe("beta gamma delta");
    expect(cleaned.body).not.toContain("Alpha");
    const ambiguous = "{section: Verse}\nAlpha…\n| [C] |\nBeta…\n| [G] |\nGamma…\n| [F] |";
    for (const lyrics of ["Alpha Beta spare Beta Gamma", "Alpha missing Gamma"]) {
      const placed = anchorPhraseCues([lyrics, "", ""], ambiguous);
      expect(placed.check).toEqual([1]);
      expect(placed.texts[2]).toBe("Gamma");
      expect(placed.texts.join("")).toBe(lyrics);
    }
  });

  it("composes every source occurrence, section, pickup, optional symbol and pulse without AI music", () => {
    const chart = "{time: 12/8}\n{pulse: 3}\n{pickup: 3}\n{section: Intro}\n{beats: 3}\n[C]\n{section: Verse}\n{beats: 6,3,3,12}\n[C]Green [F]garden [(G)]grows [C]";
    const data = result(["in a ", "Green ", "garden ", "grows", "\n"]);
    const cleaned = parseArrangementSong(data, chart, LYRIC_FORMAT, true);
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("in a Green garden grows");
    expect(cleaned.body).toContain("[C]in a \n{section: Verse}");
    expect(timing(cleaned.body)).toEqual(timing(chart));
    expect(chordTimeline(cleaned.body)[0]).toMatchObject({ barBeat: 9 });
    expect(ticksPerPulse(cleaned.body)).toBe(3);
    const base = { ...newSong(), key: "D", bpm: 72, capo: 2, body: "[D]Personal words" };
    const saved = savedImport(base, cleaned.body, { key: "C", bpm: 168 });
    const imported = fromChordPro(toChordPro(saved));
    expect(timing(imported.body)).toEqual(timing(chart));
    expect(imported).toMatchObject({ key: "C", bpm: 168, capo: 2 });
    expect(base.body).toBe("[D]Personal words");
  });

  it("rejects missing, duplicate, reordered ids and music in lyric slots rather than filling or guessing", () => {
    const chart = "{time: 4/4}\n[C] [G]";
    for (const data of [
      result(["one"]), result(["one", "two", "three"]),
      { title: "Synthetic", placements: [{ id: 0, text: "one" }, { id: 0, text: "two" }] },
      { title: "Synthetic", placements: [{ id: 1, text: "one" }, { id: 0, text: "two" }] },
      result(["[D]one", "two"]), result(["one", "{section: Other}"]), result(["one\u0000", "two"]),
      { ...result(["one", "two"]), body: "unexpected music" },
      { title: "Synthetic", body: "[C]one [G]two" },
    ]) expect(() => parseArrangementSong(data, chart, LYRIC_FORMAT)).toThrow(/timing/);
  });

  it("rejects a lyric fetch with no sung text while allowing individual empty held boxes", () => {
    const chart = "{time: 4/4}\n[C] [G]";
    expect(() => parseArrangementSong(result([" ", "\n"]), chart, LYRIC_FORMAT)).toThrow(/no sung lyrics/);
    expect(parseArrangementSong(result(["synthetic", ""]), chart, LYRIC_FORMAT).body).toContain("[C]synthetic[G]");
  });

  it("bounds repeated common-word ambiguity without a quadratic predecessor scan", () => {
    expect(() => anchorWordCues(["be ".repeat(16000), ""], "[C]be [G]be")).toThrow(/uniquely/);
  });

  it("anchors unique cue words without changing lyric order, including a pickup in the following section", () => {
    const chart = "{section: Intro}\n[C] [G] (beat 4) When I\n{section: Verse}\n[C]find [G]green [F]garden [C]";
    const data = result(["", "", "When I find ", "a green ", "garden", ""]);
    const cleaned = parseArrangementSong(data, chart, LYRIC_FORMAT, true);
    expect(cleaned.body).toContain("[G]When I \n{section: Verse}");
    expect(cleaned.body).toContain("[C]find a [G]green [F]garden[C]");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("When I find a green garden");
    expect(timing(cleaned.body)).toEqual(timing(chart));
  });

  it("keeps the next phrase's pickup under the uncued preceding chord after a held word", () => {
    const chart = "{section: Verse}\n[F]end [C] [C]hour [G]glows [C]";
    const cleaned = parseArrangementSong(result(["end And in my ", "", "hour ", "glows", ""]), chart, LYRIC_FORMAT, true);
    expect(cleaned.body).toContain("[F]end[C] And in my [C]hour [G]glows[C]");
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("end And in my hour glows");
    expect(timing(cleaned.body)).toEqual(timing(chart));
  });

  it("matches a cue at a hyphenated word start and preserves the source spelling", () => {
    const chart = "{section: Verse}\n[C]broken [G]people [F]agree [C]";
    const texts = ["the broken-", "hearted people ", "agree", ""];
    // No preceding occurrence exists for the leading word in this arrangement.
    expect(() => parseArrangementSong(result(texts), chart, LYRIC_FORMAT, true)).toThrow(/first word cue/);
    const withPickup = "{section: Intro}\n[C]\n" + chart;
    const cleaned = parseArrangementSong(result(["", ...texts]), withPickup, LYRIC_FORMAT, true);
    expect(words(cleaned.body).replace(/\s+/g, " ").trim()).toBe("the broken-hearted people agree");
    expect(cleaned.body).toContain("[C]broken-hearted [G]people [F]agree[C]");
  });

  it("rejects ambiguous or absent cue matches and never infers cue mode from full lyric text", () => {
    const chart = "{section: Verse}\n[C]green [G]garden";
    expect(() => anchorWordCues(["green green ", "garden"], chart)).toThrow(/uniquely/);
    expect(() => anchorWordCues(["blue ", "garden"], chart)).toThrow(/uniquely/);
    expect(parseArrangementSong(result(["blue ", "garden"]), chart, LYRIC_FORMAT).body).toContain("[C]blue [G]garden");
    const context = chartContext({ ...newSong(), body: chart })!;
    expect(context.lyricFormat).toBe(LYRIC_FORMAT);
    expect(context.wordCues).toBeUndefined();
    expect(validChartContext({ ...context, lyricFormat: "future-unknown" })).toBe(false);
    // Pending requests written before the protocol flag keep their body parser.
    expect(parseArrangementSong({ title: "Synthetic", body: "{section: Verse}\n[C]blue [G]garden" }, chart).body).toContain("[C]blue [G]garden");
    const { source, placements } = positional(result(["blue ", "garden"]).placements);
    expect(parseCleanup(aiReply({ title: "Synthetic", placements }), source, chart).body).toContain("[C]blue [G]garden");
  });
});
