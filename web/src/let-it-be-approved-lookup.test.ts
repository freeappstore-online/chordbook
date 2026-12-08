import { createHash } from "node:crypto";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
vi.mock("./App", () => ({ fas: {} }));
import { parseArrangementSong } from "./ai";
import { buildTask } from "./agent";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { chartContext } from "./chart-context";
import { APPROVED_LET_IT_BE_SYNTHETIC as fixture } from "./fixtures/let-it-be-approved.synthetic";
import { LET_IT_BE_BODY } from "./let-it-be";
import { inlineWordCues, startsWithWordCue } from "./lyric-placement";
import { applyLookup } from "./lookup-state";
import { chordTimeline, countingPulse, fromChordPro, ticksPerPulse, toChordPro, transpose } from "./music";
import { displayedSong, songCopyText } from "./song-copy";
import { Sheet } from "./Sheet";

const slug = "the-beatles-let-it-be";
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const lexical = /[a-z]+(?:['’][a-z]+)?/gi;
const cueWords = [...new Set(inlineWordCues(LET_IT_BE_BODY).flatMap(({ cue }) =>
  (cue.match(lexical) ?? []).map(word => word.toLowerCase().replace(/’/g, "'"))))].sort();
const cueTokens = new Map(cueWords.map((word, i) => [word, `anchor${String(i).padStart(2, "0")}`]));
// Only the existing short chart cues are mapped here. Captured lyric words are
// absent from the fixture; unknown filler tokens have no original-word map.
const syntheticChart = (body: string) => body.split("\n").map(line => line.trim().startsWith("{") ? line :
  line.split(/(\[[^\]]+\]|\((?:beat|eighths?)\b[^)]*\))/gi).map((part, i) => i % 2 ? part :
    part.replace(lexical, word => cueTokens.get(word.toLowerCase().replace(/’/g, "'"))!)).join("")).join("\n");
const lyricText = (body: string) => body.split("\n").filter(line => !line.trim().startsWith("{")).join("\n");
const fragments = (body: string) => [...lyricText(body).matchAll(/\[([^\]]+)\]([^[]*)/g)]
  .map(match => ({ chord: match[1], text: match[2] }));
const tokens = (text: string) => text.match(/(?:anchor|filler)\d+/g) ?? [];
const clock = (body: string) => {
  let position = 0;
  return chordTimeline(body).map(({ chord, beats, meter, barBeat, first }) => {
    const at = barBeat ?? (first ? 0 : position);
    position = (at + beats) % Number(meter.split("/")[0]);
    return { chord, beats, meter, barBeat: at };
  });
};
const standard = catalogSong(catalogBySlug(slug)!);
const approved = () => {
  const lesson = beatLesson(standard, slug)!;
  const chart = chartContext({ ...lesson.song, body: syntheticChart(lesson.song.body) }, true, lesson.wordCues, lesson.cueOnly)!;
  const song = parseArrangementSong({ title: "Synthetic approved structure", placements: fixture.placements },
    chart.body, chart.lyricFormat, chart.wordCues, chart.cueOnly);
  return { chart, lesson, song };
};

describe("approved Let It Be lookup reference", () => {
  it("locks the approved chart and captured placement structure without storing modern lyrics", () => {
    expect(digest(LET_IT_BE_BODY)).toBe(fixture.chartSha256);
    expect(beatLesson(standard, slug)!.version).toBe(fixture.lessonVersion);
    expect(fixture.placements).toHaveLength(144);
    const shape = fixture.placements.map(({ id, text }) => ({ id, words: tokens(text).length,
      newlines: (text.match(/\n/g) ?? []).length, empty: text.length === 0 }));
    expect(digest(JSON.stringify(shape))).toBe(fixture.placementShapeSha256);
    expect(fixture.placements.map(({ id }) => id)).toEqual(Array.from({ length: 144 }, (_, id) => id));
    for (const { text } of fixture.placements)
      expect(text.replace(/(?:anchor|filler)\d+/g, "")).not.toMatch(/[a-z]/i);
  });

  it("preserves all 144 occurrences, 284 ticks, 92 onsets, pickup ownership and flowing phrases", () => {
    const before = JSON.stringify(fixture);
    const { chart, song } = approved();
    const events = clock(song.body), source = clock(chart.body), cues = inlineWordCues(chart.body);
    expect(events).toEqual(source);
    expect(events).toHaveLength(144);
    expect(events.reduce((sum, event) => sum + event.beats, 0)).toBe(284);
    expect(ticksPerPulse(song.body)).toBe(1);
    expect(cues).toHaveLength(92);
    const pieces = fragments(song.body);
    expect(cues.every(({ id, cue }) => startsWithWordCue(pieces[id].text, cue))).toBe(true);
    for (const [id, wordCount] of [[7, 2], [15, 3], [31, 3], [97, 3]]) {
      expect(pieces[id].chord).toBe("C");
      expect(tokens(pieces[id].text)).toHaveLength(wordCount);
    }
    const lines = lyricText(song.body).split("\n").map(line => line.replace(/\[[^\]]+\]/g, "")).filter(line => tokens(line).length);
    expect(lines).toHaveLength(30);
    expect(lines.every(line => tokens(line).length >= 2)).toBe(true);
    expect(tokens(lyricText(song.body).replace(/\[[^\]]+\]/g, "")))
      .toEqual(tokens(fixture.placements.map(({ text }) => text).join("")));
    expect(lines.join("\n")).not.toMatch(/—|…|beat\s*\d/i);
    expect(JSON.stringify(fixture)).toBe(before);
  });

  it("fills each playback dot on every beat of the complete approved arrangement", () => {
    const { song } = approved();
    let elapsed = 0, checks = 0;
    for (const [active, event] of chordTimeline(song.body).entries()) {
      for (let offset = 0; offset < event.beats; offset++) {
        const markup = renderToStaticMarkup(createElement(Sheet, { body: song.body, active, beat: elapsed + offset, hideComments: true }));
        const boxes = [...markup.matchAll(/<span class="chord-beats"[^>]*>(.*?)<\/span>/g)];
        expect(boxes).toHaveLength(144);
        expect((boxes[active][1].match(/<i/g) ?? [])).toHaveLength(event.beats);
        expect((boxes[active][1].match(/class="filled"/g) ?? [])).toHaveLength(offset + 1);
        checks++;
      }
      elapsed += event.beats;
    }
    expect(checks).toBe(284);
  }, 15000);

  it("keeps selected source, customized saved text and current playback settings independent through copy/import", () => {
    const personal = Object.freeze({ ...standard, key: "D", bpm: 88, capo: 3, body: "{time: 4/4}\n[D]Personal draft [A]words", kind: "original" as const });
    const preferences = Object.freeze({ shift: 2, rate: 90, source: "beats" as const, pulse: 2 });
    const before = JSON.stringify({ personal, preferences });
    const lesson = beatLesson(personal, slug)!;
    const chart = chartContext({ ...lesson.song, body: syntheticChart(lesson.song.body) }, true, lesson.wordCues, lesson.cueOnly)!;
    const clean = parseArrangementSong({ title: "Synthetic approved structure", placements: fixture.placements }, chart.body, chart.lyricFormat, chart.wordCues, chart.cueOnly);
    const saved = applyLookup(personal, { song: clean, chart, sources: ["https://example.com/synthetic"] });
    expect(saved).toMatchObject({ id: personal.id, title: personal.title, artist: personal.artist, key: "D", bpm: 88, capo: 3 });
    expect(clock(saved.body)).toEqual(clock(chart.body));
    expect(clock(fromChordPro(toChordPro(saved)).body)).toEqual(clock(chart.body));
    expect(countingPulse(saved.body, preferences.pulse)).toBe(1); // one-tick coda changes require whole counts
    const view = displayedSong(saved, preferences, false);
    expect(view).toMatchObject({ key: "E", bpm: 79, capo: 3 });
    expect(clock(view.body).map(event => event.chord)).toEqual(clock(chart.body).map(event => transpose(event.chord, 2)));
    const copied = songCopyText(saved, preferences, false, { url: `https://chordbook.freeappstore.online/song/${slug}`, source: "My saved lyrics", lessonVersion: lesson.version });
    const imported = fromChordPro(copied);
    expect(clock(imported.body)).toEqual(clock(view.body));
    expect(imported).toMatchObject({ key: "E", bpm: 79, capo: 3 });
    expect(copied).toContain(`lesson version: ${lesson.version}`);
    const personalSource = chartContext(personal)!;
    expect(personalSource.wordCues).toBeUndefined();
    expect(buildTask(personal, personalSource.body, personalSource.lyricFormat, personalSource.cueOnly).input.schema.properties)
      .toHaveProperty("placements", expect.objectContaining({ minItems: 2, maxItems: 2 }));
    expect(buildTask(personal, chart.body, chart.lyricFormat, chart.cueOnly).input.schema.properties)
      .toHaveProperty("placements", expect.objectContaining({ minItems: 144, maxItems: 144 }));
    expect(JSON.stringify({ personal, preferences })).toBe(before);
  });
});
