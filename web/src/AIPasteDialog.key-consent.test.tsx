// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import AIPasteDialog from "./AIPasteDialog";
import { CleanupError, cleanUpSong, manageKeyUrl } from "./ai";
import { chordTimeline } from "./timeline";
import { newSong } from "./song";
import { LYRIC_FORMAT } from "./lyric-format";

const auth = vi.hoisted(() => ({ id: "account-one", callbacks: new Set<(user: { id: string; login: string }) => void>() }));
vi.mock("./fas", () => ({ fas: { auth: {
  get user() { return { id: auth.id, login: auth.id }; },
  onChange(callback: (user: { id: string; login: string }) => void) { auth.callbacks.add(callback); return () => { auth.callbacks.delete(callback); }; },
} } }));
vi.mock("@freeappstore/sdk/ui", () => ({ SignInPrompt: () => null }));
vi.mock("./LookupPanel", () => ({ default: () => null }));
vi.mock("./ai", async (original) => ({ ...await original<typeof import("./ai")>(), cleanUpSong: vi.fn(), manageKeyUrl: vi.fn() }));

const original = Object.freeze({ ...newSong(), title: "Synthetic song", artist: "Test artist", key: "G", bpm: 60, capo: 3, body: "{time: 4/4}\n[G]My saved words" });
const chart = Object.freeze({ key: "D", bpm: 168, lyricFormat: LYRIC_FORMAT, body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]Alpha [A]beta" });
const previous = Object.freeze({ ...original, key: chart.key, bpm: chart.bpm, body: chart.body });
let host: HTMLDivElement, root: Root;
beforeEach(() => {
  auth.id = "account-one"; auth.callbacks.clear();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.mocked(cleanUpSong).mockReset();
  vi.mocked(manageKeyUrl).mockReturnValue("https://keys.example.test/anthropic-consent");
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
const button = (label: string) => [...host.querySelectorAll<HTMLButtonElement>("button")].find(item => item.getAttribute("aria-label") === label || item.textContent === label)!;
const type = (area: HTMLTextAreaElement, value: string) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(area, value);
  area.dispatchEvent(new Event("input", { bubbles: true }));
});
const pasted = () => host.querySelector<HTMLTextAreaElement>("#cleanup-text")!;
type SaveImport = Parameters<typeof AIPasteDialog>[0]["onSave"];
const render = (save: SaveImport) => act(() => root.render(<AIPasteDialog song={original} chart={chart} initialResult={previous} initialOwner="account-one" onSave={save} onClose={() => {}} />));

it("keeps an edited unsaved review and selected standard chart during separate-tab key consent", async () => {
  const save = vi.fn<SaveImport>().mockReturnValue(true);
  await render(save);
  await act(() => button("Edit lyrics at A chord 2").click());
  await type(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!, "corrected beta");
  await act(() => button("Original").click());
  await type(pasted(), "Alpha beta\nGamma delta");
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("no_grant"));
  await act(async () => button("Populate result").click());
  expect(cleanUpSong).toHaveBeenCalledWith("Alpha beta\nGamma delta", chart.body, undefined, undefined, undefined, { title: original.title, artist: original.artist });
  const link = host.querySelector<HTMLAnchorElement>(".field-error a")!;
  expect(link.href).toBe("https://keys.example.test/anthropic-consent");
  expect(link.target).toBe("_blank");
  expect(link.rel).toBe("noopener noreferrer");
  expect(link.textContent).toContain("new tab");
  link.addEventListener("click", event => event.preventDefault());
  await act(() => link.click());
  await act(() => { window.dispatchEvent(new Event("focus")); });
  expect(pasted().value).toBe("Alpha beta\nGamma delta");
  expect(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!.value).toBe("corrected beta");
  expect(host.textContent).toContain("latest request failed");
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(save).not.toHaveBeenCalled();
  await act(() => button("Save previous result").click());
  expect(save).toHaveBeenCalledTimes(1);
  const saved = save.mock.calls[0][0];
  expect(saved).toMatchObject({ key: "D", bpm: 168, capo: 3 });
  expect(chordTimeline(saved.body).map(({ chord, beats, meter }) => ({ chord, beats, meter })))
    .toEqual(chordTimeline(chart.body).map(({ chord, beats, meter }) => ({ chord, beats, meter })));
  expect(saved.body).toContain("corrected beta");
  expect(original.body).toBe("{time: 4/4}\n[G]My saved words");
});

it("keeps both drafts but blocks retry and save if the account changes during consent", async () => {
  const save = vi.fn<SaveImport>().mockReturnValue(true);
  await render(save);
  await act(() => button("Original").click());
  await type(pasted(), "Alpha beta");
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("no_grant"));
  await act(async () => button("Populate result").click());
  expect(host.querySelector(".field-error a")).not.toBeNull();
  await act(() => {
    auth.id = "account-two";
    for (const changed of auth.callbacks) changed({ id: auth.id, login: auth.id });
  });
  await act(() => { window.dispatchEvent(new Event("focus")); });
  expect(pasted().value).toBe("Alpha beta");
  expect(host.querySelector(".field-error a")).toBeNull();
  expect(host.textContent).toContain("result belongs to the previous account");
  expect(button("Populate result").disabled).toBe(true);
  expect(button("Save previous result").disabled).toBe(true);
  await act(() => button("Populate result").click());
  await act(() => button("Save previous result").click());
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(save).not.toHaveBeenCalled();
});
