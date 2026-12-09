// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { CATALOG, catalogBySlug, catalogSong, songSlug } from "./catalog";
import { beatLesson } from "./beat-lessons";
import { fas } from "./App";
import { getPending, pendingKey, setPending } from "./agent";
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
  const edit = vi.fn(), lookedUp = vi.fn(), notify = vi.fn();
  let playing = initiallyPlaying;
  const render = () => root.render(<Reader song={song} bodySource="saved" beatChart={beatLesson(song, slug)}
    playback={playback} setPlayback={(next) => { playback = next; render(); }} prefs={DEFAULT_PREFS}
    memory={new Map()} active playing={playing} setPlaying={(value) => { playing = value; render(); }} edit={edit} lookedUp={lookedUp}
    actionsSlot={actions} notify={notify} next={() => {}} />);
  await act(async () => { render(); await import("./LookupPanel"); });
  return { host, actions, song, edit, lookedUp, notify, playback: () => playback, playing: () => playing, close: async () => { await act(() => root.unmount()); host.remove(); actions.remove(); } };
}

it("keeps direct AI and fullscreen controls for both chart and personal sources, with paste opening a separate AI workspace without changing the selected source", async () => {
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
      expect(v.edit).toHaveBeenCalledWith(true, expect.objectContaining({ key: "D", bpm: 72, body: expect.any(String) }));
      expect(v.playback()).toMatchObject({ shift: 2, rate: 90, source });
      expect(tools.hasAttribute("open")).toBe(false);
      expect(document.activeElement).toBe(trigger);
    } finally { await v.close(); }
  }
});

it("sends the selected chart and keeps its original key/clock snapshot when the view changes during lookup", async () => {
  vi.useFakeTimers();
  for (const [source, starter] of [[undefined, false], [undefined, true], ["saved", false]] as const) {
    const call = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "source-aware", status: "running" }), { status: 200 }));
    const v = await view(source, false, true, starter);
    try {
      const original = JSON.stringify(v.song);
      await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
      const start = [...v.actions.querySelectorAll<HTMLButtonElement>(".song-tools button")].find((button) => button.textContent?.includes("Get lyrics from my agent"))!;
      await act(() => start.click());
      const post = call.mock.calls.find(([, init]) => init?.method === "POST")!;
      const instruction = JSON.parse(String(post[1]!.body)).input.instruction as string;
      expect(instruction).toContain(source ? "{time: 4/4}" : "{time: 12/8}");
      const key = pendingKey(v.song, "account-one");
      expect(getPending(key)?.chart).toMatchObject({ key: "C", bpm: source ? 60 : 168 });
      expect(getPending(key)?.diagnostic?.context).toMatchObject({ source: source ? "saved" : "standard", bpm: source ? 60 : 168, key: "C", capo: 3, shift: 2, rate: 90 });
      if (!source) expect(getPending(key)?.diagnostic?.context).toMatchObject({ lesson: "leonard-cohen-hallelujah-bar-changes-3", pulse: 3, displayedPulse: 3, occurrences: 95, ticks: 672 });
      if (!source) {
        expect(instruction).toContain("{pulse: 3}");
        if (starter) {
          const paste = [...v.actions.querySelectorAll<HTMLButtonElement>(".song-tools button")].find((button) => button.textContent?.includes("Paste with AI"))!;
          await act(() => paste.click());
          expect(v.edit).toHaveBeenCalledWith(true, expect.objectContaining({ bpm: 168, body: expect.stringContaining("{pulse: 3}") }));
        } else await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="Close AI song tools"]')!.click());
        await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
        await act(() => [...v.actions.querySelectorAll<HTMLButtonElement>(".source-choice button")].find((button) => button.textContent === "My saved lyrics")!.click());
        expect(getPending(key)?.chart?.bpm).toBe(168);
        expect(getPending(key)?.diagnostic?.context.source).toBe("standard");
        expect(call.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
      }
      expect(JSON.stringify(v.song)).toBe(original);
    } finally {
      await v.close(); localStorage.clear(); call.mockRestore();
    }
  }
});

it("records the actual catalog or personal body origin independently of whether it contains chords", async () => {
  vi.useFakeTimers();
  const entry = CATALOG.find(candidate => candidate.chart && !candidate.starter && candidate.chart.body.length < 1000 && !beatLesson(catalogSong(candidate), songSlug(catalogSong(candidate))))!;
  expect(entry).toBeTruthy();
  const catalog = Object.freeze(catalogSong(entry));
  const saved = Object.freeze({ ...catalog, id: "synthetic-personal-copy", title: "Synthetic personal title", artist: "Synthetic artist", kind: "original" as const, body: "Synthetic personal text without chord notation" });
  for (const [song, bodySource] of [[catalog, "catalog"], [saved, "saved"]] as const) {
    const host = document.createElement("div"), actions = document.createElement("div");
    document.body.append(actions, host); const root = createRoot(host);
    const before = JSON.stringify(song);
    const fetch = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "origin-task", status: "running" })));
    try {
      await act(async () => { root.render(<Reader song={song} bodySource={bodySource} playback={{ shift: 2, rate: 90 }}
        setPlayback={() => {}} prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
        edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />); await import("./LookupPanel"); });
      await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
      const start = [...actions.querySelectorAll<HTMLButtonElement>(".song-tools button")].find(button => button.textContent?.includes("Get lyrics from my agent"))!;
      await act(() => start.click());
      expect(fetch.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
      const pending = getPending(pendingKey(song, "account-one"));
      expect(pending?.diagnostic?.context).toMatchObject({ source: bodySource, lesson: "none", shift: 2, rate: 90 });
      expect(Boolean(pending?.chart)).toBe(bodySource === "catalog");
      expect(JSON.stringify(song)).toBe(before);
    } finally { await act(() => root.unmount()); host.remove(); actions.remove(); localStorage.clear(); fetch.mockRestore(); }
  }
});

it("resumes a pending lookup with the AI popup closed and completes it after opening and closing without cancellation", async () => {
  vi.useFakeTimers();
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  setPending(pendingKey(song, "account-one"), { taskId: "resume-me", startedAt: Date.now() });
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
    expect(v.lookedUp).toHaveBeenCalledWith(v.song, expect.objectContaining({ ...found, diagnostics: expect.objectContaining({ attempt: expect.objectContaining({ history: "legacy", context: expect.objectContaining({ source: "unknown" }) }) }) }));
    expect(v.playback()).toMatchObject({ source: "saved", shift: 2, rate: 90 });
    expect(v.song.body).toBe("[D]My saved words");
    expect(v.playing()).toBe(false);
    expect(v.host.querySelector(".chord-name.active")).toBeNull();
  } finally { await v.close(); }
});

it("keeps the AI dialog and displayed source when the result cannot be opened for review", async () => {
  vi.useFakeTimers();
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  setPending(pendingKey(song, "account-one"), { taskId: "save-failure", startedAt: Date.now() });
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

it.each([false, "changed"] as const)("keeps reader source/dialog/playback when applying a fetched result returns %s", async outcome => {
  vi.useFakeTimers();
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  setPending(pendingKey(song, "account-one"), { taskId: "not-imported", startedAt: Date.now() });
  vi.spyOn(fas.proxy, "fetch").mockResolvedValue(new Response(JSON.stringify({ id: "not-imported", status: "completed", result: { title: "Synthetic", body: "[C]Fetched cue" }, sources: [] }), { status: 200 }));
  const v = await view(undefined, true);
  v.lookedUp.mockReturnValue(outcome);
  try {
    await act(() => v.actions.querySelector<HTMLButtonElement>('[aria-label="AI song tools"]')!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(v.actions.querySelector(".song-tools")?.hasAttribute("open")).toBe(true);
    expect(v.actions.textContent).toContain("No lyrics were imported.");
    expect(v.playback()).toEqual({ shift: 2, rate: 90, source: undefined });
    expect(v.playing()).toBe(true);
    expect(v.song.body).toBe("[D]My saved words");
    expect(v.notify).toHaveBeenCalledWith("");
    if (outcome === "changed") expect(v.actions.textContent).toContain("saved arrangement changed");
    else expect(v.actions.textContent).toContain("Retry opening fetched result");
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
