// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import { bassPitch, chordSymbol, chordsIn, transpose } from "./chords";
import { chordTimeline, parseLine } from "./timeline";
import { fromChordPro, inlineChords, toChordPro } from "./chordpro";
import { newSong } from "./song";
import { AMAZING_GRACE_BODY, LIBRARY } from "./library";
import { Sheet } from "./Sheet";
import PlaybackControls from "./PlaybackControls";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./reader-preferences";
import { displayedSong } from "./song-copy";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); document.body.innerHTML = ""; });

it("distinguishes whole optional symbols from chord extensions and transposes roots and slash basses", () => {
  expect(chordSymbol("(D7)")).toEqual({ name: "D7", optional: true });
  expect(chordSymbol("C(add9)")).toEqual({ name: "C(add9)", optional: false });
  expect(chordSymbol("(C(add9))")).toEqual({ name: "C(add9)", optional: true });
  expect(chordSymbol("(not a chord)").optional).toBe(false);
  expect(transpose("(D7)", 5)).toBe("(G7)");
  expect(transpose("(G/B)", -2, true)).toBe("(F/A)");
  expect(transpose("(C(add9))", 2)).toBe("(D(add9))");
  expect(transpose("(Bb7)", 0)).toBe("(Bb7)");
  expect(bassPitch(transpose("(D7/F#)", 5))).toBe(11);
  expect(chordsIn("[(D7)]optional [D7]required [C]home")).toEqual(["D7", "C"]);
});

it("retains optional markers in plain-text import, ChordPro roundtrip and displayed transpose", () => {
  expect(inlineChords("(D7)    G\ncolor   home")).toContain("[(D7)]");
  const song = { ...newSong(), key: "G", body: "{time: 3/4}\n{beats: 2,1}\n[G]hold [(D7)]optional" };
  expect(fromChordPro(toChordPro(song)).body).toBe(song.body);
  const shown = displayedSong(song, { shift: 5, rate: 100 }, false);
  expect(shown.body).toContain("[(G7)]optional");
  expect(chordTimeline(shown.body).map(({ beats }) => beats)).toEqual([2, 1]);
});

it("changes only four weak-beat labels in Amazing Grace, preserving all lyrics and harmonic timing", () => {
  const events = chordTimeline(AMAZING_GRACE_BODY);
  const core = ["G", "G", "G", "D7", "Em", "C", "G", "G", "G", "D7", "G", "G", "G", "G", "C", "G", "Em", "G", "G", "D7", "G", "G"];
  const durations = [1, 3, 2, 1, 2, 1, 3, 3, 2, 1, 3, 3, 3, 3, 3, 3, 2, 1, 2, 1, 3, 2];
  expect(events).toHaveLength(88);
  expect(events.reduce((n, event) => n + event.beats, 0)).toBe(192);
  expect(events.map(({ chord }) => chordSymbol(chord).name)).toEqual(Array(4).fill(core).flat());
  expect(events.map(({ beats }) => beats)).toEqual(Array(4).fill(durations).flat());
  const optional = events.flatMap((event, index) => chordSymbol(event.chord).optional ? [index] : []);
  expect(optional).toEqual([3, 25, 47, 69]);
  for (const index of optional) {
    expect(events[index]).toMatchObject({ beats: 1, barBeat: 2, first: false });
    expect(events[index - 1].chord).toBe("G");
    // Omitting this passing harmony keeps G for one extra tick, not a beat less.
    expect(events[index - 1].beats + events[index].beats).toBe(3);
    expect(events[index + 1].chord).toBe("Em");
  }
  const lyrics = AMAZING_GRACE_BODY.split("\n").filter((line) => line.includes("["))
    .map((line) => parseLine(line).map(({ text }) => text).join("").trim());
  expect(lyrics).toHaveLength(16);
  expect(lyrics.slice(0, 4)).toEqual(["Amazing grace, how sweet the sound,", "That saved a wretch like me!", "I once was lost, but now am found,", "Was blind, but now I see."]);
  expect(LIBRARY[0].note).toContain("keep the preceding chord for that beat");
});

it("renders parenthesized optional chords with accessible labels and exact occurrence seeking", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), seek = vi.fn();
  try {
    await act(() => root.render(<Sheet body={AMAZING_GRACE_BODY} shift={5} active={3} beat={6} onSeek={seek} />));
    const buttons = host.querySelectorAll<HTMLButtonElement>(".chord-name.optional");
    expect(buttons).toHaveLength(4);
    expect(buttons[0].querySelector("span")?.textContent).toBe("(G7)");
    expect(buttons[0].getAttribute("aria-label")).toBe("Play from G7 chord, optional");
    expect(buttons[0].querySelectorAll("i.filled")).toHaveLength(1);
    await act(() => buttons[1].click());
    expect(seek).toHaveBeenCalledExactlyOnceWith(25);
  } finally { await act(() => root.unmount()); }
});

it("shows the valid underlying fingering once when optional and essential symbols share a chord", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  try {
    await act(() => root.render(<PlaybackControls song={{ ...newSong(), body: "[(D7)]color [D7]cadence [G]home" }}
      playback={{ shift: 5, rate: 100 }} meter="3/4" flats={false} change={() => {}} close={() => {}} />));
    expect([...host.querySelectorAll(".diagram > strong")].map((el) => el.textContent)).toEqual(["G7", "C"]);
    expect(host.querySelectorAll(".playback-chords svg")).toHaveLength(2);
    expect(host.querySelector(".no-voicing")).toBeNull();
  } finally { await act(() => root.unmount()); }
});

it("sounds the transposed optional bass with capo rather than dropping or misreading the parenthesized symbol", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const frequencies: number[] = [];
  class Audio {
    currentTime = 0; destination = {};
    resume() { return Promise.resolve(); }
    close() { return Promise.resolve(); }
    createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    createOscillator() {
      const node = { type: "", frequency: { value: 0 }, connect() {}, start() { frequencies.push(node.frequency.value); }, stop() {} };
      return node;
    }
  }
  vi.stubGlobal("AudioContext", Audio);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  try {
    await act(() => root.render(<Reader song={{ ...newSong(), key: "G", capo: 2, bpm: 60, body: "{time: 3/4}\n{beats: 1,1,1}\n[G]before [(D7)]optional [Em]after" }}
      playback={{ shift: 5, rate: 100 }} setPlayback={() => {}} prefs={{ ...DEFAULT_PREFS, bass: true }}
      memory={new Map()} active playing setPlaying={() => {}} edit={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />));
    expect(frequencies.at(-1)).toBeCloseTo(146.832, 2); // G +5 -> C, capo2 -> D3.
    await act(() => vi.advanceTimersByTime(1000));
    expect(frequencies.at(-1)).toBeCloseTo(110, 2); // optional D7 +5 -> G7, capo2 -> A2.
    expect(host.querySelector(".chord-name.active")?.getAttribute("aria-label")).toBe("Play from G7 chord, optional");
  } finally { await act(() => root.unmount()); }
});
