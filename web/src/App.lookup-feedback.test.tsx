// @vitest-environment happy-dom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Song } from "./music";
import type { Lookup, LookupActivity, LookupApplyResult } from "./lookup-state";

const state = vi.hoisted(() => ({ values: new Map<string, unknown>(), failSongs: false, fetch: vi.fn(), applied: vi.fn(), log: vi.fn(), clean: vi.fn() }));
// Paste with AI parses the copied page text; its own request is covered in ai.test.ts.
vi.mock("./ai", async (original) => ({ ...await original<typeof import("./ai")>(), cleanUpSong: (...args: unknown[]) => state.clean(...args) }));
vi.mock("@freeappstore/sdk", () => ({
  initApp: () => ({ auth: { user: { id: "account-one", login: "test" }, token: "test-token", onChange: () => () => {} },
    log: { info: state.log, warn: state.log }, keys: { has: async () => true }, proxy: { fetch: (...args: unknown[]) => state.fetch(...args) } }),
  ProxyNoGrantError: class extends Error {},
}));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions }: { children: ReactNode; headerActions: ReactNode }) => <div>{headerActions}{children}</div>,
  ProfilePage: ({ children }: { children: ReactNode }) => <div>{children}</div>, SignInPrompt: () => null,
}));
vi.mock("@freeappstore/sdk/persist", () => ({
  getPreference: (_app: string, key: string) => ({ ok: true, value: state.values.has(key) ? structuredClone(state.values.get(key)) : undefined }),
  setPreference: (_app: string, key: string, value: unknown) => {
    if (key === "songs" && state.failSongs) return { ok: false, reason: "quota exceeded" };
    state.values.set(key, structuredClone(value)); return { ok: true };
  },
  removePreference: (_app: string, key: string) => { state.values.delete(key); return { ok: true }; },
  watchPreference: () => () => {}, preferenceKey: (_app: string, key: string) => ({ ok: true, value: key }),
}));
vi.mock("./pwa", () => ({ pwa: { addBusyGuard: () => () => {} } }));
vi.mock("./fas-capabilities/pwa", () => ({ PWA_ERROR: "pwa-error" }));
vi.mock("./Reader", async () => {
  const { default: LookupPanel } = await import("./LookupPanel");
  return { default: ({ song, bodySource, lookedUp, collectionActions, onLookupActivity }: {
    song: Song; bodySource?: "catalog" | "saved"; lookedUp: (target: Song, found: Lookup) => LookupApplyResult;
    collectionActions: ReactNode; onLookupActivity: (activity: LookupActivity) => void;
  }) => <article>{collectionActions}<LookupPanel song={song} diagnosticView={{ source: bodySource ?? "unknown" }} onActivity={onLookupActivity} onPaste={() => {}}
    onResult={found => { state.applied(found); return lookedUp(song, found); }} /></article> };
});
const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const copied = { text: "Alpha beta", url: "https://example.com/source", title: "Synthetic lyrics" };
const fetched = { title: "Synthetic", key: "D", body: "[D]Alpha [A]beta" };
let host: HTMLDivElement, root: ReturnType<typeof createRoot>;
beforeEach(() => {
  vi.resetModules(); vi.useFakeTimers(); vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  state.values.clear(); state.values.set("songs", []); state.failSongs = false; state.fetch.mockReset(); state.applied.mockReset(); state.log.mockReset();
  state.clean.mockReset().mockResolvedValue(fetched);
  history.replaceState(null, "", "/song/adele-someone-like-you");
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); host.remove(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });
async function render() {
  const { default: App } = await import("./App");
  await act(async () => { root.render(<App />); await import("./Reader"); });
}
const lookup = () => [...host.querySelectorAll<HTMLButtonElement>("button")].find(button => button.textContent?.includes("Get lyrics from my agent"))!;
const notice = () => host.querySelector(".notice")?.textContent ?? "";
const songs = () => state.values.get("songs") as Song[];
async function collection(label: string) {
  await act(() => host.querySelector<HTMLButtonElement>(`.song-collections [aria-label="${label}"]`)!.click());
}
function task(result: unknown) {
  state.fetch.mockImplementation(async (_path, init) => json(init?.method === "POST"
    ? { id: "feedback-task", status: "running" } : result));
}
async function start() { await act(async () => lookup().click()); }
async function finish() { await act(async () => { await vi.advanceTimersByTimeAsync(2100); await import("./AIPasteDialog"); }); }
const diagnosticEvents = () => state.log.mock.calls.map(([, data]) => data as { event: string; attemptId: string; saveAttempt?: number; code?: string });
const review = () => host.querySelector<HTMLElement>(".ai-import-dialog");
const conflictReplace = () => [...review()!.querySelectorAll<HTMLButtonElement>("button")].find(button => button.textContent === "Replace my saved copy with this result");
async function saveResult() {
  const button = review()?.querySelector<HTMLButtonElement>(".ai-import-footer button.primary");
  expect(button).toBeTruthy();
  await act(() => button!.click());
}

it.each([
  { status: "failed", error: "provider_content_filter" },
  { status: "completed", result: { title: "Synthetic" } },
])("does not import lyrics or retain a chart-added notice after $status lookup", async result => {
  task(result); await render();
  await collection("Save to My library");
  expect(notice()).toContain("Chord chart saved to My library");
  const chart = structuredClone(songs()[0]);
  await start(); expect(notice()).toBe("");
  // A separate membership action during the request must not look like its result.
  await collection("Add to My setlist"); expect(notice()).toContain("Chord chart added to My setlist");
  await finish();
  expect(notice()).toBe("");
  expect(host.textContent).toContain("No lyrics were imported.");
  expect(host.textContent).not.toContain("Fetched lyrics saved");
  expect(state.applied).not.toHaveBeenCalled();
  expect(songs()).toEqual([{ ...chart, favorite: true }]);
});

it("opens an unsaved before/result workspace and announces success only after explicit Save", async () => {
  task({ status: "completed", result: copied, sources: ["https://example.com/source"] });
  await render(); await start(); await finish();
  expect(songs()).toEqual([]);
  expect(notice()).toBe("");
  expect(review()).toBeTruthy();
  expect(state.log.mock.calls.find(([, data]) => data.event === "request_started")?.[1].context.source).toBe("catalog");
  expect(review()!.querySelector('[aria-label="AI result"]')?.textContent).toContain("Alpha");
  expect(state.clean).toHaveBeenCalledTimes(1);
  expect(state.clean.mock.calls[0][0]).toBe(copied.text); // The copied page text is parsed like a paste.
  expect(review()!.querySelectorAll(".ai-import-scroll")).toHaveLength(1);
  expect(review()!.querySelectorAll(".ai-import-pane")).toHaveLength(2);
  expect(review()!.textContent).toContain("Nothing is saved until you save this result.");
  expect(diagnosticEvents().filter(event => ["task_terminal", "validation_accepted", "review_opened", "saved"].includes(event.event)).map(event => event.event)).toEqual(["task_terminal", "validation_accepted", "review_opened"]);
  await saveResult();
  expect(diagnosticEvents().slice(-2).map(event => event.event)).toEqual(["save_attempted", "saved"]);
  expect(new Set(diagnosticEvents().map(event => event.attemptId)).size).toBe(1);
  expect(songs()).toHaveLength(1);
  expect(songs()[0]).toMatchObject({ title: "Someone Like You", artist: "Adele", body: fetched.body, kind: "original" });
  expect(songs()[0].note).toContain("https://example.com/source");
  expect(notice()).toContain("AI result saved to My library on this device.");
  expect(review()).toBeNull();
});

it("does not add a previewed agent result when the review is cancelled", async () => {
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  vi.stubGlobal("confirm", vi.fn(() => true));
  await act(() => review()!.querySelector<HTMLButtonElement>('[aria-label="Close AI import"]')!.click());
  expect(songs()).toEqual([]);
  expect(review()).toBeNull();
  expect(notice()).toBe("");
  expect(diagnosticEvents().at(-1)?.event).toBe("discarded");
  expect(diagnosticEvents().some(event => event.event === "saved")).toBe(false);
});

it("cannot emit or save an earlier account's reviewed result after sign-in changes", async () => {
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  const count = state.log.mock.calls.length;
  const { fas } = await import("./App");
  Object.defineProperty(fas.auth, "user", { configurable: true, value: { id: "account-two", login: "other" } });
  await saveResult();
  expect(songs()).toEqual([]);
  expect(review()).toBeTruthy();
  expect(review()!.textContent).toContain("Your sign-in changed");
  expect(state.log).toHaveBeenCalledTimes(count);
});

it("still imports and explicitly saves when every diagnostic logger call fails", async () => {
  state.log.mockImplementation(() => { throw new Error("Synthetic diagnostic sink unavailable"); });
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  expect(songs()).toEqual([]); expect(review()).toBeTruthy();
  await saveResult();
  expect(songs()).toHaveLength(1);
  expect(review()).toBeNull();
  expect(notice()).toContain("AI result saved");
});

it("keeps the original saved target and preferences until the reviewed result is explicitly saved", async () => {
  const own: Song = { id: "personal-copy", title: "Someone Like You", artist: "Adele", body: "[D]Prior words", key: "D", bpm: 84, capo: 4, favorite: true, kind: "original", labels: ["Mine"] };
  state.values.set("songs", [own]);
  const playback = { "adele-someone-like-you": { shift: 2, rate: 90, source: "saved", pulse: 2 } };
  state.values.set("playback", playback);
  task({ status: "completed", result: copied, sources: ["https://example.com/source"] });
  await render(); await start(); await finish();
  expect(songs()).toEqual([own]);
  expect(state.values.get("playback")).toEqual(playback);
  expect(state.log.mock.calls.find(([, data]) => data.event === "request_started")?.[1].context.source).toBe("saved");
  expect(notice()).toBe("");
  await saveResult();
  expect(songs()).toEqual([{ ...own, body: fetched.body, note: expect.stringContaining("https://example.com/source") }]);
  expect(state.values.get("playback")).toEqual(playback);
  expect(notice()).toContain("AI result saved to My library on this device.");
});

it("keeps an unsaved preview for Save retry on persistence failure without another provider call", async () => {
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  expect(songs()).toEqual([]);
  state.failSongs = true;
  await saveResult();
  expect(songs()).toEqual([]);
  expect(notice()).toContain("Could not save (quota exceeded)");
  expect(notice()).not.toContain("AI result saved");
  expect(review()).toBeTruthy();
  expect(review()!.textContent).toContain("The result could not be saved");
  expect(review()!.textContent).toContain("Alpha");
  expect(diagnosticEvents().at(-1)).toMatchObject({ event: "save_failed", code: "storage_write", saveAttempt: 1 });
  expect(diagnosticEvents().some(event => event.event === "saved")).toBe(false);
  const calls = state.fetch.mock.calls.length;
  state.failSongs = false;
  await saveResult();
  expect(songs()).toHaveLength(1);
  expect(review()).toBeNull();
  expect(state.fetch).toHaveBeenCalledTimes(calls);
  expect(notice()).toContain("AI result saved");
  expect(diagnosticEvents().at(-1)).toMatchObject({ event: "saved", saveAttempt: 2 });
});

it("does not mistake a newly saved matching personal copy for a successful import", async () => {
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start();
  const personal: Song = { id: "personal-copy", title: "Someone Like You", artist: "Adele", body: "[E]Personal words", key: "E", bpm: 84, capo: 4, kind: "original", favorite: true, labels: ["Mine"] };
  state.values.set("songs", [personal]); // Another tab saves before the React watcher runs.
  await finish();
  expect(songs()).toEqual([personal]);
  expect(host.textContent).toContain("No lyrics were imported.");
  expect(host.textContent).toContain("saved arrangement changed");
  expect(host.textContent).not.toContain("Retry opening fetched result");
  expect(notice()).not.toMatch(/saved|added/i);
});

it("keeps a same-id personal edit discovered in storage before the successful response is applied", async () => {
  const original: Song = { id: "personal-copy", title: "Someone Like You", artist: "Adele", body: "[D]Original words", key: "D", bpm: 72, capo: 3, kind: "original", favorite: false };
  state.values.set("songs", [original]);
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start();
  const edited = { ...original, body: "[D]Newer personal words" };
  state.values.set("songs", [edited]);
  await finish();
  expect(songs()).toEqual([edited]);
  expect(host.textContent).toContain("No lyrics were imported.");
  expect(host.textContent).toContain("saved arrangement changed");
  expect(notice()).toBe("");
});

it("does not resurrect a library song removed in another tab while its lookup was running", async () => {
  const original: Song = { id: "personal-copy", title: "Someone Like You", artist: "Adele", body: "[D]Original words", key: "D", bpm: 72, capo: 3, kind: "original", favorite: false };
  state.values.set("songs", [original]);
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start();
  state.values.set("songs", []);
  await finish();
  expect(songs()).toEqual([]);
  expect(notice()).toContain("No lyrics were imported.");
  expect(notice()).toContain("removed from My library");
  expect(notice()).not.toContain("Fetched lyrics saved");
});

it("rechecks a new matching personal copy created after the preview opened", async () => {
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  expect(review()).toBeTruthy();
  const personal: Song = { id: "other-personal", title: "Someone Like You", artist: "Adele", body: "[E]Personal words", key: "E", bpm: 84, capo: 4, kind: "original", favorite: true, labels: ["Mine"] };
  state.values.set("songs", [personal]);
  await saveResult();
  expect(songs()).toEqual([personal]);
  expect(review()).toBeTruthy();
  expect(review()!.textContent).toContain("Your saved copy of this song changed while this was open");
  expect(notice()).not.toContain("AI result saved");
  expect(state.log).toHaveBeenCalledWith("chordbook.import_conflict", { fields: ["added"] });
  // An explicit choice saves over the current copy, once.
  await act(() => conflictReplace()!.click());
  expect(songs()).toHaveLength(1);
  expect(songs()[0]).toMatchObject({ id: personal.id, favorite: true, body: fetched.body });
  expect(review()).toBeNull();
  expect(notice()).toContain("AI result saved to My library on this device.");
});

it.each(["edit", "delete"])("rechecks a personal %s after the preview opened", async change => {
  const own: Song = { id: "personal-copy", title: "Someone Like You", artist: "Adele", body: "[D]Prior words", key: "D", bpm: 84, capo: 4, kind: "original", favorite: false };
  state.values.set("songs", [own]);
  task({ status: "completed", result: copied, sources: [] });
  await render(); await start(); await finish();
  const current = change === "delete" ? [] : [{ ...own, body: "[D]Newer words" }];
  state.values.set("songs", current);
  await saveResult();
  expect(songs()).toEqual(current);
  expect(review()).toBeTruthy();
  expect(review()!.textContent).toContain("Your saved copy of this song changed while this was open");
  expect(notice()).not.toContain("AI result saved");
  expect(state.log).toHaveBeenCalledWith("chordbook.import_conflict", { fields: change === "delete" ? ["missing"] : ["body"] });
  await act(() => conflictReplace()!.click());
  expect(songs()).toHaveLength(1);
  expect(songs()[0]).toMatchObject({ body: fetched.body, kind: "original" });
  expect(review()).toBeNull();
});
