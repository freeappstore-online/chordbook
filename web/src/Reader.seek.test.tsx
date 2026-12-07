// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { newSong } from "./music";
import { DEFAULT_PREFS } from "./Settings";

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); document.body.innerHTML = ""; });

it("plays a repeated chord at its own position and resumes its duration dots after a jump", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const song = { ...newSong(), key: "C", bpm: 60, body: "{time: 3/4}\n{beats: 3,1,2}\n[C]first [G]middle [C]last" };
  let playing = false;
  const render = () => root.render(<Reader song={song} playback={{ shift: 2, rate: 100 }} setPlayback={() => {}}
    prefs={DEFAULT_PREFS} memory={new Map()} active playing={playing}
    setPlaying={(value) => { playing = value; render(); }}
    edit={() => {}} lookedUp={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />);
  const buttons = () => [...host.querySelectorAll<HTMLButtonElement>(".sheet-lines .chord-name")];
  const position = () => buttons().findIndex((button) => button.classList.contains("active"));
  const filled = () => host.querySelector(".chord-name.active")?.querySelectorAll("i.filled").length;
  try {
    await act(render);
    expect(playing).toBe(false);
    expect(buttons()[2].getAttribute("aria-label")).toBe("Play from D chord");
    await act(() => buttons()[2].click());
    expect(playing).toBe(true);
    expect(position()).toBe(2);
    expect(filled()).toBe(1);
    expect(host.querySelector(".chord-shapes")).toBeNull();
    await act(() => vi.advanceTimersByTime(1000));
    expect(position()).toBe(2);
    expect(filled()).toBe(2);
    await act(() => buttons()[0].querySelector<HTMLElement>(".chord-beats i")!.click());
    expect(position()).toBe(0);
    expect(filled()).toBe(1);
    await act(() => buttons()[1].click());
    expect(position()).toBe(1);
    expect(filled()).toBe(1);
    await act(() => vi.advanceTimersByTime(1000));
    expect(position()).toBe(2);
    expect(filled()).toBe(1);
  } finally { await act(() => root.unmount()); }
});
