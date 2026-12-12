// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./reader-preferences";
import { catalogBySlug, catalogSong } from "./catalog";
import { beatLesson } from "./beat-lessons";
import { fas } from "./fas";
import legacyHallelujah from "./fixtures/hallelujah-legacy.cho?raw";
import type { PlaybackPrefs } from "./playback";

beforeEach(() => {
  vi.spyOn(fas.log, "info").mockImplementation(() => {});
  vi.spyOn(fas.log, "warn").mockImplementation(() => {});
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.spyOn(fas.auth, "user", "get").mockReturnValue({ id: "account-one", login: "me" } as never);
  vi.spyOn(fas.auth, "token", "get").mockReturnValue("token");
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
});
afterEach(() => { document.body.innerHTML = ""; localStorage.clear(); vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals(); });

async function view(source?: "saved", initiallyPlaying = false, hallelujah = false, starter = false) {
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(actions, host);
  const root = createRoot(host);
  const slug = hallelujah ? "leonard-cohen-hallelujah" : "the-beatles-let-it-be";
  const song = Object.freeze({ ...catalogSong(catalogBySlug(slug)!), key: hallelujah ? "C" : "D", capo: 3,
    bpm: hallelujah ? 60 : 72, body: hallelujah ? legacyHallelujah : "[D]My saved words",
    ...(starter ? { kind: "starter" as const } : {}) });
  let playback: PlaybackPrefs = { shift: 2, rate: 90, source };
  const edit = vi.fn(), notify = vi.fn();
  let playing = initiallyPlaying;
  const render = () => root.render(<Reader song={song} beatChart={beatLesson(song, slug)}
    playback={playback} setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={playing} setPlaying={(value) => { playing = value; render(); }} edit={edit}
    actionsSlot={actions} notify={notify} next={() => {}} />);
  await act(() => render());
  return { host, actions, song, edit, notify, playback: () => playback, playing: () => playing, close: async () => { await act(() => root.unmount()); host.remove(); actions.remove(); } };
}

it("opens the one AI pop-up straight from the song with the selected chart, without changing the source (#100)", async () => {
  for (const source of [undefined, "saved"] as const) {
    const v = await view(source);
    try {
      expect(v.actions.querySelector(".song-tools")).toBeNull();
      expect(v.actions.querySelector('[aria-label="Fullscreen song"]')).not.toBeNull();
      await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="Import with AI"]')!.click());
      expect(v.edit).toHaveBeenCalledWith(true, expect.objectContaining({ key: "D", bpm: 72, body: expect.any(String) }));
      expect(v.playback()).toMatchObject({ shift: 2, rate: 90, source });
    } finally { await v.close(); }
  }
  const starter = await view(undefined, false, true, true);
  try {
    await act(() => starter.actions.querySelector<HTMLButtonElement>('[aria-label="Import with AI"]')!.click());
    expect(starter.edit).toHaveBeenCalledWith(true, expect.objectContaining({ bpm: 168, body: expect.stringContaining("{pulse: 3}") }));
  } finally { await starter.close(); }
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
    expect(toolbar.querySelector('[aria-label="Import with AI"]')).not.toBeNull();
    expect(toolbar.querySelector('[aria-label="Song actions"]')).not.toBeNull();
    expect(v.actions.querySelector('[aria-label="Song actions"]')).toBeNull();
    expect(article.querySelectorAll(".transport")).toHaveLength(1);
    await act(() => toolbar.querySelector<HTMLButtonElement>('[aria-label="Exit fullscreen"]')!.click());
    expect(exit).toHaveBeenCalledOnce();
    expect(article.querySelector(".fullscreen-toolbar")).toBeNull();
    expect(v.actions.querySelector('[aria-label="Fullscreen song"]')).not.toBeNull();
  } finally {
    if (original) Object.defineProperty(document, "fullscreenElement", original); else delete (document as unknown as Record<string, unknown>).fullscreenElement;
    document.exitFullscreen = previousExit;
    await v.close();
  }
});
