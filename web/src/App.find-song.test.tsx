// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getPreference } from "@freeappstore/sdk/persist";

// Find and add (#112) through the real app, dialog, lookup and parser: only
// the network and the account are stood in for. The song is synthetic.
const net = vi.hoisted(() => ({ user: { id: "one", login: "me" } as { id: string; login: string } | null, listeners: new Set<(user: unknown) => void>(), proxy: (async () => new Response()) as (path: string, init?: RequestInit) => Promise<Response> }));
vi.mock("./fas", () => ({ fas: {
  auth: { get user() { return net.user; }, get token() { return net.user ? "token" : null; }, onChange(f: (user: unknown) => void) { net.listeners.add(f); return () => net.listeners.delete(f); } },
  keys: { has: async () => true, manageUrl: () => "#", connect: async () => {} },
  proxy: { fetch: (path: string, init?: RequestInit) => net.proxy(path, init) },
  log: { info() {}, warn() {} },
} }));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions }: { children: React.ReactNode; headerActions: React.ReactNode }) => <div>{headerActions}{children}</div>,
  Profile: () => null, SignInPrompt: () => null, BackupPanel: () => null,
}));
vi.mock("./DesktopSongBridge", () => ({ default: () => null }));
vi.mock("./Reader", () => ({ default: ({ song }: { song: { title: string } }) => <p>Reading {song.title}</p> }));
import App from "./App";

const PAGE = "Capo 3\n[Verse]\nG       C\nGreen lanterns glow";
// "Capo 3 [Verse] G C Green lanterns glow": the lyric is words 5 to 8.
const reply = { title: "Paper Lanterns", artist: "The Synthetics", key: "G", lines: [{ section: "Verse" }, { from: 5, to: 8, chords: [{ at: 5, chord: "G" }, { at: 6, chord: "C" }, { at: 7, chord: "F#m" }] }] };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
let host: HTMLElement, root: Root, task: unknown, created: number;
const saved = () => { const r = getPreference("chordbook", "songs", (v): v is { title: string; artist: string; body: string; capo: number; note?: string }[] => Array.isArray(v)); return r.ok ? r.value?.filter((s) => s.title === "Paper Lanterns") ?? [] : []; };
const button = (name: string) => [...host.querySelectorAll("button")].find((b) => b.getAttribute("aria-label") === name || b.textContent?.trim() === name)!;
const type = (index: number, value: string) => act(async () => {
  const field = host.querySelectorAll<HTMLInputElement>(".find-song input")[index];
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, value);
  field.dispatchEvent(new Event("input", { bubbles: true }));
});
const start = () => act(async () => { root = createRoot(host); root.render(<App />); });
// React work is flushed before each look; a check failing inside act would drop it.
const until = (check: () => void) => vi.waitFor(async () => {
  await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
  check();
}, { timeout: 60_000, interval: 10 });
const openDialog = async () => {
  await act(async () => button("Add with AI").click());
  await until(() => expect(host.querySelector(".find-song")).toBeTruthy());
};
const ask = async () => { await type(0, "paper lanterns"); await type(1, "Synthetics"); await act(async () => button("Find and add").click()); };

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  localStorage.clear(); history.replaceState(null, "", "/");
  net.user = { id: "one", login: "me" }; created = 0;
  task = { status: "completed", result: { text: PAGE }, sources: ["https://www.chords.example/paper"] };
  net.proxy = async (_path, init) => {
    if (init?.method === "POST") { created++; return json({ id: "task_1" }, 202); }
    return json(task);
  };
  vi.stubGlobal("fetch", vi.fn(async () => json({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(reply) }] })));
  host = document.createElement("div"); document.body.append(host);
});
afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });

it("finds a song by name and adds it with the page's chords and capo", async () => {
  await start(); await openDialog(); await ask();
  await until(() => expect(saved()).toHaveLength(1));
  expect(saved()[0]).toMatchObject({ artist: "The Synthetics", capo: 3, note: expect.stringContaining("https://www.chords.example/paper") });
  expect(saved()[0].body).toContain("[G]Green [C]lanterns glow"); // F#m is not on the page.
  expect(host.querySelector(".ai-import-dialog")).toBeNull();
  expect(host.textContent).toContain("Reading Paper Lanterns");
  expect(host.textContent).toContain("Added “Paper Lanterns” with 2 chords from chords.example");
});

it("offers a song that is already here instead of looking for it", async () => {
  await start(); await openDialog();
  await type(0, "Take Me Home, Country Roads"); await type(1, "john denver");
  expect(button("Find and add")).toBeUndefined();
  await act(async () => button("Open it").click());
  expect(host.textContent).toContain("Reading Take Me Home, Country Roads");
  expect(created).toBe(0);
});

it("shows lyrics without chords for review and does not add them by itself", async () => {
  task = { status: "completed", result: { text: "Capo 3 [Verse] x y\nGreen lanterns glow" }, sources: ["https://lyrics.example/paper"] };
  await start(); await openDialog(); await ask();
  await until(() => expect(host.textContent).toContain("Only lyrics were found, without chords"));
  expect(saved()).toHaveLength(0);
  await act(async () => button("Save result").click());
  expect(saved()[0].body).not.toContain("[");
});

it("keeps the typed name when nothing was found", async () => {
  task = { status: "failed", error: "no_source" };
  await start(); await openDialog(); await ask();
  await until(() => expect(host.textContent).toContain("The song was not added."));
  expect([...host.querySelectorAll<HTMLInputElement>(".find-song input")].map((i) => i.value)).toEqual(["paper lanterns", "Synthetics"]);
  expect(saved()).toHaveLength(0);
});

it("resumes the same request after a reload", async () => {
  task = { status: "running" };
  await start(); await openDialog(); await ask();
  await until(() => expect(host.textContent).toContain("looking for the chords"));
  await act(async () => root.unmount());
  task = { status: "completed", result: { text: PAGE }, sources: [] };
  await start(); await openDialog();
  await until(() => expect(saved()).toHaveLength(1));
  expect(created).toBe(1);
});

it("does not add a song found for an account that signed out meanwhile", async () => {
  task = { status: "running" };
  await start(); await openDialog(); await ask();
  await until(() => expect(host.textContent).toContain("looking for the chords"));
  await act(async () => { net.user = { id: "two", login: "other" }; net.listeners.forEach((f) => f(net.user)); });
  task = { status: "completed", result: { text: PAGE }, sources: [] };
  await act(async () => { await new Promise((r) => setTimeout(r, 4000)); });
  expect(saved()).toHaveLength(0);
});

it("suggests songs while the name is typed and fills in both fields", async () => {
  await start(); await openDialog();
  await type(0, "espresso sab");
  await until(() => expect(host.querySelector(".find-song [role=option]")?.textContent).toContain("Sabrina Carpenter"));
  await act(async () => host.querySelector<HTMLElement>(".find-song [role=option]")!.click());
  expect([...host.querySelectorAll<HTMLInputElement>(".find-song input")].map((field) => field.value)).toEqual(["Espresso", "Sabrina Carpenter"]);
  expect(host.querySelector(".find-song [role=listbox]")).toBeNull();
});

it("searches the library, then the catalog, then titles that open Find and add", async () => {
  await start();
  const field = host.querySelector<HTMLInputElement>('[aria-label="Search all songs"]')!;
  const search = (value: string) => act(async () => {
    field.focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const groups = () => [...host.querySelectorAll(".toolbar-search .search-group")].map((group) => group.textContent!.split(" ·")[0]);
  await search("love");
  await until(() => expect(groups()).toEqual(["Your library", "Discover", "Find with AI"]));
  // Already in the catalog: not suggested a second time.
  await search("hey jude beatles");
  await until(() => expect(groups()).toEqual(["Discover"]));
  await search("espresso sabrina");
  await until(() => expect(groups()).toEqual(["Find with AI"]));
  await act(async () => host.querySelector<HTMLElement>(".toolbar-search [role=option]")!.click());
  await until(() => expect(host.querySelector(".find-song")).toBeTruthy());
  expect([...host.querySelectorAll<HTMLInputElement>(".find-song input")].map((input) => input.value)).toEqual(["Espresso", "Sabrina Carpenter"]);
  expect(created).toBe(0);
});
