// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { Sheet } from "./Sheet";
import { LIBRARY, correctedAmazingGrace } from "./library";
import { bars, parseLine, initialMeter, chordTimeline } from "./timeline";
import { toChordPro, fromChordPro } from "./chordpro";
import { HALLELUJAH_BODY } from "./hallelujah";

const amazing = LIBRARY.find((song) => song.id === "amazing-grace")!;
const counts = (body: string, beat: number, active = -1) => {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={body} beat={beat} active={active} />);
  return [...host.querySelectorAll(".chord-name")].map((chord) => ({
    dots: chord.querySelectorAll(".chord-beats i").length,
    filled: chord.querySelectorAll(".chord-beats i.filled").length,
  }));
};
afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("groups Hallelujah's eighths into main-beat dots without moving chord changes", () => {
  expect(counts(HALLELUJAH_BODY, -1).slice(0, 2)).toEqual([
    { dots: 2, filled: 0 }, { dots: 2, filled: 0 },
  ]);
  for (let tick = 0; tick < 6; tick++)
    expect(counts(HALLELUJAH_BODY, tick, 0).slice(0, 2)).toEqual([
      { dots: 2, filled: Math.floor(tick / 3) + 1 }, { dots: 2, filled: 0 },
    ]);
  expect(counts(HALLELUJAH_BODY, 6, 1).slice(0, 2)).toEqual([
    { dots: 2, filled: 2 }, { dots: 2, filled: 1 },
  ]);
  // The short F/G changes remain at ticks 66/69; the verse ends on a full bar.
  expect(counts(HALLELUJAH_BODY, 66, 11)[11]).toEqual({ dots: 1, filled: 1 });
  expect(counts(HALLELUJAH_BODY, 69, 12).slice(11, 13)).toEqual([
    { dots: 1, filled: 1 }, { dots: 1, filled: 1 },
  ]);
  expect(counts(HALLELUJAH_BODY, 96, 17)[17]).toEqual({ dots: 4, filled: 1 });
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={HALLELUJAH_BODY} hideComments />);
  expect(host.textContent).not.toContain("{pulse:");
  expect(host.textContent).not.toContain("Main-beat counting:");
});

it("fills untimed three-beat chords independently, including repeated names", () => {
  const body = "{time: 3/4}\n[G]one [C]two [G]three [D]four";
  expect(initialMeter(body).beats).toBe(3);
  for (let beat = 0; beat < 3; beat++)
    expect(counts(body, beat, 0).slice(0, 3)).toEqual([
      { dots: 3, filled: beat + 1 }, { dots: 3, filled: 0 }, { dots: 3, filled: 0 },
    ]);
  expect(counts(body, 6, 2).slice(0, 4)).toEqual([
    { dots: 3, filled: 3 }, { dots: 3, filled: 3 },
    { dots: 3, filled: 1 }, { dots: 3, filled: 0 },
  ]);
  expect(counts(body, 1, 0)[2].filled).toBe(0);
  expect(counts(body, -1).every(({ filled }) => filled === 0)).toBe(true);
});

it("uses split-bar durations and follows meter changes", () => {
  const body = "{time: 4/4}\n| [C] [G] | [C] |\n{time: 3/4}\n| [Am] [F] |";
  expect(counts(body, 8, 3)).toEqual([
    { dots: 2, filled: 2 }, { dots: 2, filled: 2 }, { dots: 4, filled: 4 },
    { dots: 1, filled: 1 }, { dots: 2, filled: 0 },
  ]);
});

it("restores the standard arrangement only through an explicit action", () => {
  const custom = Object.freeze({ ...amazing, key: "D", body: "[D]My arrangement", bpm: 72, capo: 2, shift: -2, favorite: true, labels: ["Sunday"] });
  expect(correctedAmazingGrace(custom)).toEqual({ ...custom, key: "G", body: amazing.body });
  expect(custom.body).toBe("[D]My arrangement");
});

it("shows one box per bar or chord change while dots count all 192 beats", () => {
  const timeline = chordTimeline(amazing.body);
  const durations = [1, 3, 2, 1, 2, 1, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 2, 1, 2, 1, 3, 2];
  expect(timeline).toHaveLength(88);
  expect(timeline.reduce((n, { beats }) => n + beats, 0)).toBe(192);
  for (let verse = 0; verse < 4; verse++) {
    const events = timeline.slice(verse * 22, (verse + 1) * 22);
    expect(events.map(({ beats }) => beats)).toEqual(durations);
    expect(events.reduce((n, { beats }) => n + beats, 0)).toBe(48);
    expect(events[0].barBeat).toBe(2);
    let at = 0;
    const starts = events.map(({ beats }) => { const start = at; at += beats; return start; });
    for (let beat = 1; beat < 48; beat += 3) expect(starts).toContain(beat);
  }
  const lyricLines = amazing.body.split("\n").filter((line) => line.includes("["));
  expect(lyricLines).toHaveLength(16);
  expect(parseLine(lyricLines[1])[0]).toEqual({ chord: "", text: "That " });
  expect(parseLine(lyricLines[2])[0]).toEqual({ chord: "", text: "I " });
  expect(parseLine(lyricLines[3])[0]).toEqual({ chord: "", text: "Was " });
  expect(amazing.body).not.toContain("(beat");
  expect(timeline.slice(0, 7).reduce((n, { beats }) => n + beats, 0)).toBe(13);
  for (let beat = 13; beat <= 15; beat++)
    expect(counts(amazing.body, beat, 7)[7]).toEqual({ dots: 3, filled: beat - 12 });
  expect(counts(amazing.body, 16, 8).slice(7, 10)).toEqual([
    { dots: 3, filled: 3 }, { dots: 2, filled: 1 }, { dots: 1, filled: 0 },
  ]);
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={amazing.body} beat={13} active={7} shift={5} />);
  expect(host.querySelectorAll(".chord-name")[7].textContent).toBe("C");
  expect(host.querySelectorAll(".lyric-text")[8].textContent).toBe("saved a ");
  expect(host.querySelectorAll(".bar-line")).toHaveLength(0);
  const renderedLyrics = [...host.querySelectorAll(".lyric-line")].map((line) =>
    [...line.querySelectorAll(".lyric-text")].map((text) => text.textContent).join("").trim().replace(/\s+/g, " "));
  expect(renderedLyrics.slice(0, 4)).toEqual([
    "Amazing grace, how sweet the sound,", "That saved a wretch like me!",
    "I once was lost, but now am found,", "Was blind, but now I see.",
  ]);
  expect(host.textContent).not.toContain("{beats:");
  expect(fromChordPro(toChordPro(amazing)).body).toBe(amazing.body);
});

it("starts playback from a tapped chord or its beat dots", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const seek = vi.fn();
  try {
    await act(() => root.render(<Sheet body={"{time: 3/4}\n[C]Hello [G]there"} beat={1} active={0} onSeek={seek} />));
    const chord = host.querySelector<HTMLButtonElement>("button.chord-name")!;
    expect(chord.getAttribute("aria-label")).toBe("Play from C chord");
    await act(() => chord.querySelector<HTMLElement>(".chord-beats i")!.click());
    expect(seek).toHaveBeenCalledExactlyOnceWith(0);
    await act(() => host.querySelectorAll<HTMLButtonElement>("button.chord-name")[1].click());
    expect(seek).toHaveBeenLastCalledWith(1);
    await act(() => host.querySelector<HTMLElement>(".lyric-text")!.click());
    expect(seek).toHaveBeenCalledWith(0);
  } finally {
    await act(() => root.unmount());
  }
});

it("seeks the exact repeated chord occurrence without bubbling into the bar", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), seek = vi.fn();
  try {
    await act(() => root.render(<Sheet body={"{time: 4/4}\n| [C] one [C] — [G] two [G] — |"} onSeek={seek} />));
    await act(() => host.querySelectorAll<HTMLElement>(".bar-word")[2].click());
    expect(seek).toHaveBeenLastCalledWith(2);
    await act(() => host.querySelectorAll<HTMLElement>(".bar-beat")[3].click());
    expect(seek).toHaveBeenLastCalledWith(3);
    seek.mockClear();
    await act(() => host.querySelectorAll<HTMLButtonElement>(".chord-name")[1].click());
    expect(seek).toHaveBeenCalledExactlyOnceWith(1);
  } finally { await act(() => root.unmount()); }
});
