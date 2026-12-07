// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { DEFAULT_PREFS } from "./Settings";
import type { PlaybackPrefs } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it.each([
  ["ben-e-king-stand-by-me", 88],
  ["bob-marley-the-wailers-three-little-birds", 52],
] as const)("keeps %s's checked chart separate from customized saved lyrics", async (slug, boxes) => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const standard = catalogSong(catalogBySlug(slug)!);
  const saved = Object.freeze({ ...standard, key: "D", capo: 3, bpm: 72, body: "{time: 4/4}\n[D]My private words" });
  const original = JSON.stringify(saved);
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  let root = createRoot(host);
  let playback: PlaybackPrefs = { shift: 2, rate: 90 };
  const render = () => root.render(<Reader song={saved} beatChart={beatLesson(saved, slug)} playback={playback}
    setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={false} setPlaying={() => {}}
    edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />);
  const click = async (label: string) => {
    const button = actions.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`);
    if (!button) throw new Error(`Missing action: ${label}`);
    await act(async () => button.click());
  };
  try {
    await act(render);
    expect(host.querySelectorAll(".chord-name")).toHaveLength(boxes);
    expect(host.querySelector(".chord-name > span")?.textContent).toBe("E");
    expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("65");
    await click("Song actions");
    await click("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining(`lesson version: ${slug}-bar-changes-1`));
    await click("Song actions");
    await act(async () => [...actions.querySelectorAll<HTMLButtonElement>(".source-choice button")]
      .find((button) => button.textContent === "My saved lyrics")!.click());
    expect(host.querySelectorAll(".chord-name")).toHaveLength(1);
    expect(playback).toEqual({ shift: 2, rate: 90, source: "saved" });
    await click("Song actions");
    await click("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("View source: My saved lyrics"));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("[E]My private words"));
    await act(() => root.unmount());
    root = createRoot(host);
    await act(render);
    expect(host.querySelectorAll(".chord-name")).toHaveLength(1);
    expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("65");
    expect(JSON.stringify(saved)).toBe(original);
  } finally { await act(() => root.unmount()); }
});
