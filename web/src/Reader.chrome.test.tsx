// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import SongCollections from "./SongCollections";
import { LIBRARY } from "./library";
import { beatLesson } from "./beat-lessons";
import { DEFAULT_PREFS } from "./Settings";
import type { PlaybackPrefs } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.useRealTimers(); vi.unstubAllGlobals(); });

it("leaves the song between one icon toolbar and one playbar and switches source through the menu without overwriting personal settings", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(actions, host);
  const root = createRoot(host);
  const saved = Object.freeze({ ...LIBRARY[0], body: "[D]Personal words", key: "D", bpm: 60, capo: 2 });
  const original = JSON.stringify(saved);
  const lesson = beatLesson(saved, "amazing-grace")!;
  let playback: PlaybackPrefs = { shift: 2, rate: 90 }, playing = true, inLibrary = false, inSetlist = false;
  const render = () => root.render(<Reader song={saved} beatChart={lesson} playback={playback}
    setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS} memory={new Map()}
    active playing={playing} setPlaying={(next) => { playing = next; render(); }}
    collectionActions={<SongCollections inLibrary={inLibrary} inSetlist={inSetlist}
      save={() => { inLibrary = true; render(); }} setlist={() => { inLibrary = true; inSetlist = !inSetlist; render(); }} />}
    edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />);
  try {
    await act(render);
    const reader = host.querySelector("article")!;
    expect([...reader.children].map((el) => el.className)).toEqual(["visually-hidden", "sheet-scroll", "transport"]);
    const toolbar = [...actions.children].filter((el) => el.tagName === "BUTTON");
    expect(toolbar).toHaveLength(3);
    expect(toolbar.every((button) => button.textContent === "")).toBe(true);
    expect(actions.querySelector(".song-tools")?.hasAttribute("open")).toBe(false);
    expect(host.querySelector(".song-collections")).toBeNull();
    expect(host.querySelector(".source-choice")).toBeNull();
    expect(host.querySelectorAll(".transport")).toHaveLength(1);
    expect(host.querySelector('[aria-label="Pause playback"]')?.textContent).toBe("");
    expect(host.querySelector('[aria-label="Next song"]')?.textContent).toBe("");
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Add to My setlist"]')!.click());
    expect(actions.querySelector('[aria-label="In My library"]')?.classList.contains("selected")).toBe(true);
    expect(actions.querySelector('[aria-label="Remove from My setlist"]')?.getAttribute("aria-pressed")).toBe("true");
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Remove from My setlist"]')!.click());
    expect(inLibrary).toBe(true);
    expect(inSetlist).toBe(false);
    await act(() => vi.advanceTimersByTime(1000));
    expect(host.querySelector(".chord-name.active")).not.toBeNull();
    await act(() => [...actions.querySelectorAll<HTMLButtonElement>(".source-choice button")].find((b) => b.textContent === "My saved lyrics")!.click());
    expect(playback).toEqual({ shift: 2, rate: 90, source: "saved" });
    expect(playing).toBe(false);
    expect(host.querySelector(".chord-name.active")).toBeNull();
    expect(host.querySelectorAll(".chord-name")).toHaveLength(1);
    expect(JSON.stringify(saved)).toBe(original);
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song information"]')!.click());
    expect(actions.querySelector(".song-info-dialog")?.textContent).toContain("My saved lyrics");
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Close song information"]')!.click());
    expect(document.activeElement).toBe(actions.querySelector('[aria-label="Song actions"]'));
  } finally { await act(() => root.unmount()); }
});
