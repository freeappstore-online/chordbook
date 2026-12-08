// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import type { PlaybackPrefs } from "./playback";
import { DEFAULT_PREFS } from "./Settings";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("keeps Adele's selected personal source and settings when offering its corrected standard", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const slug = "adele-someone-like-you";
  const standard = catalogSong(catalogBySlug(slug)!);
  const saved = Object.freeze({ ...standard, id: "my-adele-copy", key: "D", capo: 3, bpm: 72,
    body: "{time: 4/4}\n[D]Personal words" });
  const before = JSON.stringify(saved);
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  const root = createRoot(host);
  let playback: PlaybackPrefs = { shift: 2, rate: 90, source: "saved", pulse: 1 };
  const render = () => root.render(<Reader song={saved} beatChart={beatLesson(saved, slug)} playback={playback}
    setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={false} setPlaying={() => {}} edit={() => {}}
    lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />);
  const click = async (label: string) => {
    const button = actions.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`);
    if (!button) throw new Error(`Missing action: ${label}`);
    await act(async () => button.click());
  };
  const choose = async (name: string) => {
    await click("Song actions");
    await act(async () => [...actions.querySelectorAll<HTMLButtonElement>(".source-choice button")]
      .find(button => button.textContent === name)!.click());
  };
  try {
    await act(render);
    expect(host.querySelectorAll(".chord-name")).toHaveLength(1);
    expect(host.querySelector(".chord-name > span")?.textContent).toBe("E");
    expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("65");
    await click("Song actions"); await click("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("View source: My saved lyrics"));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("[E]Personal words"));
    await choose("Chord chart");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(118);
    expect(playback).toEqual({ shift: 2, rate: 90, source: "beats", pulse: 1 });
    await click("Song actions"); await click("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("lesson version: adele-someone-like-you-bar-changes-1"));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("{time: 2/4}"));
    await choose("My saved lyrics");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(1);
    expect(playback).toEqual({ shift: 2, rate: 90, source: "saved", pulse: 1 });
    expect(JSON.stringify(saved)).toBe(before);
  } finally { await act(() => root.unmount()); }
});
