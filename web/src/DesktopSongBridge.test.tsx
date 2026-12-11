// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import DesktopSongBridge from "./DesktopSongBridge";
import { newSong } from "./music";

const mocks = vi.hoisted(() => ({ value: undefined as unknown, watch: undefined as (() => void) | undefined,
  close: vi.fn(), exposeTools: vi.fn(), failed: false }));
vi.mock("@freeappstore/sdk/persist", () => ({
  getPreference: () => ({ ok: true, value: mocks.value }),
  setPreference: (_app: string, _key: string, value: unknown) => { if (mocks.failed) return { ok: false }; mocks.value = value; return { ok: true }; },
  watchPreference: (_app: string, _key: string, callback: () => void) => { mocks.watch = callback; return () => { mocks.watch = undefined; }; },
}));
vi.mock("@freeappstore/sdk/bridge", () => ({ exposeTools: mocks.exposeTools }));
const remote = vi.hoisted(() => ({ user: { id: "gh:1", login: "me" } as { id: string; login: string } | null, listener: undefined as ((user: unknown) => void) | undefined,
  stop: vi.fn(), expose: vi.fn() }));
vi.mock("./App", () => ({ fas: {
  auth: { get user() { return remote.user; }, onChange: (listener: (user: unknown) => void) => { remote.listener = listener; return () => { remote.listener = undefined; }; } },
  runtime: { expose: remote.expose },
} }));
let root: Root, host: HTMLElement, slot: HTMLElement;
const song = { ...newSong(), id: "personal-copy", title: "Synthetic", body: "[D]Private words" };
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  mocks.value = undefined; mocks.failed = false; mocks.close.mockReset(); mocks.exposeTools.mockReset();
  mocks.exposeTools.mockImplementation(() => ({ status: "connected", close: mocks.close }));
  remote.user = { id: "gh:1", login: "me" }; remote.stop.mockReset(); remote.expose.mockReset();
  remote.expose.mockImplementation(() => ({ status: "open", error: null, stop: remote.stop }));
  host = document.createElement("div"); slot = document.createElement("div"); document.body.append(host, slot); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); host.remove(); slot.remove(); vi.unstubAllGlobals(); });
const show = async (next = song, target: HTMLElement | null = slot) => {
  await act(async () => { root.render(<DesktopSongBridge snapshot={{ songs: [next], selected: next, playback: {} }} settingsSlot={target} />); });
};
const toggle = () => slot.querySelector<HTMLInputElement>('input[type="checkbox"]')!;

it("defaults to no connection or exposed data until the local user opts in", async () => {
  await show();
  expect(toggle().checked).toBe(false);
  expect(mocks.exposeTools).not.toHaveBeenCalled();
  expect(slot.textContent).toContain("Other devices and browsers have separate libraries");
  expect(slot.textContent).not.toContain("Private words");
  await act(async () => toggle().click());
  expect(mocks.value).toBe(true);
  expect(mocks.exposeTools).toHaveBeenCalledTimes(1);
  expect(mocks.exposeTools.mock.calls[0][0]).toMatchObject({ enabled: true, appId: "chordbook" });
  expect(slot.textContent).toContain("Connected to FreeAppStore Desktop");
});

it("keeps the bridge current outside settings and closes immediately on opt-out or unmount", async () => {
  mocks.value = true;
  await show();
  const options = mocks.exposeTools.mock.calls[0][0];
  const read = options.tools.find((tool: { name: string }) => tool.name === "read_song");
  await show({ ...song, body: "[D]Changed local copy" }, null);
  expect(read.handler({ id: song.id })).toMatchObject({ body: { text: "[D]Changed local copy" } });
  expect(mocks.exposeTools).toHaveBeenCalledTimes(1);
  await show();
  await act(async () => toggle().click());
  expect(mocks.close).toHaveBeenCalledTimes(1);
  expect(mocks.value).toBe(false);
  expect(slot.textContent).toContain("Off");
  await act(async () => toggle().click());
  expect(mocks.exposeTools).toHaveBeenCalledTimes(2);
  await act(() => root.unmount());
  expect(mocks.close).toHaveBeenCalledTimes(2);
  root = createRoot(host);
});

it("honors another tab turning access off and reports a failed preference write without claiming it was remembered", async () => {
  mocks.value = true; await show();
  mocks.value = false;
  await act(() => mocks.watch!());
  expect(mocks.close).toHaveBeenCalledTimes(1);
  expect(toggle().checked).toBe(false);
  mocks.failed = true;
  await act(async () => toggle().click());
  expect(toggle().checked).toBe(true);
  expect(slot.textContent).toContain("could not be remembered");
});

const button = (name: string) => [...slot.querySelectorAll("button")].find(item => item.textContent === name);

it("connects remote AI only when asked, with read-only tools, and stops it on request, account change and unmount", async () => {
  await show();
  expect(remote.expose).not.toHaveBeenCalled();
  await act(async () => button("Connect remote AI")!.click());
  expect(remote.expose).toHaveBeenCalledTimes(1);
  const { tools } = remote.expose.mock.calls[0][0];
  expect(tools.map((tool: { name: string }) => tool.name)).toEqual(["list_songs", "read_song"]);
  expect(tools.every((tool: { readOnly: boolean; destructive: boolean }) => tool.readOnly && !tool.destructive)).toBe(true);
  expect(slot.textContent).toContain("Connected: your AI assistant can read songs in this tab");
  await act(async () => button("Stop remote AI")!.click());
  expect(remote.stop).toHaveBeenCalledTimes(1);
  await act(async () => button("Connect remote AI")!.click());
  await act(async () => remote.listener!({ id: "gh:2", login: "other" }));
  expect(remote.stop).toHaveBeenCalledTimes(2);
  expect(button("Connect remote AI")).toBeTruthy();
  await act(async () => button("Connect remote AI")!.click());
  await act(() => root.unmount());
  expect(remote.stop).toHaveBeenCalledTimes(3);
  root = createRoot(host);
});

it("needs a signed-in account for remote AI and explains a refused connection", async () => {
  remote.user = null;
  await show();
  expect(button("Connect remote AI")!.disabled).toBe(true);
  expect(slot.textContent).toContain("Sign in to connect remote AI");
  remote.user = { id: "gh:1", login: "me" };
  await act(async () => remote.listener!(remote.user));
  remote.expose.mockImplementation(({ onStatus }: { onStatus: (status: string) => void }) => {
    const session = { status: "connecting", error: { code: "daily_activation_limit" }, stop: remote.stop };
    queueMicrotask(() => onStatus("error"));
    return session;
  });
  await act(async () => button("Connect remote AI")!.click());
  expect(slot.textContent).toContain("Today's remote AI connections are used up");
});
