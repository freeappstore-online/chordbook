// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { checkedTiming } from "./ai-chart";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { HALLELUJAH_BODY } from "./hallelujah";
import type { PlaybackPrefs } from "./playback";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./reader-preferences";
import { chordTimeline, ticksPerPulse } from "./timeline";

const SLUG = "leonard-cohen-hallelujah";
const ticks = (body: string) => chordTimeline(body).reduce((sum, { beats }) => sum + beats, 0);
const lines = (body: string) => body.split("\n").filter(line => line.trim() && !line.startsWith("{"));
// The checked chart's chords over synthetic words, each lasting a whole bar.
const wrong = (chart = HALLELUJAH_BODY) => {
  let word = 0;
  return "{time: 12/8}\n" + chart.split("\n").flatMap(line => line.startsWith("{section:") ? [line]
    : line.startsWith("{") || !line.includes("[") ? []
    : [[...line.matchAll(/\[[^\]]+\]/g)].map(([chord]) => `${chord}word${word++} `).join("").trim()]).join("\n");
};
afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

describe("checked timing for a saved copy (#114)", () => {
  it("replaces only the durations", () => {
    const saved = wrong(), fixed = checkedTiming(saved, HALLELUJAH_BODY)!;
    expect(ticks(saved)).not.toBe(672);
    expect(ticks(fixed)).toBe(672);
    expect(ticksPerPulse(fixed)).toBe(3);
    expect(chordTimeline(fixed).slice(10, 13).map(({ chord, beats }) => [chord, beats])).toEqual([["C", 6], ["F", 3], ["G", 3]]);
    expect(lines(fixed)).toEqual(lines(saved));
    expect(checkedTiming(fixed, HALLELUJAH_BODY)).toBeUndefined();
  });

  it("is not offered when the chords, sections or meter differ", () => {
    expect(checkedTiming(wrong().replace("[Am]", "[A]"), HALLELUJAH_BODY)).toBeUndefined();
    expect(checkedTiming(wrong().replace("{section: Verse 2}", "{section: Bridge}"), HALLELUJAH_BODY)).toBeUndefined();
    expect(checkedTiming(wrong().replace("12/8", "4/4"), HALLELUJAH_BODY)).toBeUndefined();
    expect(checkedTiming(wrong() + "\n[C]more", HALLELUJAH_BODY)).toBeUndefined();
  });

  it("repairs a transposed copy from the reader, resets the tempo, and fixes the next import's chart", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const base = { ...catalogSong(catalogBySlug(SLUG)!), key: "D", kind: "original" as const };
    let song = { ...base, body: wrong(beatLesson(base, SLUG)!.song.body) };
    let playback: PlaybackPrefs = { shift: -5, rate: 200, source: "saved", pulse: 6 };
    const before = lines(song.body), edit = vi.fn();
    const host = document.createElement("div"), slot = document.createElement("div");
    document.body.append(host, slot);
    const root = createRoot(host);
    const render = () => root.render(<Reader song={song} beatChart={beatLesson(song, SLUG)} playback={playback}
      setPlayback={value => { playback = value; render(); }} retime={body => { song = { ...song, body }; render(); return true; }}
      prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
      edit={edit} actionsSlot={slot} notify={() => {}} next={() => {}} />);
    const open = () => act(async () => {
      host.querySelector<HTMLButtonElement>(".playback-summary")!.click();
      await import("./PlaybackControls");
    });
    const button = () => [...host.querySelectorAll("button")].find(b => b.textContent === "Use checked timing");
    try {
      await act(render);
      await open();
      await act(() => button()!.click());
      expect(ticks(song.body)).toBe(672);
      expect(lines(song.body)).toEqual(before);
      expect(playback).toMatchObject({ shift: -5, rate: 100, source: "saved" });
      await act(() => slot.querySelector<HTMLButtonElement>('[aria-label="Import with AI"]')!.click());
      expect(ticks(edit.mock.calls[0][1].body)).toBe(672);
      await open();
      expect(host.querySelector("dialog")).not.toBeNull();
      expect(button()).toBeUndefined();
    } finally { await act(() => root.unmount()); }
  });
});
