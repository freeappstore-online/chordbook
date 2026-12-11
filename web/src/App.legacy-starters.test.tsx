// @vitest-environment happy-dom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { Song } from "./music";

const storage = vi.hoisted(() => ({ values: new Map<string, unknown>() }));
vi.mock("@freeappstore/sdk", () => ({ initApp: () => ({ auth: { user: null, onChange: () => () => {} } }) }));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions }: { children: ReactNode; headerActions: ReactNode }) => <div>{headerActions}{children}</div>,
  ProfilePage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock("@freeappstore/sdk/persist", () => ({
  getPreference: (_app: string, key: string) => ({ ok: true, value: structuredClone(storage.values.get(key)) }),
  setPreference: (_app: string, key: string, value: unknown) => { storage.values.set(key, structuredClone(value)); return { ok: true }; },
  watchPreference: () => () => {}, preferenceKey: (_app: string, key: string) => ({ ok: true, value: key }),
}));
vi.mock("./pwa", () => ({ pwa: { addBusyGuard: () => () => {} } }));
vi.mock("./fas-capabilities/pwa", () => ({ PWA_ERROR: "pwa-error" }));
vi.mock("./agent", () => ({ takeConnectResult: () => undefined, applyLookup: (song: Song) => song }));
vi.mock("./LookupPanel", () => ({ default: () => null }));

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
beforeEach(() => {
  vi.resetModules(); vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true); storage.values.clear();
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); document.body.innerHTML = ""; vi.useRealTimers(); vi.unstubAllGlobals(); });
async function render() {
  const { default: App } = await import("./App");
  await act(async () => { root.render(<App />); await import("./Reader"); });
}
async function source(name: string) {
  await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
  const button = [...host.querySelectorAll<HTMLButtonElement>(".source-choice button")].find((b) => b.textContent === name)!;
  expect(button).toBeDefined(); await act(() => button.click());
}

it.each(["the-beatles-hey-jude", "john-denver-take-me-home-country-roads"])("opens %s's saved legacy palette as a full catalog chart from its URL and library row", async (slug) => {
  const { catalogBySlug } = await import("./catalog");
  const { popularStarter } = await import("./library");
  const own = { ...popularStarter(catalogBySlug(slug)!.starter!), id: "imported-old", key: "E", bpm: 72, capo: 4,
    favorite: true, labels: ["Personal"] };
  const playback = { [slug]: { shift: 2, rate: 90 } };
  storage.values.set("songs", [own]); storage.values.set("playback", playback);
  history.replaceState(null, "", `/song/${slug}`);
  await render();
  const sheet = () => host.querySelector(".sheet-scroll")!;
  const expectFull = () => {
    expect(sheet().textContent).not.toContain("Chord practice");
    expect(sheet().querySelectorAll(".chord-name").length).toBeGreaterThan(40);
    expect(sheet().querySelector(".chord-name > span")?.textContent).toBe("F#");
    expect(sheet().querySelector(".chord-name")?.querySelectorAll("i")).toHaveLength(4);
    expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("65");
  };
  expectFull();
  expect(storage.values.get("songs")).toEqual([own]);
  expect(storage.values.get("playback")).toEqual(playback);
  // Start at the second occurrence, including Country Roads' repeated G bar.
  vi.useFakeTimers();
  await act(() => sheet().querySelectorAll<HTMLButtonElement>(".chord-name")[1].click());
  expect(sheet().querySelectorAll(".chord-name")[0].classList.contains("active")).toBe(false);
  expect(sheet().querySelectorAll(".chord-name")[1].classList.contains("active")).toBe(true);
  expect(sheet().querySelectorAll(".chord-name.active i.filled")).toHaveLength(1);
  await act(() => vi.advanceTimersByTime(927));
  expect(sheet().querySelectorAll(".chord-name.active i.filled")).toHaveLength(2);
  // Source changes preserve transpose/rate and never modify the stored palette.
  await source("My saved lyrics");
  vi.useRealTimers();
  expect(sheet().textContent).toContain("Chord practice");
  expect(sheet().querySelectorAll(".chord-name")).toHaveLength(4);
  await source("Chord chart"); expectFull();
  expect(storage.values.get("playback")).toEqual({ [slug]: { shift: 2, rate: 90, source: "beats" } });
  await act(() => host.querySelector<HTMLButtonElement>(".song-select")!.click()); expectFull();
  expect(location.pathname).toBe(`/song/${slug}`);
  expect(storage.values.get("songs")).toEqual([own]);
  // Reload honors the explicit personal-source choice too.
  await source("My saved lyrics");
  await act(() => root.unmount()); vi.resetModules(); root = createRoot(host); await render();
  expect(sheet().textContent).toContain("Chord practice");
  expect(storage.values.get("songs")).toEqual([own]);
}, 15000);

it.each(["the-beatles-hey-jude", "john-denver-take-me-home-country-roads"])("keeps %s's customized personal lyrics and settings at its public URL", async (slug) => {
  const { catalogBySlug } = await import("./catalog");
  const { popularStarter } = await import("./library");
  const own = { ...popularStarter(catalogBySlug(slug)!.starter!), id: "custom-import", key: "D", bpm: 72, capo: 4,
    body: "{time: 3/4}\n[D]My personal words", favorite: true, labels: ["Personal"] };
  const playback = { [slug]: { shift: 2, rate: 90, source: "saved" } };
  storage.values.set("songs", [own]); storage.values.set("playback", playback);
  history.replaceState(null, "", `/song/${slug}`); await render();
  expect(host.querySelector(".sheet-scroll")?.textContent).toContain("My personal words");
  expect(host.querySelector(".chord-name > span")?.textContent).toBe("E");
  expect(host.querySelector(".chord-name")?.querySelectorAll("i")).toHaveLength(3);
  expect(host.querySelector(".tempo-readout strong")?.textContent).toBe("65");
  expect(storage.values.get("songs")).toEqual([own]); expect(storage.values.get("playback")).toEqual(playback);
}, 15000);
