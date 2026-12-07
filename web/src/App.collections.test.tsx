// @vitest-environment happy-dom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Song } from "./music";

const storage = vi.hoisted(() => ({ values: new Map<string, unknown>(), fail: false }));
vi.mock("@freeappstore/sdk", () => ({ initApp: () => ({}) }));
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
const saved = () => storage.values.get("songs") as Song[];

// This reload check includes two cold imports of the full bundled catalog.
// Allow compiler startup headroom when the complete suite runs in parallel.
it("saves a linked preview directly to both collections, removes only setlist membership, and reloads", async () => {
  await render();
  expect(host.querySelector('[aria-label="Save to My library"]')).not.toBeNull();
  await click("Add to My setlist");
  expect(saved()).toHaveLength(1);
  expect(saved()[0].favorite).toBe(true);
  expect(host.textContent).toContain("Added to My setlist and saved to My library.");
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
