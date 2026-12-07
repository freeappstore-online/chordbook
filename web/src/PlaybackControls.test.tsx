// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import PlaybackControls from "./PlaybackControls";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { newSong } from "./music";
import type { PlaybackPrefs } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });
const names = (host: HTMLElement) => [...host.querySelectorAll(".playback-chords .diagram > strong")].map((el) => el.textContent);

it("lists each displayed fingering once, including enharmonic slash chords and custom voicings", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const song = Object.freeze({ ...newSong(), body: "[C#]one [Db]two [C#/E#]three [Db/F]four [Dm7b5]five [C#]six" });
  try {
    await act(() => root.render(<PlaybackControls song={song} playback={{ shift: 0, rate: 100 }} meter="4/4"
      flats={false} change={() => {}} close={() => {}} />));
    expect(names(host)).toEqual(["C#", "C#/E#", "Dm7b5"]);
    expect(host.querySelector(".playback-chord-section h3")?.textContent).toBe("Chord shapes");
    expect([...host.querySelectorAll(".no-voicing")].some((el) => el.closest(".diagram")?.querySelector("strong")?.textContent === "Dm7b5")).toBe(true);
    expect(host.querySelector("dialog")?.hasAttribute("open")).toBe(true);
    expect(song.body).toBe("[C#]one [Db]two [C#/E#]three [Db/F]four [Dm7b5]five [C#]six");
  } finally { await act(() => root.unmount()); }
});

it("updates fingerings with transpose, spelling, reset and displayed-source changes", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  let song = { ...newSong(), key: "C", shift: 1, body: "[C]one [C]two [G/B]three" };
  let playback: PlaybackPrefs = { shift: 2, rate: 90, source: "saved" };
  let flats = false;
  const render = () => root.render(<PlaybackControls song={song} playback={playback} meter="4/4" flats={flats}
    change={(value) => { playback = value; render(); }} close={() => {}} />);
  const button = (label: string) => [...host.querySelectorAll<HTMLButtonElement>("button")].find((el) => el.getAttribute("aria-label") === label || el.textContent === label)!;
  try {
    await act(render);
    expect(names(host)).toEqual(["D", "A/C#"]);
    await act(() => button("Transpose up").click());
    expect(names(host)).toEqual(["D#", "A#/D"]);
    flats = true;
    await act(render);
    expect(names(host)).toEqual(["Eb", "Bb/D"]);
    await act(() => button("Reset to song defaults").click());
    expect(playback).toEqual({ shift: 1, rate: 100, source: "saved" });
    expect(names(host)).toEqual(["Db", "Ab/C"]);
    song = { ...song, body: "[F]new displayed source" };
    await act(render);
    expect(names(host)).toEqual(["Gb"]);
    expect(host.querySelectorAll(".playback-chords li")).toHaveLength(1);
  } finally { await act(() => root.unmount()); }
});

it("shows an honest empty state and dismisses the native modal on Escape/cancel", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), close = vi.fn();
  try {
    await act(() => root.render(<PlaybackControls song={{ ...newSong(), body: "Words without chords" }} playback={{ shift: 0, rate: 100 }}
      meter="4/4" flats={false} change={() => {}} close={close} />));
    expect(host.querySelector(".playback-chord-section")?.textContent).toContain("No chords in this song yet.");
    expect(host.querySelector(".playback-chords")).toBeNull();
    const dialog = host.querySelector("dialog")!;
    await act(() => dialog.dispatchEvent(new Event("cancel", { cancelable: true })));
    expect(close).toHaveBeenCalledOnce();
    expect(dialog.hasAttribute("open")).toBe(false);
  } finally { await act(() => root.unmount()); }
});

it("opens settings from either playbar readout and returns focus to the actual trigger", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const song = { ...newSong(), key: "C", bpm: 100, body: "[C]one [G]two" };
  const render = () => root.render(<Reader song={song} playback={{ shift: 2, rate: 90 }} setPlayback={() => {}}
    prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
    edit={() => {}} lookedUp={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />);
  try {
    await act(render);
    const tempo = host.querySelector<HTMLButtonElement>(".tempo-readout")!;
    await act(async () => { tempo.click(); await import("./PlaybackControls"); });
    expect(names(host)).toEqual(["D", "A"]);
    expect(tempo.getAttribute("aria-expanded")).toBe("true");
    await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close transpose and tempo"]')!.click());
    expect(document.activeElement).toBe(tempo);
    expect(tempo.textContent).toContain("90");
    const key = host.querySelector<HTMLButtonElement>(".playback-summary")!;
    await act(() => key.click());
    await act(() => host.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true })));
    expect(document.activeElement).toBe(key);
    expect(host.querySelector("dialog")).toBeNull();
  } finally { await act(() => root.unmount()); }
});
