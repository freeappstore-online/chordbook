// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { chordTimeline, countingPulse, countUnit, safePulseGroups, ticksPerPulse } from "./timeline";
import { fromChordPro, toChordPro } from "./chordpro";
import { newSong } from "./song";
import { HALLELUJAH_BODY } from "./hallelujah";
import { LIBRARY } from "./library";
import { Sheet } from "./Sheet";
import PlaybackControls from "./PlaybackControls";
import { displayedSong, songCopyText } from "./song-copy";
import { validPlayback, type PlaybackPrefs } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

describe("safe count grouping", () => {
  it("allows only exact groups that retain every chord and bar/pickup boundary", () => {
    expect(safePulseGroups(HALLELUJAH_BODY)).toEqual([1, 3]);
    expect(safePulseGroups("{time: 6/8}\n[C]held")).toEqual([1, 2, 3, 6]);
    expect(safePulseGroups("{time: 3/4}\n{beats: 2,1}\n[G]two [D]one")).toEqual([1]);
    expect(safePulseGroups("{time: 6/8}\n{pickup: 1}\n{beats: 3}\n[C]pickup")).toEqual([1]);
    expect(safePulseGroups("{time: 6/8}\n{pickup: 3}\n{beats: 3,6}\n[C]pickup [G]bar")).toEqual([1, 3]);
    expect(safePulseGroups("{time: 4/4}\n[C]bar\n{time: 6/8}\n[G]bar")).toEqual([1, 2]);
    expect(safePulseGroups("no chords")).toEqual([1]);
    const amazing = LIBRARY.find((song) => song.id === "amazing-grace")!;
    expect(safePulseGroups(amazing.body)).toEqual([1]);
    for (const group of safePulseGroups(HALLELUJAH_BODY)) {
      const host = document.createElement("div");
      host.innerHTML = renderToStaticMarkup(<Sheet body={HALLELUJAH_BODY} pulse={group} />);
      const boxes = [...host.querySelectorAll(".chord-name")];
      expect(boxes).toHaveLength(95);
      expect(boxes.map((box) => box.querySelectorAll("i").length)).toEqual(chordTimeline(HALLELUJAH_BODY).map(({ beats }) => beats / group));
      expect(boxes.every((box) => box.querySelectorAll("i").length >= 1)).toBe(true);
    }
  });

  it("validates portable groups and falls back safely after an arrangement edit", () => {
    const body = "{time: 4/4}\n{pulse: 2}\n| [C] [G] | [C] |";
    expect(ticksPerPulse(body)).toBe(2);
    expect(countUnit(body)).toBe("half-note");
    expect(countingPulse(HALLELUJAH_BODY, 6)).toBe(3);
    expect(countingPulse(body.replace("| [C] [G] |", "| [C] [G] [Am] |"), 2)).toBe(1);
    expect(validPlayback({ song: { shift: 2, rate: 85, pulse: 3 } })).toBe(true);
    for (const pulse of [0, -1, 1.5, 13, "3"])
      expect(validPlayback({ song: { shift: 2, rate: 85, pulse } })).toBe(false);
  });

  it("exports the effective group without moving chords or changing tick tempo, key or capo", () => {
    const song = Object.freeze({ ...newSong(), body: HALLELUJAH_BODY.replace("{pulse: 3}\n", ""), bpm: 168, key: "C", capo: 2 });
    const playback = { shift: 2, rate: 90, pulse: 3 };
    const shown = displayedSong(song, playback, false);
    const imported = fromChordPro(toChordPro(shown));
    expect(ticksPerPulse(imported.body)).toBe(3);
    expect(imported).toMatchObject({ bpm: 151, key: "D", capo: 2 });
    expect(chordTimeline(imported.body).map(({ beats, meter, barBeat }) => ({ beats, meter, barBeat })))
      .toEqual(chordTimeline(song.body).map(({ beats, meter, barBeat }) => ({ beats, meter, barBeat })));
    expect(song.body).not.toContain("{pulse:");
    expect(songCopyText(song, playback, false, { url: "https://example.com/song" }))
      .toContain("Displayed tempo: 50 dotted-quarter BPM; ChordPro tempo: 151 eighth-note ticks/min");
    const detailed = displayedSong({ ...song, body: HALLELUJAH_BODY }, { ...playback, pulse: 1 }, false);
    expect(ticksPerPulse(detailed.body)).toBe(1);
    expect(detailed.body).toContain("{pulse: 1}");
    expect(detailed.body).not.toMatch(/^\{pulse: 3\}$/m);
  });
});

it("offers only safe fewer-dot settings and resets counting without changing source/rate/transpose", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  let song = Object.freeze({ ...newSong(), body: HALLELUJAH_BODY.replace("{pulse: 3}\n", ""), bpm: 168, capo: 3 });
  let playback: PlaybackPrefs = { shift: 2, rate: 90, source: "saved" };
  const render = () => root.render(<PlaybackControls song={song} playback={playback} meter="12/8" flats={false}
    change={(next) => { playback = next; render(); }} close={() => {}} />);
  try {
    await act(render);
    const less = host.querySelector<HTMLButtonElement>('[aria-label="Fewer count dots"]')!;
    expect(less.disabled).toBe(false);
    await act(() => less.click());
    expect(playback).toEqual({ shift: 2, rate: 90, source: "saved", pulse: 3 });
    expect(host.querySelector('[aria-label="Tempo"] output strong')?.textContent).toBe("50 BPM");
    expect(less.disabled).toBe(true);
    expect(song.bpm).toBe(168);
    expect(song.capo).toBe(3);
    song = { ...song, body: "{time: 3/4}\n{beats: 2,1}\n[C]two [G]one" };
    await act(render);
    expect(host.querySelector('[aria-label="Count grouping"] output strong')?.textContent).toBe("quarter note");
    expect(host.querySelector<HTMLButtonElement>('[aria-label="Fewer count dots"]')!.disabled).toBe(true);
    const reset = [...host.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent === "Reset to song defaults")!;
    await act(() => reset.click());
    expect(playback).toEqual({ shift: 0, rate: 100, source: "saved" });
  } finally { await act(() => root.unmount()); }
});
