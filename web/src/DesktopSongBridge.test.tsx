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
let root: Root, host: HTMLElement, slot: HTMLElement;
const song = { ...newSong(), id: "personal-copy", title: "Synthetic", body: "[D]Private words" };
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  mocks.value = undefined; mocks.failed = false; mocks.close.mockReset(); mocks.exposeTools.mockReset();
  mocks.exposeTools.mockImplementation(() => ({ status: "connected", close: mocks.close }));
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
