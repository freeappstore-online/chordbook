// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { LIBRARY } from "./library";
import { beatLesson, type BeatLesson } from "./beat-lessons";
import { newSong, type Song } from "./music";
import type { PlaybackPrefs } from "./playback";
import { catalogBySlug, catalogSong } from "./catalog";

const voiceProbe = () => ({ frequency: { value: 0 }, type: "sine", connect: vi.fn(), start: vi.fn(), stop: vi.fn() });
class AudioProbe {
  static contexts: AudioProbe[] = [];
  readonly opened = Date.now();
  get currentTime() { return (Date.now() - this.opened) / 1000; }
  destination = {};
  voices: ReturnType<typeof voiceProbe>[] = [];
  resume = vi.fn(async () => {});
  close = vi.fn(async () => {});
  constructor() { AudioProbe.contexts.push(this); }
  createOscillator() {
    const voice = voiceProbe();
    this.voices.push(voice);
    return voice;
  }
  createGain() {
    return { gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() }, connect: vi.fn() };
  }
}
const bassVoices = () => AudioProbe.contexts.flatMap((audio) => audio.voices).filter((voice) => voice.type === "triangle");
const metronomeVoices = () => AudioProbe.contexts.flatMap((audio) => audio.voices).filter((voice) => voice.type === "sine");

it("counts Hallelujah's dots and metronome in main beats while chord changes keep their original timing", async () => {
  const song = catalogSong(catalogBySlug("leonard-cohen-hallelujah")!);
  const view = await reader(song, { shift: 2, rate: 100 }, beatLesson(song, "leonard-cohen-hallelujah"));
  try {
    expect(view.host.querySelector(".tempo-readout strong")?.textContent).toBe("56");
    await view.play();
    const opening = view.host.querySelector(".chord-name.active")!;
    expect(opening.querySelectorAll("i")).toHaveLength(2);
    expect(opening.querySelectorAll("i.filled")).toHaveLength(1);
    expect(bassVoices()[0].frequency.value).toBeCloseTo(146.8324, 3); // C + 2 = D3.
    await act(() => vi.advanceTimersByTime(358)); // First eighth subdivision, no new main beat.
    expect(view.host.querySelector(".chord-name.active")).toBe(opening);
    expect(opening.classList.contains("downbeat")).toBe(true);
    expect(opening.querySelectorAll("i.filled")).toHaveLength(1);
    expect(metronomeVoices()).toHaveLength(1);
    await view.changePlayback({ shift: 3 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(155.5635, 3);
    expect(metronomeVoices()).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(714)); // Second main beat, tick 3.
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(2);
    expect(metronomeVoices()).toHaveLength(2);
    await act(() => vi.advanceTimersByTime(1071)); // G still starts at tick 6.
    expect(view.host.querySelectorAll(".chord-name")[1].classList.contains("active")).toBe(true);
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(2143)); // Next bar starts at tick 12.
    expect(metronomeVoices().map((voice) => voice.frequency.value)).toEqual([1300, 900, 900, 900, 1300]);
    expect(view.host.querySelectorAll(".chord-name")[2].classList.contains("active")).toBe(true);
    expect(view.host.querySelector(".chord-name.active")?.classList.contains("downbeat")).toBe(true);
    await act(() => view.host.querySelectorAll<HTMLElement>(".chord-name")[11].querySelector<HTMLElement>("i")!.click());
    expect(view.host.querySelectorAll(".chord-name")[11].classList.contains("active")).toBe(true);
    expect(view.host.querySelectorAll(".chord-name.active i")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(1072)); // Short F lasts one main beat, then G.
    expect(view.host.querySelectorAll(".chord-name")[12].classList.contains("active")).toBe(true);
    await view.pause();
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
  } finally { await view.close(); }
});

it("regroups dots and clicks during a held chord without restarting its beat clock", async () => {
  const song = { ...newSong(), bpm: 60, body: "{time: 6/8}\n[C]held [G]next" };
  const view = await reader(song);
  try {
    await view.play();
    expect(view.host.querySelectorAll(".chord-name.active i")).toHaveLength(6);
    await act(() => vi.advanceTimersByTime(1500)); // Tick1, halfway to tick2.
    const audio = AudioProbe.contexts[0];
    await view.changePlayback({ pulse: 3 });
    expect(view.host.querySelector(".tempo-readout strong")?.textContent).toBe("20");
    expect(view.host.querySelectorAll(".chord-name.active i")).toHaveLength(2);
    expect(AudioProbe.contexts).toHaveLength(1);
    expect(audio.close).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTime(500)); // Original phase reaches tick2.
    expect(metronomeVoices()).toHaveLength(2); // Ticks0,1 sounded before grouping.
    await act(() => vi.advanceTimersByTime(1000)); // Tick3 is the next grouped click.
    expect(metronomeVoices()).toHaveLength(3);
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(2);
    await act(() => vi.advanceTimersByTime(3000)); // G still starts at tick6.
    expect(view.host.querySelectorAll(".chord-name")[1].classList.contains("active")).toBe(true);
    expect(bassVoices()).toHaveLength(2);
  } finally { await view.close(); }
});

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("AudioContext", AudioProbe);
  AudioProbe.contexts = [];
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); document.body.innerHTML = ""; });

async function reader(initial: Song, initialPlayback: PlaybackPrefs = { shift: 0, rate: 100 }, chart?: BeatLesson) {
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), memory = new Map<string, number>();
  let song = initial, playback = initialPlayback, playing = false;
  const notify = vi.fn(), edit = vi.fn(), lookedUp = vi.fn(), next = vi.fn();
  const setPlaying = (value: boolean) => { playing = value; render(); };
  const setPlayback = (value: PlaybackPrefs) => { playback = value; render(); };
  const render = () => root.render(<Reader song={song} beatChart={chart} playback={playback}
    setPlayback={setPlayback} prefs={{ ...DEFAULT_PREFS, bass: true, metronome: true }}
    memory={memory} active playing={playing} setPlaying={setPlaying} edit={edit}
    lookedUp={lookedUp} actionsSlot={null} notify={notify} next={next} />);
  await act(render);
  return {
    host,
    play: async () => act(() => setPlaying(true)),
    pause: async () => act(() => setPlaying(false)),
    changePlayback: async (value: Partial<PlaybackPrefs>) => act(() => setPlayback({ ...playback, ...value })),
    changeSong: async (value: Song) => act(() => { song = value; render(); }),
    close: async () => act(() => root.unmount()),
  };
}

it("starts in the transposed sounding key and transposes slash basses with capo", async () => {
  const view = await reader({ ...newSong(), key: "C", capo: 1, bpm: 60, body: "{time: 4/4}\n[C]held [G/B]next" }, { shift: 2, rate: 100 });
  try {
    await view.play();
    expect(view.host.querySelector(".chord-name.active > span")?.textContent).toBe("D");
    expect(bassVoices()[0].frequency.value).toBeCloseTo(155.5635, 3); // D shape + capo 1 = Eb3.
    await act(() => vi.advanceTimersByTime(4000));
    expect(view.host.querySelector(".chord-name.active > span")?.textContent).toBe("A/C#");
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(146.8324, 3); // C# slash bass + capo 1 = D3.
  } finally { await view.close(); }
});

it("immediately replaces held bass after up/down/reset/capo changes without restarting the beat clock", async () => {
  const initial = { ...newSong(), bpm: 60, body: "{time: 4/4}\n[C]held [G]next" };
  const view = await reader(initial);
  try {
    await view.play();
    const original = bassVoices()[0];
    expect(original.frequency.value).toBeCloseTo(130.8128, 3); // C3.
    await act(() => vi.advanceTimersByTime(500));
    await view.changePlayback({ shift: 2 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(146.8324, 3); // D3 immediately, not next bar.
    expect(original.stop).toHaveBeenLastCalledWith();
    expect(view.host.querySelector(".chord-name.active > span")?.textContent).toBe("D");
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(500));
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(2);
    expect(metronomeVoices()).toHaveLength(2); // Key change did not create a second clock tick.
    await view.changePlayback({ shift: 1 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(138.5913, 3); // C#3.
    await view.changePlayback({ shift: 0, rate: 100 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(130.8128, 3); // Reset to C3.
    await view.changeSong({ ...initial, capo: 2 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(146.8324, 3); // C shape + capo 2 = D3.
    expect(AudioProbe.contexts).toHaveLength(1);
    await act(() => vi.advanceTimersByTime(3000));
    expect(view.host.querySelector(".chord-name.active > span")?.textContent).toBe("G");
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(110, 3); // New G shape + capo 2 = A2.
    const last = bassVoices().at(-1)!;
    await view.pause();
    expect(last.stop).toHaveBeenLastCalledWith();
    expect(AudioProbe.contexts[0].close).toHaveBeenCalledTimes(1);
  } finally { await view.close(); }
});

it("rearticulates a long held chord in the new key even after the short bass envelope expired", async () => {
  const view = await reader({ ...newSong(), bpm: 60, body: "{time: 6/8}\n[C]held [G]next" });
  try {
    await view.play();
    expect(bassVoices()[0].stop).toHaveBeenCalledWith(2.51);
    await act(() => vi.advanceTimersByTime(3500));
    await view.changePlayback({ shift: -2 });
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(116.5409, 3); // Bb2.
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(4);
    expect(AudioProbe.contexts).toHaveLength(1);
  } finally { await view.close(); }
});

it("uses the selected chart's transposed bass and stops voices on source/song changes", async () => {
  const saved = { ...LIBRARY[0], bpm: 60, body: "{time: 4/4}\n[F]saved" };
  const view = await reader(saved, { shift: 2, rate: 100 }, beatLesson(saved, "amazing-grace"));
  try {
    await view.play();
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(110, 3); // Standard G + 2 = A2.
    const standardVoice = bassVoices().at(-1)!;
    await view.changePlayback({ source: "saved" });
    expect(AudioProbe.contexts[0].close).toHaveBeenCalledTimes(1);
    expect(standardVoice.stop).toHaveBeenLastCalledWith();
    await view.play();
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(97.9989, 3); // Personal F + 2 = G2.
    const savedVoice = bassVoices().at(-1)!;
    await view.changeSong({ ...newSong(), bpm: 60, body: "[Dm]another" });
    expect(savedVoice.stop).toHaveBeenLastCalledWith();
    expect(AudioProbe.contexts[1].close).toHaveBeenCalledTimes(1);
  } finally { await view.close(); }
});

it("replaces a same-song arrangement's live bass when its displayed chord changes", async () => {
  const initial = { ...newSong(), bpm: 60, body: "[C]held" };
  const view = await reader(initial);
  try {
    await view.play();
    const old = bassVoices().at(-1)!;
    await act(() => vi.advanceTimersByTime(500));
    await view.changeSong({ ...initial, body: "[Dm]held" });
    expect(old.stop).toHaveBeenLastCalledWith();
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(146.8324, 3);
    expect(AudioProbe.contexts).toHaveLength(1);
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
  } finally { await view.close(); }
});

it("stops the old voice before seeking back to an earlier occurrence of the same chord", async () => {
  const view = await reader({ ...newSong(), bpm: 60, body: "[C]first [G]second [C]third" });
  try {
    await view.play();
    await act(() => vi.advanceTimersByTime(8000));
    expect(view.host.querySelectorAll(".chord-name")[2].classList.contains("active")).toBe(true);
    const old = bassVoices().at(-1)!;
    await act(() => view.host.querySelector<HTMLElement>(".lyric-text")!.click());
    expect(old.stop).toHaveBeenLastCalledWith();
    expect(AudioProbe.contexts[0].close).toHaveBeenCalledTimes(1);
    expect(view.host.querySelectorAll(".chord-name")[0].classList.contains("active")).toBe(true);
    expect(bassVoices().at(-1)!.frequency.value).toBeCloseTo(130.8128, 3);
    expect(bassVoices().at(-1)).not.toBe(old);
    expect(view.host.querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
  } finally { await view.close(); }
});
