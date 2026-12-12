// @vitest-environment happy-dom
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { newSong, type Song } from "./music";

// Storage is the real SDK's here, so its key rules apply.
const account = vi.hoisted(() => ({ user: null as { id: string } | null }));
vi.mock("@freeappstore/sdk", () => ({ initApp: () => ({ auth: {
  get user() { return account.user; },
  onChange: (listener: (user: { id: string } | null) => void) => { listener(account.user); return () => {}; },
} }) }));
vi.mock("@freeappstore/sdk/ui", () => ({
  Shell: ({ children, headerActions, onNavigate }: { children: ReactNode; headerActions: ReactNode; onNavigate: (href: string) => void }) => <div><button onClick={() => onNavigate("/settings")}>Settings</button>{headerActions}{children}</div>,
  ProfilePage: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock("./pwa", () => ({ pwa: { addBusyGuard: () => () => {} } }));
vi.mock("./fas-capabilities/pwa", () => ({ PWA_ERROR: "pwa-error" }));
vi.mock("./Reader", () => ({ default: ({ song }: { song: Song }) => <article>{song.title}</article> }));
vi.mock("./DesktopSongBridge", () => ({ default: () => null }));

let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
beforeEach(() => {
  vi.resetModules(); vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  localStorage.clear(); account.user = null;
  history.replaceState(null, "", "/");
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); document.body.innerHTML = ""; localStorage.clear(); vi.unstubAllGlobals(); });
async function render() {
  const { default: App } = await import("./App");
  await act(async () => { root.render(<App />); await import("./Reader"); await import("./Settings"); });
}
const button = (name: string) => [...host.querySelectorAll<HTMLButtonElement>("button")].find((item) => item.textContent?.trim() === name)!;
const recentCount = () => host.querySelector<HTMLOptionElement>('option[value="recent"]')?.textContent;

it("keeps a signed-in account's recently viewed songs after a reload", async () => {
  account.user = { id: "gh:123" };
  history.replaceState(null, "", "/song/leonard-cohen-hallelujah");
  await render();
  expect(recentCount()).toBe("Recently viewed (1)");
  await act(() => root.unmount()); vi.resetModules(); root = createRoot(host);
  history.replaceState(null, "", "/");
  await render();
  expect(recentCount()).toBe("Recently viewed (1)");
}, 20000);

it("returns from Settings when the library is empty", async () => {
  localStorage.setItem("fas:chordbook:songs", "[]");
  await render();
  await act(async () => { button("Settings").click(); await import("./Settings"); });
  await act(() => button("Back to songs").click());
  expect(location.pathname).toBe("/");
});

it("opens with a malformed song address instead of crashing", async () => {
  history.replaceState(null, "", "/song/%E0%A4%A");
  localStorage.setItem("fas:chordbook:songs", JSON.stringify([{ ...newSong(), title: "Mine", body: "[C]x" }]));
  await render();
  expect(host.textContent).toContain("Mine");
});
