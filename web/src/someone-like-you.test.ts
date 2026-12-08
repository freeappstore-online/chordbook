import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
vi.mock("./App", () => ({ fas: {} }));
import { buildTask } from "./agent";
import { parseArrangementSong } from "./ai";
import { preserveChartTiming } from "./ai-chart";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { LYRIC_FORMAT, placementSchema } from "./lyric-placement";
import { bars, chordTimeline, fromChordPro, parseLine, toChordPro, transpose } from "./music";
import { PREPARED_CHARTS } from "./prepared-charts";
import { Sheet } from "./Sheet";

const slug = "adele-someone-like-you";
const song = catalogSong(catalogBySlug(slug)!);
const parts = song.body.split(/\{section: ([^}]+)\}\n/).slice(1)
  .reduce<{ name: string; body: string }[]>((out, value, i, all) => {
    if (i % 2 === 0) out.push({ name: value, body: "{time: 4/4}\n" + all[i + 1] });
    return out;
  }, []);
const clock = (body: string) => chordTimeline(body).map(({ chord, beats, meter }) => ({ chord, beats, meter }));
const barClock = (body: string) => {
  let position = 0;
  return chordTimeline(body).map(({ chord, beats, meter, barBeat, first }) => {
    const at = barBeat ?? (first ? 0 : position);
    position = (at + beats) % Number(meter.split("/")[0]);
    return { chord, beats, meter, barBeat: at };
  });
};

describe("Someone Like You checked beginner practice form", () => {
  it("uses the whole lesson form and the unequal verse, pre-chorus and refrain lengths", () => {
    expect(song).toMatchObject({ key: "G", capo: 2, bpm: 67, kind: "chart" });
    expect(transpose(song.key, song.capo)).toBe("A");
    expect(parts.map(({ name }) => name)).toEqual([
      "Intro", "Verse 1", "Pre-chorus", "Chorus", "Verse 2", "Pre-chorus", "Chorus", "Bridge", "Chorus", "Chorus",
    ]);
    expect(parts.map(({ body }) => chordTimeline(body).reduce((sum, event) => sum + event.beats, 0)))
      .toEqual([16, 48, 18, 42, 32, 20, 32, 20, 32, 44]);
    expect(chordTimeline(song.body)).toHaveLength(118);
    expect(chordTimeline(song.body).reduce((sum, event) => sum + event.beats, 0)).toBe(304);
    const timeline = chordTimeline(song.body);
    expect(timeline.every(({ beats }) => beats > 0)).toBe(true);
    const shortBars = timeline.flatMap((event, at) => event.meter === "2/4" ? [at] : []);
    expect(shortBars).toHaveLength(2);
    for (const at of shortBars) expect(timeline[at + 1]).toMatchObject({ meter: "4/4", first: true });
  });

  it("keeps the descending verse bass and the faster pre-chorus/chorus changes", () => {
    for (const at of [0, 1, 4]) {
      const events = chordTimeline(parts[at].body);
      expect(events.map(({ chord }) => chord)).toEqual(Array(at === 0 ? 1 : at === 1 ? 3 : 2).fill(["G", "D/F#", "Em", "C"]).flat());
      expect(events.every(({ beats }) => beats === 4)).toBe(true);
    }
    expect(clock(parts[2].body)).toEqual([
      { chord: "D", beats: 2, meter: "4/4" }, { chord: "Em", beats: 2, meter: "4/4" },
      { chord: "C", beats: 4, meter: "4/4" },
      { chord: "D", beats: 2, meter: "4/4" }, { chord: "Em", beats: 2, meter: "4/4" },
      { chord: "C", beats: 4, meter: "4/4" }, { chord: "C", beats: 2, meter: "2/4" },
    ]);
    expect(chordTimeline(parts[5].body).at(-1)).toMatchObject({ chord: "C", beats: 4, meter: "4/4" });
    for (const at of [3, 6, 8, 9]) {
      const events = chordTimeline(parts[at].body);
      expect(events.slice(0, 16).every(({ beats }) => beats === 2)).toBe(true);
    }
    expect(chordTimeline(parts[3].body).at(-1)).toMatchObject({ chord: "C", beats: 2, meter: "2/4" });
    expect(chordTimeline(parts[9].body).at(-1)).toMatchObject({ chord: "C", beats: 4, meter: "4/4" });
  });

  it("retains the bridge's actual changes and each bar's repeated held C box", () => {
    expect(chordTimeline(parts[7].body).map(({ chord, beats }) => [chord, beats]))
      .toEqual([["D", 4], ["Em", 4], ["C", 4], ["Am", 2], ["G/B", 2], ["C", 4]]);
    for (const line of song.body.split("\n"))
      for (const bar of bars(line))
        expect(bar.chords.some((chord, i) => i > 0 && chord === bar.chords[i - 1])).toBe(false);
  });

  it("renders the actual sheet with the right dots and exact active occurrence on all 304 beats", () => {
    const timeline = chordTimeline(song.body);
    let elapsed = 0, checks = 0;
    for (const [active, event] of timeline.entries()) {
      for (let offset = 0; offset < event.beats; offset++) {
        const markup = renderToStaticMarkup(createElement(Sheet, {
          body: song.body, active, beat: elapsed + offset, hideComments: true,
        }));
        const boxes = [...markup.matchAll(/<span class="chord-beats"[^>]*>(.*?)<\/span>/g)];
        expect(boxes).toHaveLength(118);
        expect((boxes[active][1].match(/<i/g) ?? []).length).toBe(event.beats);
        expect((boxes[active][1].match(/class="filled"/g) ?? []).length).toBe(offset + 1);
        expect(markup.match(/class="chord-name [^"]*\bactive\b/g)).toHaveLength(1);
        checks++;
      }
      elapsed += event.beats;
    }
    expect(checks).toBe(304);
  });

  it("fits every occurrence into one bounded agent request without truncating the form", () => {
    const task = buildTask(song, song.body, LYRIC_FORMAT, true);
    expect(new TextEncoder().encode(task.input.instruction).length).toBeLessThanOrEqual(4096);
    expect(task.input.schema).toEqual(placementSchema(song.body));
    expect(task.input.schema).toHaveProperty("properties.placements", expect.objectContaining({ minItems: 118, maxItems: 118 }));
    expect(task.input.instruction).toContain("[117:C]");
    expect(task.input.instruction.match(/\{time: 2\/4\}/g)).toHaveLength(2);
  });

  it("composes synthetic full-form lyrics through the real parser and preserves both short bars on copy/import", () => {
    const texts: string[] = [];
    for (const [section, part] of parts.entries()) {
      const cue = part.body.split("\n").find(line => line.endsWith("…"))?.replace(/…$/, "") ?? "";
      for (let at = 0; at < chordTimeline(part.body).length; at++)
        texts.push(part.name === "Intro" ? at === 3 ? "I " : "" : `${at === 0 ? (section === 1 ? cue.replace(/^I /, "") : cue) + " " : ""}synthetic${texts.length} `);
    }
    const cleaned = parseArrangementSong({ title: song.title, artist: song.artist,
      placements: texts.map((text, id) => ({ id, text })) }, song.body, LYRIC_FORMAT, false, true);
    expect(clock(cleaned.body)).toEqual(clock(song.body));
    expect(barClock(cleaned.body)).toEqual(barClock(song.body));
    expect(cleaned.body).toContain("[C]I \n{section: Verse 1}");
    expect(clock(preserveChartTiming(cleaned.body, song.body))).toEqual(clock(song.body));
    const lyrics = cleaned.body.split("\n").filter(line => !line.trim().startsWith("{"))
      .map(line => parseLine(line).map(piece => piece.text).join("")).join(" ");
    expect(lyrics.replace(/\s+/g, " ").trim()).toBe(texts.join("").replace(/\s+/g, " ").trim());
    const imported = fromChordPro(toChordPro({ ...song, body: cleaned.body }));
    expect(clock(imported.body)).toEqual(clock(song.body));
    expect(barClock(imported.body)).toEqual(barClock(song.body));
  });

  it("offers version 1 independently of old and customized personal arrangements and settings", () => {
    const oldBody = "{time: 4/4}\n{section: Verse 1}\nI heard that…\n| [G] | [D] | [Em] | [C] |";
    for (const body of [oldBody, "{time: 3/4}\n[D]Personal words"]) {
      const saved = Object.freeze({ ...song, id: "my-adele-copy", body, key: "D", bpm: 72, capo: 3, shift: 2 });
      const before = JSON.stringify(saved);
      const lesson = beatLesson(saved, saved.id)!;
      expect(lesson.version).toBe("adele-someone-like-you-bar-changes-1");
      expect(lesson.song).toMatchObject({ id: saved.id, key: "D", bpm: 72, capo: 3, shift: 2 });
      expect(chordTimeline(lesson.song.body)).toHaveLength(118);
      expect(lesson.song.body).toContain("[A/C#]");
      expect(lesson.cueOnly).toBe(true);
      expect(lesson.wordCues).toBeUndefined();
      expect(lesson.onsetAnchors).toBeUndefined();
      expect(JSON.stringify(saved)).toBe(before);
    }
    expect(PREPARED_CHARTS[slug]).toEqual({ version: 1, cueOnly: true });
  });

  it("attributes the reviewed practice arrangement and its limits without claiming exact lyric onsets", () => {
    expect(song.note).toContain("doremistudios.com.au");
    expect(song.note).toContain("musicgurus.com");
    expect(song.note).toContain("MN0100903");
    expect(song.note).toContain("not exact chord/word or beat onsets");
    expect(song.note).toContain("not a transcription of recording rubato or its piano outro");
    expect(song.note).toContain("No full lyrics");
  });
});
