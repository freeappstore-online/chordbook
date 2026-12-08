// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { fromChordPro, newSong, ticksPerPulse } from "./music";
import { LIBRARY, correctedAmazingGrace } from "./library";
import { playbackDefaults, type PlaybackPrefs } from "./playback";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import legacyHallelujah from "./fixtures/hallelujah-legacy.cho?raw";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

async function openControls(host: HTMLElement) {
  await act(async () => {
    host.querySelector<HTMLButtonElement>(".playback-summary")!.click();
    await import("./PlaybackControls");
  });
}

async function openSongActions() {
  if (document.querySelector(".song-menu")) return;
  await act(() => document.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
}
async function songAction(label: string) {
  await openSongActions();
  await act(() => document.querySelector<HTMLButtonElement>(`.song-menu [aria-label="${label}"]`)!.click());
}
async function sourceChoice(name: string) {
  await openSongActions();
  return [...document.querySelectorAll<HTMLButtonElement>(".source-choice button")].find((b) => b.textContent === name)!;
}

it("keeps main-beat tempo, source selection and saved Hallelujah preferences consistent", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const standard = catalogSong(catalogBySlug("leonard-cohen-hallelujah")!);
  for (const custom of [false, true]) {
    const saved = Object.freeze({ ...standard, key: "D", capo: 2,
      body: custom ? "{time: 4/4}\n[D]My saved words" : legacyHallelujah,
      bpm: custom ? 72 : 60 });
    const original = JSON.stringify(saved);
    const lesson = beatLesson(saved, "leonard-cohen-hallelujah")!;
    let playback: PlaybackPrefs = { shift: 2, rate: 100 };
    const host = document.createElement("div"), actions = document.createElement("div"); document.body.append(host, actions);
    let root = createRoot(host);
    const render = () => root.render(<Reader song={saved} beatChart={lesson} playback={playback}
      setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
      memory={new Map()} active playing={false} setPlaying={() => {}}
      edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />);
    try {
      await act(render);
      expect(host.querySelector(".tempo-readout strong")?.textContent).toBe(custom ? "24" : "56");
      expect(host.querySelector(".chord-name > span")?.textContent).toBe("E");
      expect(host.querySelector(".chord-name")?.querySelectorAll("i")).toHaveLength(2);
      await openControls(host);
      expect(host.querySelector('[aria-label="Tempo"] output')?.textContent).toContain(custom ? "24 BPM" : "56 BPM");
      expect(host.querySelector('[aria-label="Tempo"] small')?.textContent).toContain("dotted-quarter beats");
      await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Slower tempo"]')!.click());
      expect(playback).toEqual({ shift: 2, rate: 95 });
      expect(host.querySelector(".tempo-readout strong")?.textContent).toBe(custom ? "23" : "53");
      await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close transpose and tempo"]')!.click());
      const personalSource = await sourceChoice("My saved lyrics");
      await act(() => personalSource.click());
      expect(host.querySelector(".tempo-readout strong")?.textContent).toBe(custom ? "68" : "57");
      expect(host.querySelector(".chord-name")?.querySelectorAll("i")).toHaveLength(4);
      await act(() => root.unmount());
      root = createRoot(host);
      await act(render);
      expect((await sourceChoice("My saved lyrics")).getAttribute("aria-pressed")).toBe("true");
      expect(host.querySelector(".tempo-readout strong")?.textContent).toBe(custom ? "68" : "57");
      const standardSource = await sourceChoice("Chord chart");
      await act(() => standardSource.click());
      expect(host.querySelector(".tempo-readout strong")?.textContent).toBe(custom ? "23" : "53");
      expect(JSON.stringify(saved)).toBe(original);
      expect(playback).toEqual({ shift: 2, rate: 95, source: "beats" });
    } finally { await act(() => root.unmount()); host.remove(); actions.remove(); }
  }
}, 15000); // Two cold chart/dialog mounts need headroom when the full suite compiles concurrently.

it("exports the displayed Hallelujah tempo with portable main-beat counting and its unit explanation", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const song = catalogSong(catalogBySlug("leonard-cohen-hallelujah")!);
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  const root = createRoot(host);
  let exported: Blob | undefined;
  const create = URL.createObjectURL, revoke = URL.revokeObjectURL;
  URL.createObjectURL = vi.fn((value: Blob | MediaSource) => { exported = value as Blob; return "blob:exported"; });
  URL.revokeObjectURL = vi.fn();
  const download = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  try {
    await act(() => root.render(<Reader song={song} beatChart={beatLesson(song, "leonard-cohen-hallelujah")}
      playback={{ shift: 2, rate: 90 }} setPlayback={() => {}} prefs={DEFAULT_PREFS}
      memory={new Map()} active playing={false} setPlaying={() => {}}
      edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />));
    expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("50");
    await songAction("Export song");
    const text = await exported!.text();
    expect(text).toContain("{tempo: 151}");
    expect(text).toContain("ChordPro tempo and beat durations remain in eighth-note clock ticks");
    const imported = fromChordPro(text);
    expect(ticksPerPulse(imported.body)).toBe(3);
    expect(imported.bpm).toBe(151);
    expect(imported.body).toContain("[D]");
    expect(download).toHaveBeenCalledOnce();
  } finally {
    await act(() => root.unmount());
    URL.createObjectURL = create; URL.revokeObjectURL = revoke; download.mockRestore();
  }
});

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
    expect(active().getAttribute("aria-label")).toBe("Play from D7 chord, optional"); // how
    expect(active().querySelectorAll("i")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(1000));
    expect(active().getAttribute("aria-label")).toBe("Play from Em chord"); // sweet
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
    expect(host.querySelectorAll(".chord-name")).toHaveLength(88);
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
    await openSongActions();
    const button = actions.querySelector<HTMLButtonElement>('[aria-label="Copy song"]')!;
    expect(button).not.toBeNull();
    await act(() => button.click());
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("[A/C#]Hello"));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("{tempo: 72}"));
    expect(notify).toHaveBeenLastCalledWith(expect.stringContaining("Song copied"));
    writeText.mockRejectedValue(new Error("Denied"));
    await songAction("Copy song");
    expect(notify).toHaveBeenLastCalledWith(expect.stringContaining("Could not copy"));
    expect(JSON.stringify(song)).toBe(original);
  } finally {
    await act(() => root.unmount());
  }
});

it("defaults old saved copies to the current beat lesson and preserves the selected source on reopen", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  let root = createRoot(host);
  const saved = Object.freeze({ ...LIBRARY[0], key: "C", body: "Am[C]azing gr[C]ace, how [F]sweet the [C]sound,\nThat saved a wretch like [G]me!", favorite: true, bpm: 80 });
  const original = JSON.stringify(saved);
  const lesson = beatLesson(saved, "amazing-grace")!;
  let playback: PlaybackPrefs = { shift: 2, rate: 90 };
  const edit = vi.fn();
  const render = () => root.render(<Reader song={saved} beatChart={lesson} playback={playback}
    setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={false} setPlaying={() => {}}
    edit={edit} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />);
  try {
    await act(render);
    expect((await sourceChoice("Chord chart")).getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(88);
    expect(host.querySelectorAll(".lyric-text")[8].textContent?.trim()).toBe("saved a");
    expect(host.querySelectorAll(".chord-name")[7].textContent).toBe("D");
    await songAction("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("View source: Standard chord chart: Amazing Grace; lesson version: amazing-grace-bar-changes-4"));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("[D]saved"));
    const personalSource = await sourceChoice("My saved lyrics");
    await act(() => personalSource.click());
    expect(playback.source).toBe("saved");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(5);
    await songAction("Copy song");
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("View source: My saved lyrics"));
    expect(writeText).toHaveBeenLastCalledWith(expect.stringContaining("Am[D]azing gr[D]ace"));
    await openControls(host);
    await act(() => [...host.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent === "Reset to song defaults")!.click());
    expect(playback.source).toBe("saved");
    await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close transpose and tempo"]')!.click());
    await act(() => root.unmount());
    root = createRoot(host);
    await act(render);
    expect((await sourceChoice("My saved lyrics")).getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelectorAll(".chord-name")).toHaveLength(5);
    const standardSource = await sourceChoice("Chord chart");
    await act(() => standardSource.click());
    await songAction("Edit saved lyrics");
    expect(edit).toHaveBeenCalledTimes(1);
    expect((await sourceChoice("My saved lyrics")).getAttribute("aria-pressed")).toBe("true");
    expect(JSON.stringify(saved)).toBe(original);
  } finally { await act(() => root.unmount()); }
});

it("pauses and resets playback when another tab changes the selected source", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const saved = { ...LIBRARY[0], bpm: 60, body: "[C]Different saved words" };
  const lesson = beatLesson(saved, "amazing-grace")!;
  let playback: PlaybackPrefs = { shift: 0, rate: 100 }, playing = true;
  const setPlaying = vi.fn((next: boolean) => { playing = next; render(); });
  const render = () => root.render(<Reader song={saved} beatChart={lesson} playback={playback}
    setPlayback={() => {}} prefs={DEFAULT_PREFS} memory={new Map()} active playing={playing}
    setPlaying={setPlaying} edit={() => {}} lookedUp={() => {}} actionsSlot={null} notify={() => {}} next={() => {}} />);
  try {
    await act(render);
    await act(() => vi.advanceTimersByTime(2000));
    expect(host.querySelector(".chord-name.active")).not.toBeNull();
    playback = { ...playback, source: "saved" };
    await act(render);
    expect(setPlaying).toHaveBeenCalledWith(false);
    expect(host.querySelector(".chord-name.active")).toBeNull();
    await act(() => vi.advanceTimersByTime(2000));
    expect(host.querySelector(".chord-name.active")).toBeNull();
  } finally {
    await act(() => root.unmount());
    vi.useRealTimers();
  }
});
