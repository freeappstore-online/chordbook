// @vitest-environment happy-dom
import { act, type ReactNode, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Song } from "./music";
import type { PlaybackPrefs } from "./playback";

const storage = vi.hoisted(() => ({ values: new Map<string, unknown>(), writes: [] as string[], watchers: new Map<string, Set<() => void>>() }));
const account = vi.hoisted(() => ({ user: null as { id: string } | null, listeners: new Set<(user: { id: string } | null) => void>() }));
vi.mock("@freeappstore/sdk", () => ({ initApp: () => ({ auth: {
  get user() { return account.user; },
  onChange: (listener: (user: { id: string } | null) => void) => { account.listeners.add(listener); listener(account.user); return () => account.listeners.delete(listener); },
} }) }));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions, onNavigate }: { children: ReactNode; headerActions: ReactNode; onNavigate: (href: string) => void }) => <div><button onClick={() => onNavigate("/settings")}>Settings</button>{headerActions}{children}</div>,
  ProfilePage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock("@freeappstore/sdk/persist", () => ({
  getPreference: (_app: string, key: string) => ({ ok: true, value: storage.values.has(key) ? structuredClone(storage.values.get(key)) : undefined }),
  setPreference: (_app: string, key: string, value: unknown) => { storage.values.set(key, structuredClone(value)); storage.writes.push(key); return { ok: true }; },
  watchPreference: (_app: string, key: string, listener: () => void) => { const watchers = storage.watchers.get(key) ?? new Set(); watchers.add(listener); storage.watchers.set(key, watchers); return () => watchers.delete(listener); },
  preferenceKey: (_app: string, key: string) => ({ ok: true, value: key }),
}));
vi.mock("./pwa", () => ({ pwa: { addBusyGuard: () => () => {} } }));
vi.mock("./fas-capabilities/pwa", () => ({ PWA_ERROR: "pwa-error" }));
vi.mock("./Reader", () => ({ default: ({ song, playback, setPlayback, collectionActions, edit, next }: { song: Song; playback: PlaybackPrefs; setPlayback: (prefs: PlaybackPrefs) => void; collectionActions: ReactNode; edit: () => void; next: () => void }) => <article data-song-id={song.id}>
  <p>{song.body}</p>{collectionActions}
  <button onClick={() => setPlayback({ ...playback, shift: 4, rate: 85, source: "saved" })}>Change playback</button>
  <button onClick={() => edit()}>Edit song</button>
  <button onClick={next}>Next song</button>
</article> }));
vi.mock("./Editor", () => ({ default: ({ onClose }: { onClose: () => void }) => <button onClick={onClose}>Close editor</button> }));
vi.mock("./Settings", async (original) => ({ ...await original<typeof import("./Settings")>(), default: ({ back }: { back: () => void }) => <button onClick={back}>Back from settings</button> }));

const own: Song = { id: "personal", title: "My own song", artist: "Me", key: "D", bpm: 70, capo: 2, body: "[D]My private arrangement", kind: "original", favorite: false, labels: ["Mine"] };
let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
beforeEach(() => {
  vi.resetModules(); vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("confirm", vi.fn(() => true));
  storage.values.clear(); storage.writes = []; storage.watchers.clear(); storage.values.set("songs", [own]);
  account.user = null; account.listeners.clear();
  history.replaceState(null, "", "/song/leonard-cohen-hallelujah");
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); document.body.innerHTML = ""; vi.unstubAllGlobals(); });
async function render() {
  const { default: App } = await import("./App");
  await act(async () => { root.render(<StrictMode><App /></StrictMode>); await import("./Reader"); });
}
async function click(name: string) {
  const button = [...host.querySelectorAll<HTMLButtonElement>("button")].find((item) => item.getAttribute("aria-label") === name || item.textContent === name);
  if (!button) throw new Error(`Missing button ${name}`);
  await act(async () => { button.click(); if (name === "Settings") await import("./Settings"); });
}
async function collection(value: string) {
  const select = host.querySelector<HTMLSelectElement>('[aria-label="Song collection"]')!;
  await act(() => { select.value = value; select.dispatchEvent(new Event("change", { bubbles: true })); });
}
async function pop(path: string) {
  await act(() => { history.replaceState(null, "", path); window.dispatchEvent(new PopStateEvent("popstate")); });
}
const historyFor = (scope = "guest") => storage.values.get(`recent.${scope}`) as { id: string; viewedAt: number }[] | undefined;
const recentWrites = () => storage.writes.filter((key) => key.startsWith("recent."));

it("records actual linked, library and recent openings once, without saving previews or counting rerenders/settings/edits/tabs", async () => {
  await render();
  expect(historyFor()).toMatchObject([{ id: "catalog:leonard cohen:hallelujah" }]);
  expect(recentWrites()).toHaveLength(1);
  expect(storage.values.get("songs")).toEqual([own]);
  await click("Change playback");
  await click("Edit song"); await act(async () => { await import("./Editor"); }); await click("Close editor");
  await click("Settings"); await click("Back from settings");
  expect(recentWrites()).toHaveLength(1);
  await collection("recent");
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  expect(host.querySelector('.song-row [aria-label="Save to My library: Hallelujah"]')).not.toBeNull();
  expect(recentWrites()).toHaveLength(1);
  await act(() => host.querySelector<HTMLButtonElement>(".song-row .song-select")!.click());
  expect(recentWrites()).toHaveLength(2);
  expect(historyFor()).toHaveLength(1);
  await act(() => host.querySelector<HTMLButtonElement>(".song-row .song-select")!.click());
  expect(recentWrites()).toHaveLength(2);
  await collection("library");
  await act(() => host.querySelector<HTMLButtonElement>(".song-row .song-select")!.click());
  expect(historyFor()?.map((view) => view.id)).toEqual(["saved:personal", "catalog:leonard cohen:hallelujah"]);
  await collection("recent");
  expect([...host.querySelectorAll(".song-info strong")].map((element) => element.textContent)).toEqual(["My own song", "Hallelujah"]);
  expect(host.querySelectorAll('.song-row .collection-action')).toHaveLength(4);
  expect(host.querySelector('article')?.textContent).toContain(own.body);
  expect(storage.values.get("songs")).toEqual([own]);
  expect(storage.values.get("playback")).toMatchObject({ "leonard-cohen-hallelujah": { shift: 4, rate: 85, source: "saved" } });
});

it("tracks history navigation and reloads current catalog/personal records while safely skipping deleted songs", async () => {
  storage.values.set("recent.guest", [{ id: "saved:deleted", viewedAt: 2 }, { id: "saved:personal", viewedAt: 1 }]);
  await render();
  await pop("/song/personal");
  expect(historyFor()?.[0].id).toBe("saved:personal");
  await pop("/"); await pop("/song/personal");
  expect(recentWrites()).toHaveLength(3);
  await collection("recent");
  expect(host.querySelectorAll(".song-row")).toHaveLength(2);
  await act(() => { storage.values.set("songs", []); storage.watchers.get("songs")?.forEach((listener) => listener()); });
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  await act(() => root.unmount()); vi.resetModules(); root = createRoot(host);
  history.replaceState(null, "", "/"); await render(); await collection("recent");
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  expect(host.querySelector(".song-info strong")?.textContent).toBe("Hallelujah");
});

it("isolates guest/account history and watches only the current account without carrying the previous reader across a switch", async () => {
  storage.values.set("recent.user.two", [{ id: "saved:personal", viewedAt: 1 }]);
  await render();
  const changeAccount = async (id: string | null) => act(() => { account.user = id ? { id } : null; account.listeners.forEach((listener) => listener(account.user)); });
  await changeAccount("one"); await collection("recent");
  expect(host.querySelectorAll(".song-row")).toHaveLength(0);
  expect(historyFor("user.one")).toBeUndefined();
  await pop("/song/personal");
  expect(historyFor("user.one")?.map((view) => view.id)).toEqual(["saved:personal"]);
  await changeAccount("two");
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  expect(historyFor("user.two")).toEqual([{ id: "saved:personal", viewedAt: 1 }]);
  expect(storage.watchers.get("recent.user.one")?.size).toBe(0);
  await act(() => { storage.values.set("recent.user.two", []); storage.watchers.get("recent.user.two")?.forEach((listener) => listener()); });
  expect(host.querySelectorAll(".song-row")).toHaveLength(0);
  await changeAccount(null);
  expect(host.querySelector(".song-info strong")?.textContent).toBe("Hallelujah");
  expect(historyFor()).toHaveLength(1);
});

it("records Discover and search selections without adding catalog previews to the library", async () => {
  history.replaceState(null, "", "/"); await render();
  expect(historyFor()).toBeUndefined();
  await collection("discover"); await act(async () => { await import("./Discover"); });
  const title = host.querySelector(".catalog-open strong")!.textContent;
  await act(() => host.querySelector<HTMLButtonElement>(".catalog-open")!.click());
  expect(historyFor()).toHaveLength(1);
  await collection("recent");
  expect(host.querySelector(".song-info strong")?.textContent).toBe(title);
  const field = host.querySelector<HTMLInputElement>('[aria-label="Search all songs"]')!;
  const search = async (query: string) => {
    await act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, query);
      field.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(host.querySelector('[role="option"]')).not.toBeNull();
    await act(() => host.querySelector<HTMLElement>('[role="option"]')!.click());
  };
  await search("My own song");
  expect(historyFor()?.[0].id).toBe("saved:personal");
  await search("Hallelujah Leonard Cohen");
  expect(historyFor()?.[0].id).toBe("catalog:leonard cohen:hallelujah");
  expect(storage.values.get("songs")).toEqual([own]);
});

it("opens the current personal catalog arrangement from recents without changing lyrics, source or playback settings", async () => {
  const personal = { ...own, id: "personal-hallelujah", title: "Hallelujah", artist: "Leonard Cohen" };
  const playback = { "leonard-cohen-hallelujah": { shift: 3, rate: 80, source: "saved", pulse: 3 } };
  storage.values.set("songs", [personal]); storage.values.set("playback", playback);
  await render(); await collection("recent");
  expect(host.querySelector('.song-row [aria-label="In My library: Hallelujah"]')).not.toBeNull();
  await act(() => host.querySelector<HTMLButtonElement>(".song-row .song-select")!.click());
  expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe(personal.id);
  expect(host.querySelector("article")?.textContent).toContain(personal.body);
  expect(storage.values.get("songs")).toEqual([personal]);
  expect(storage.values.get("playback")).toEqual(playback);
  expect(historyFor()).toHaveLength(1);
});


it("advances through a stable recent order while opening every next song updates recency", async () => {
  const second = { ...own, id: "second", title: "Second" };
  const third = { ...own, id: "third", title: "Third" };
  storage.values.set("songs", [own, second, third]);
  storage.values.set("recent.guest", [
    { id: "saved:personal", viewedAt: 3 }, { id: "saved:second", viewedAt: 2 }, { id: "saved:third", viewedAt: 1 },
  ]);
  history.replaceState(null, "", "/song/personal");
  await render(); await collection("recent");
  const selected = () => host.querySelector("article")?.getAttribute("data-song-id");
  expect(selected()).toBe("personal");
  await click("Next song"); expect(selected()).toBe("second");
  expect(historyFor()?.map((view) => view.id)).toEqual(["saved:second", "saved:personal", "saved:third"]);
  await click("Next song"); expect(selected()).toBe("third");
  expect(historyFor()?.map((view) => view.id)).toEqual(["saved:third", "saved:second", "saved:personal"]);
  await click("Next song"); expect(selected()).toBe("personal");
  expect(historyFor()?.map((view) => view.id)).toEqual(["saved:personal", "saved:third", "saved:second"]);
  // A manual opening captures the current recency order on the following Next.
  await act(() => [...host.querySelectorAll<HTMLButtonElement>(".song-row .song-select")].find((button) => button.textContent?.includes("Third"))!.click());
  await click("Next song"); expect(selected()).toBe("personal");
  // Re-entering Recently viewed also starts a fresh traversal.
  await collection("library"); await collection("recent");
  await click("Next song"); expect(selected()).toBe("third");
  expect(storage.values.get("songs")).toEqual([own, second, third]);
});

it("resets recent navigation on account changes and skips deleted snapshot records", async () => {
  const second = { ...own, id: "second", title: "Second" };
  const third = { ...own, id: "third", title: "Third" };
  storage.values.set("songs", [own, second, third]);
  storage.values.set("recent.guest", [
    { id: "saved:personal", viewedAt: 3 }, { id: "saved:second", viewedAt: 2 }, { id: "saved:third", viewedAt: 1 },
  ]);
  storage.values.set("recent.user.two", [
    { id: "saved:second", viewedAt: 3 }, { id: "saved:personal", viewedAt: 2 }, { id: "saved:third", viewedAt: 1 },
  ]);
  history.replaceState(null, "", "/song/personal");
  await render(); await collection("recent"); await click("Next song");
  await act(() => { account.user = { id: "two" }; account.listeners.forEach((listener) => listener(account.user)); });
  await click("Next song");
  expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("personal");
  await act(() => { storage.values.set("songs", [own, second]); storage.watchers.get("songs")?.forEach((listener) => listener()); });
  await click("Next song");
  expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("second");
  expect(historyFor("user.two")?.[0].id).toBe("saved:second");
});

it("preserves library and setlist Next ordering independently of recent history", async () => {
  const second = { ...own, id: "second", title: "Second", favorite: true };
  const third = { ...own, id: "third", title: "Third", favorite: true };
  storage.values.set("songs", [own, second, third]);
  history.replaceState(null, "", "/song/personal"); await render();
  await click("Next song"); expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("second");
  await click("Next song"); expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("third");
  await collection("setlist");
  await click("Next song"); expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("second");
  await click("Next song"); expect(host.querySelector("article")?.getAttribute("data-song-id")).toBe("third");
});
