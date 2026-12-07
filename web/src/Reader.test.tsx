// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { newSong } from "./music";
import { playbackDefaults } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("applies popup transpose/tempo immediately, resets to saved defaults, and clamps tempo", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const song = Object.freeze({ ...newSong(), key: "C", shift: 2, bpm: 100, body: "[C]Hello [G/B]world" });
  const original = JSON.stringify(song);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  let playback = playbackDefaults(song);
  const render = () => root.render(<Reader
    song={song} playback={playback} setPlayback={(next) => { playback = next; render(); }}
    prefs={DEFAULT_PREFS} memory={new Map()} active playing={false}
    setPlaying={() => {}} edit={() => {}} lookedUp={() => {}} actionsSlot={null}
    notify={() => {}} next={() => {}}
  />);
  const click = async (label: string) => {
    const button = Array.from(host.querySelectorAll("button")).find((b) => b.getAttribute("aria-label") === label || b.textContent === label);
    if (!button) throw new Error(`Missing button ${label}`);
    await act(() => button.click());
  };
  try {
    await act(render);
    await act(() => host.querySelector<HTMLButtonElement>(".playback-summary")!.click());
    expect(host.querySelector("dialog")?.getAttribute("open")).not.toBeNull();
    await click("Transpose up");
    expect(playback.shift).toBe(3);
    expect(host.querySelector(".sheet-scroll")?.textContent).toContain("D#");
    expect(host.querySelector(".playback-summary")?.textContent).toContain("+3 st");
    await click("Slower tempo");
    expect(playback.rate).toBe(95);
    expect(host.querySelector(".tempo-readout")?.textContent).toContain("95");
    await click("Reset to song defaults");
    expect(playback).toEqual({ shift: 2, rate: 100 });
    playback = { shift: 0, rate: 51 };
    await act(render);
    await click("Slower tempo");
    expect(playback.rate).toBe(50);
    playback = { shift: 0, rate: 149 };
    await act(render);
    await click("Faster tempo");
    expect(playback.rate).toBe(150);
    await click("Close transpose and tempo");
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(host.querySelector(".playback-summary"));
    expect(JSON.stringify(song)).toBe(original);
  } finally {
    await act(() => root.unmount());
  }
});
