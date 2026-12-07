// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { catalogBySlug, catalogSong } from "./catalog";
import { beatLesson } from "./beat-lessons";
import { fas } from "./App";
import { pendingKey, setPending } from "./agent";
import type { PlaybackPrefs } from "./playback";

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.spyOn(fas.auth, "user", "get").mockReturnValue({ login: "me" } as never);
  vi.spyOn(fas.auth, "token", "get").mockReturnValue("token");
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
});
afterEach(() => { document.body.innerHTML = ""; localStorage.clear(); vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals(); });

async function view(source?: "saved", initiallyPlaying = false) {
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(actions, host);
  const root = createRoot(host);
  const song = Object.freeze({ ...catalogSong(catalogBySlug("the-beatles-let-it-be")!), key: "D", capo: 3, bpm: 72, body: "[D]My saved words" });
  let playback: PlaybackPrefs = { shift: 2, rate: 90, source };
  const edit = vi.fn(), lookedUp = vi.fn();
  let playing = initiallyPlaying;
  const render = () => root.render(<Reader song={song} beatChart={beatLesson(song, "the-beatles-let-it-be")}
    playback={playback} setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={playing} setPlaying={(value) => { playing = value; render(); }} edit={edit} lookedUp={lookedUp}
    actionsSlot={actions} notify={() => {}} next={() => {}} />);
  await act(async () => { render(); await import("./LookupPanel"); });
  return { host, actions, song, edit, lookedUp, playback: () => playback, playing: () => playing, close: async () => { await act(() => root.unmount()); host.remove(); actions.remove(); } };
}

it("keeps direct AI and fullscreen controls for both chart and personal sources, with paste targeting the personal editor", async () => {
  for (const source of [undefined, "saved"] as const) {
    const v = await view(source);
    try {
      const tools = v.actions.querySelector<HTMLDialogElement>(".song-tools")!;
      expect(tools.hasAttribute("open")).toBe(false);
      expect(v.host.querySelector(".starter-note")).toBeNull();
      expect(v.host.querySelector(".find-chords")).toBeNull();
      expect(v.actions.querySelector('[aria-label="Fullscreen song"]')).not.toBeNull();
      const trigger = v.actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!;
      await act(() => trigger.click());
      expect(tools.hasAttribute("open")).toBe(true);
      expect(tools.textContent).toContain("Get lyrics from my agent");
      const paste = [...tools.querySelectorAll<HTMLButtonElement>("button")].find((b) => b.textContent?.includes("Paste with AI"))!;
      await act(() => paste.click());
      expect(v.edit).toHaveBeenCalledWith(true);
      expect(v.playback()).toMatchObject({ shift: 2, rate: 90, source: "saved" });
      expect(tools.hasAttribute("open")).toBe(false);
      expect(document.activeElement).toBe(trigger);
    } finally { await v.close(); }
  }
});

it("resumes a pending lookup with the AI popup closed and completes it after opening and closing without cancellation", async () => {
  vi.useFakeTimers();
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  setPending(pendingKey(song), { taskId: "resume-me", startedAt: Date.now() });
  const found = { song: { title: "Let It Be", body: "[D]Fetched cue" }, sources: ["https://example.com/source"] };
  const fetch = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "resume-me", status: "completed", result: found.song, sources: found.sources }), { status: 200 }));
  const v = await view("saved", true);
  try {
    const tools = v.actions.querySelector<HTMLDialogElement>(".song-tools")!;
    expect(tools.hasAttribute("open")).toBe(false);
    expect(tools.textContent).toContain("Your agent is fetching");
    await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
    await act(() => tools.querySelector<HTMLButtonElement>('[aria-label="Close AI song tools"]')!.click());
    expect(tools.hasAttribute("open")).toBe(false);
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(fetch).toHaveBeenCalled();
    expect(v.lookedUp).toHaveBeenCalledWith(v.song, found);
    expect(v.playback()).toMatchObject({ source: "saved", shift: 2, rate: 90 });
    expect(v.song.body).toBe("[D]My saved words");
    expect(v.playing()).toBe(false);
    expect(v.host.querySelector(".chord-name.active")).toBeNull();
  } finally { await v.close(); }
});

it("keeps the AI dialog and displayed source when the personal result cannot be saved", async () => {
  vi.useFakeTimers();
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  setPending(pendingKey(song), { taskId: "save-failure", startedAt: Date.now() });
  vi.spyOn(fas.proxy, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "save-failure", status: "completed", result: { title: "Let It Be", body: "[C]Fetched cue" }, sources: [] }), { status: 200 }));
  const v = await view();
  v.lookedUp.mockReturnValue(false);
  try {
    await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(v.lookedUp).toHaveBeenCalled();
    expect(v.actions.querySelector(".song-tools")?.hasAttribute("open")).toBe(true);
    expect(v.playback().source).toBeUndefined();
    expect(v.song.body).toBe("[D]My saved words");
  } finally { await v.close(); }
});

it("keeps AI, menu and exit controls inside the fullscreen song and moves them back on exit", async () => {
  const v = await view();
  const original = Object.getOwnPropertyDescriptor(document, "fullscreenElement");
  let element: Element | null = null;
  Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => element });
  const article = v.host.querySelector("article")!;
  const enter = vi.fn(async () => { element = article; document.dispatchEvent(new Event("fullscreenchange")); });
  const exit = vi.fn(async () => { element = null; document.dispatchEvent(new Event("fullscreenchange")); });
  Object.defineProperty(article, "requestFullscreen", { configurable: true, value: enter });
  const previousExit = document.exitFullscreen;
  document.exitFullscreen = exit;
  try {
    expect(article.querySelector(".fullscreen-toolbar")).toBeNull();
    await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="Fullscreen song"]')!.click());
    expect(enter).toHaveBeenCalledOnce();
    const toolbar = article.querySelector(".fullscreen-toolbar")!;
    expect(toolbar.querySelector('[aria-label="AI song tools"]')).not.toBeNull();
    expect(toolbar.querySelector('[aria-label="Song actions"]')).not.toBeNull();
    expect(v.actions.querySelector('[aria-label="Song actions"]')).toBeNull();
    expect(article.querySelectorAll(".transport")).toHaveLength(1);
    await act(() => toolbar.querySelector<HTMLButtonElement>('[aria-label="Exit fullscreen"]')!.click());
    expect(exit).toHaveBeenCalledOnce();
    expect(article.querySelector(".fullscreen-toolbar")).toBeNull();
    expect(v.actions.querySelector('[aria-label="Fullscreen song"]')).not.toBeNull();
    await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="Fullscreen song"]')!.click());
    await act(() => article.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
    expect(article.querySelector(".song-tools")?.hasAttribute("open")).toBe(true);
    await act(() => exit()); // OS/browser exits fullscreen while the dialog was open.
    expect(v.actions.querySelector('[aria-label="AI song tools"]')?.getAttribute("aria-expanded")).toBe("false");
    expect(v.actions.querySelector(".song-tools")?.hasAttribute("open")).toBe(false);
  } finally {
    if (original) Object.defineProperty(document, "fullscreenElement", original); else delete (document as unknown as Record<string, unknown>).fullscreenElement;
    document.exitFullscreen = previousExit;
    await v.close();
  }
});
