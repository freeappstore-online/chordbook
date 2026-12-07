// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { newSong } from "./music";
import { LIBRARY, correctedAmazingGrace } from "./library";
import { playbackDefaults } from "./playback";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

async function openControls(host: HTMLElement) {
  await act(async () => {
    host.querySelector<HTMLButtonElement>(".playback-summary")!.click();
    await import("./PlaybackControls");
  });
}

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
    await openControls(host);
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

it("shows the time signature by the key and in the popup, including playback meter changes", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  let song = { ...newSong(), bpm: 60, body: "{time: 3/4}\n[C]Hello" };
  const setPlaying = vi.fn();
  const render = (playing = false) => root.render(<Reader
    song={song} playback={playbackDefaults(song)} setPlayback={() => {}}
    prefs={DEFAULT_PREFS} memory={new Map()} active playing={playing}
    setPlaying={setPlaying} edit={() => {}} lookedUp={() => {}} actionsSlot={null}
    notify={() => {}} next={() => {}}
  />);
  try {
    await act(() => render());
    expect(host.querySelector(".meter-readout")?.textContent).toBe("3/4");
    expect(host.querySelector(".playback-summary")?.getAttribute("aria-label")).toContain("3/4 time signature");
    await openControls(host);
    expect(host.querySelector(".playback-meter")?.textContent).toBe("Time signature 3/4");
    await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close transpose and tempo"]')!.click());
    song = { ...song, body: "[C]Hello" };
    await act(() => render());
    expect(host.querySelector(".meter-readout")?.textContent).toBe("4/4");
    song = { ...song, body: "{time: 4/4}\n| [C] |\n{time: 3/4}\n| [G] |" };
    await act(() => render(true));
    expect(host.querySelector(".meter-readout")?.textContent).toBe("4/4");
    await act(() => vi.advanceTimersByTime(4000));
    expect(host.querySelector(".meter-readout")?.textContent).toBe("3/4");
    await act(() => render(false));
    expect(host.querySelector(".meter-readout")?.textContent).toBe("3/4");
  } finally {
    await act(() => root.unmount());
    vi.useRealTimers();
  }
});


it("accents actual bar starts through the pickup and repeated chord boxes", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const song = { ...LIBRARY[0], bpm: 60 };
  try {
    await act(() => root.render(<Reader song={song} playback={playbackDefaults(song)} setPlayback={() => {}}
      prefs={DEFAULT_PREFS} memory={new Map()} active playing setPlaying={() => {}}
      edit={() => {}} lookedUp={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />));
    const active = () => host.querySelector(".chord-name.active")!;
    expect(active().querySelectorAll("i")).toHaveLength(1);
    expect(active().classList.contains("downbeat")).toBe(false); // The opening A- is a pickup.
    await act(() => vi.advanceTimersByTime(1000));
    expect(active().classList.contains("downbeat")).toBe(true); // -maz- is bar one.
    expect(active().querySelectorAll("i.filled")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(2000));
    expect(active().classList.contains("downbeat")).toBe(false);
    await act(() => vi.advanceTimersByTime(1000));
    expect(active().classList.contains("downbeat")).toBe(true); // The next G box starts on the new bar.
    await act(() => vi.advanceTimersByTime(2000));
    expect(active().getAttribute("aria-label")).toBe("D7 chord shape"); // how
    expect(active().querySelectorAll("i")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(1000));
    expect(active().getAttribute("aria-label")).toBe("Em chord shape"); // sweet
    expect(active().classList.contains("downbeat")).toBe(true);
  } finally {
    await act(() => root.unmount());
    vi.useRealTimers();
  }
});

it("offers an explicit restore for a personal arrangement and updates its key consistently", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  let song = { ...LIBRARY[0], key: "D", body: "[D]My words", favorite: true };
  const render = () => root.render(<Reader song={song} playback={{shift: 2, rate: 90}} setPlayback={() => {}}
    restore={() => { song = correctedAmazingGrace(song); render(); }}
    prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
    edit={() => {}} lookedUp={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />);
  try {
    await act(render);
    await openControls(host);
    const restore = [...host.querySelectorAll("button")].find((b) => b.textContent === "Use corrected standard arrangement in G")!;
    await act(() => restore.click());
    expect(song.key).toBe("G");
    expect(song.favorite).toBe(true);
    expect(host.querySelector(".playback-summary")?.getAttribute("aria-label")).toContain("key A");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(96);
    expect(host.querySelector("dialog")).toBeNull();
    expect(host.querySelectorAll("i.filled")).toHaveLength(0);
  } finally {
    await act(() => root.unmount());
  }
});

it("copies the displayed song from its toolbar and reports clipboard success or failure", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  const root = createRoot(host);
  const song = Object.freeze({ ...newSong(), title: "Shared view", key: "G", bpm: 80, body: "{time: 3/4}\n[G/B]Hello" });
  const original = JSON.stringify(song), notify = vi.fn();
  try {
    await act(() => root.render(<Reader song={song} playback={{ shift: 2, rate: 90 }} setPlayback={() => {}}
      prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
      edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={notify} next={() => {}} />));
    const button = actions.querySelector<HTMLButtonElement>('[aria-label="Copy song"]')!;
    expect(button).not.toBeNull();
    await act(() => button.click());
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("[A/C#]Hello"));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("{tempo: 72}"));
    expect(notify).toHaveBeenLastCalledWith(expect.stringContaining("Song copied"));
    writeText.mockRejectedValue(new Error("Denied"));
    await act(() => button.click());
    expect(notify).toHaveBeenLastCalledWith(expect.stringContaining("Could not copy"));
    expect(JSON.stringify(song)).toBe(original);
  } finally {
    await act(() => root.unmount());
  }
});
