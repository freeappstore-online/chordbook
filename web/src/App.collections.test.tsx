// @vitest-environment happy-dom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Song } from "./music";

const storage = vi.hoisted(() => ({ values: new Map<string, unknown>(), fail: false }));
vi.mock("@freeappstore/sdk", () => ({ initApp: () => ({ auth: { user: null, onChange: () => () => {} } }) }));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions }: { children: ReactNode; headerActions: ReactNode }) => <div>{headerActions}{children}</div>,
  ProfilePage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock("@freeappstore/sdk/persist", () => ({
  getPreference: (_app: string, key: string) => ({ ok: true, value: storage.values.has(key) ? structuredClone(storage.values.get(key)) : undefined }),
  setPreference: (_app: string, key: string, value: unknown) => {
    if (storage.fail) return { ok: false, reason: "quota exceeded" };
    storage.values.set(key, structuredClone(value));
    return { ok: true };
  },
  watchPreference: () => () => {},
  preferenceKey: (_app: string, key: string) => ({ ok: true, value: key }),
}));
vi.mock("./pwa", () => ({ pwa: { addBusyGuard: () => () => {} } }));
vi.mock("./fas-capabilities/pwa", () => ({ PWA_ERROR: "pwa-error" }));
vi.mock("./agent", () => ({ takeConnectResult: () => undefined, applyLookup: (song: Song) => song }));
vi.mock("./Reader", () => ({ default: ({ collectionActions }: { collectionActions: ReactNode }) => <article>{collectionActions}</article> }));

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  storage.values.clear(); storage.values.set("songs", []); storage.fail = false;
  history.replaceState(null, "", "/song/leonard-cohen-hallelujah");
  host = document.createElement("div"); document.body.append(host);
  root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); document.body.innerHTML = ""; vi.unstubAllGlobals(); });
async function render() {
  const { default: App } = await import("./App");
  await act(async () => { root.render(<App />); await import("./Reader"); });
}
async function click(text: string) {
  const button = [...host.querySelectorAll<HTMLButtonElement>(".song-collections button")].find((b) => b.getAttribute("aria-label") === text);
  if (!button) throw new Error(`Missing collection action ${text}`);
  await act(() => button.click());
}
async function select(label: string, value: string) {
  const control = host.querySelector<HTMLSelectElement>(`select[aria-label="${label}"]`);
  if (!control) throw new Error(`Missing filter ${label}`);
  await act(() => {
    control.value = value;
    control.dispatchEvent(new Event("change", { bubbles: true }));
  });
}
const saved = () => storage.values.get("songs") as Song[];

// This reload check includes two cold imports of the full bundled catalog.
// Allow compiler startup headroom when the complete suite runs in parallel.
it("saves a linked preview directly to both collections, removes only setlist membership, and reloads", async () => {
  await render();
  expect(host.querySelector('[aria-label="Save to My library"]')).not.toBeNull();
  await click("Add to My setlist");
  expect(saved()).toHaveLength(1);
  expect(saved()[0].favorite).toBe(true);
  expect(host.textContent).toContain("Chord chart added to My setlist and saved to My library.");
  expect(host.querySelector<HTMLButtonElement>(".song-collections button")!.disabled).toBe(true);
  await click("Remove from My setlist");
  expect(saved()).toHaveLength(1);
  expect(saved()[0].favorite).toBe(false);
  expect(host.textContent).toContain("The song is still in My library.");
  await act(() => root.unmount()); vi.resetModules(); root = createRoot(host);
  await render();
  expect(host.querySelector<HTMLButtonElement>(".song-collections button")!.disabled).toBe(true);
  expect(host.querySelector('[aria-label="Add to My setlist"]')).not.toBeNull();
  expect(saved()).toHaveLength(1);
}, 15000);

it("recognizes an existing personal song at its catalog link without losing lyrics or playback settings", async () => {
  const own: Song = { id: "my-import", title: "Hallelujah", artist: "Leonard Cohen", key: "D", bpm: 72, capo: 3, body: "[D]My personal words", kind: "original", favorite: false };
  storage.values.set("songs", [own]);
  const playback = { "leonard-cohen-hallelujah": { shift: 3, rate: 85, source: "saved" } };
  storage.values.set("playback", playback);
  await render();
  expect(host.querySelector<HTMLButtonElement>(".song-collections button")!.disabled).toBe(true);
  await click("Add to My setlist");
  expect(saved()).toEqual([{ ...own, favorite: true, labels: expect.any(Array) }]);
  expect(storage.values.get("playback")).toEqual(playback);
});

it("keeps preview membership unchanged when storage fails and explains the failure", async () => {
  await render(); storage.fail = true;
  await click("Add to My setlist");
  expect(saved()).toEqual([]);
  expect(host.textContent).toContain("Could not save (quota exceeded)");
  expect(host.querySelector('[aria-label="Add to My setlist"]')).not.toBeNull();
  expect(host.querySelector<HTMLButtonElement>(".song-collections button")!.disabled).toBe(false);
});

it("keeps library and setlist rows icon-only while toggling and reordering saved songs without changing personal data", async () => {
  history.replaceState(null, "", "/");
  const first: Song = { id: "one", title: "One", artist: "Personal", key: "D", bpm: 72, capo: 3, body: "[D]My words", kind: "original", favorite: false, labels: ["Mine"] };
  const second: Song = { ...first, id: "two", title: "Two", favorite: true };
  storage.values.set("songs", [first, second]);
  const playback = { "personal-one": { shift: 2, rate: 90, source: "saved" } };
  storage.values.set("playback", playback);
  await render();
  const rowAction = (name: string) => host.querySelector<HTMLButtonElement>(`.song-row [aria-label="${name}"]`)!;
  const expectCompact = () => {
    const buttons = [...host.querySelectorAll<HTMLButtonElement>(".song-row .collection-action")];
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) {
      expect(button.textContent).toBe("");
      expect(button.querySelector("svg")).not.toBeNull();
      expect(button.querySelector("span")).toBeNull();
      expect(button.title).toBe(button.getAttribute("aria-label"));
    }
  };
  expectCompact();
  expect(rowAction("Add One to setlist").getAttribute("aria-pressed")).toBe("false");
  expect(rowAction("Remove Two from setlist").getAttribute("aria-pressed")).toBe("true");
  await act(() => rowAction("Add One to setlist").click());
  expect(saved()).toEqual([{ ...first, favorite: true }, second]);
  expect(rowAction("Remove One from setlist").classList.contains("selected")).toBe(true);
  await select("Song collection", "setlist");
  expectCompact();
  expect(host.querySelectorAll(".song-row")).toHaveLength(2);
  await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Move One down"]')!.click());
  expect(saved().map((s) => s.id)).toEqual(["two", "one"]);
  await act(() => rowAction("Remove One from setlist").click());
  expect(saved()).toEqual([second, first]);
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  expect(storage.values.get("playback")).toEqual(playback);
});

it("keeps collection and label filters in the song-list column without a navigation rail or duplicate header controls", async () => {
  history.replaceState(null, "", "/");
  const own: Song = { id: "one", title: "One", artist: "Personal", key: "D", bpm: 72, capo: 3, body: "[D]My words", kind: "original", favorite: false, labels: ["Mine"] };
  const songs = [own, { ...own, id: "two", title: "Two", favorite: true }, { ...own, id: "three", title: "Three", labels: ["Other"] }];
  storage.values.set("songs", songs);
  const playback = { "personal-one": { shift: 2, rate: 90, source: "saved" } };
  storage.values.set("playback", playback);
  await render();
  const workspace = host.querySelector(".workspace")!;
  expect([...workspace.children].map((element) => element.className)).toEqual(["library-pane", "reader-pane"]);
  expect(host.querySelector(".sidebar, .collection-nav, .header-tab")).toBeNull();
  const collection = host.querySelector<HTMLSelectElement>('[aria-label="Song collection"]')!;
  expect(collection.closest(".library-pane")).not.toBeNull();
  expect([...collection.options].map((option) => option.textContent)).toEqual(["My library (3)", "My setlist (1)", "Recently viewed (0)", expect.stringMatching(/^Discover songs \(\d+\)$/)]);
  expect(host.querySelectorAll('[aria-label="Song collection"]')).toHaveLength(1);
  expect(host.querySelectorAll(".library-filters select")).toHaveLength(2);
  await select("Filter songs by label", "Mine");
  expect(host.querySelectorAll(".song-row")).toHaveLength(2);
  await select("Song collection", "setlist");
  expect(host.querySelectorAll(".song-row")).toHaveLength(1);
  expect(host.querySelector(".song-info strong")?.textContent).toBe("Two");
  await select("Song collection", "discover");
  await act(async () => { await import("./Discover"); });
  expect(host.querySelector('[aria-label="Song availability"]')).not.toBeNull();
  expect(host.querySelector('[aria-label="Filter songs by label"]')).toBeNull();
  expect(host.querySelectorAll('[aria-label="Song collection"]')).toHaveLength(1);
  await select("Song collection", "library");
  expect(host.querySelector<HTMLSelectElement>('[aria-label="Filter songs by label"]')!.value).toBe("Mine");
  expect(host.querySelectorAll(".song-row")).toHaveLength(2);
  expect(host.querySelector('[aria-label="Import ChordPro or text"]')).not.toBeNull();
  expect(host.querySelector('[aria-label="Add song manually"]')).not.toBeNull();
  expect(location.pathname).toBe("/");
  expect(storage.values.get("songs")).toEqual(songs);
  expect(storage.values.get("playback")).toEqual(playback);
}, 15000);
