// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CleanupPanel from "./CleanupPanel";
import { CleanupError, cleanUpSong, manageKeyUrl } from "./ai";
import { fas } from "./App";

vi.mock("./App", () => ({ fas: { auth: { user: { id: "test-account", login: "test" }, onChange: vi.fn() } } }));
vi.mock("@freeappstore/sdk/ui", () => ({ SignInPrompt: () => null }));
vi.mock("./ai", async (original) => ({ ...await original<typeof import("./ai")>(), cleanUpSong: vi.fn(), manageKeyUrl: vi.fn() }));
const settingsUrl = "https://keys.example.test/anthropic-consent";
let host: HTMLDivElement, root: Root;
let authChanged: (() => void) | undefined;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.mocked(cleanUpSong).mockReset();
  vi.mocked(manageKeyUrl).mockReturnValue(settingsUrl);
  vi.mocked(fas.auth.onChange).mockImplementation(callback => {
    authChanged = () => callback(fas.auth.user);
    return () => { authChanged = undefined; };
  });
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});

it("does not carry a previous account's refused request into a new sign-in", async () => {
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("provider_content_filter"));
  await act(() => root.render(<CleanupPanel onResult={() => {}} open />));
  await input("Alpha beta");
  await act(async () => action().click());
  expect(action().disabled).toBe(true);
  await act(() => authChanged!());
  expect(action().disabled).toBe(false);
  expect(area().value).toBe("Alpha beta");
  expect(host.textContent).not.toContain("The AI provider declined this request");
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
});
afterEach(async () => {
  await act(() => root.unmount()); host.remove(); vi.unstubAllGlobals();
});
const area = () => host.querySelector<HTMLTextAreaElement>("textarea")!;
const action = () => [...host.querySelectorAll<HTMLButtonElement>("button")].find(button => /Clean up with AI|Place chords with AI/.test(button.textContent ?? ""))!;
const input = async (text: string) => {
  await act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(area(), text);
    area().dispatchEvent(new Event("input", { bubbles: true }));
  });
};

it.each([
  ["no_grant", "Review key access"],
  ["no_key", "Add a key"],
  ["bad_key", "Manage keys"],
] as const)("recovers from %s through separate key settings while keeping the pasted arrangement", async (kind, label) => {
  const original = "Lyrics\nAlpha beta\nSource: Test Archive";
  const chart = "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]Alpha [A]beta";
  const identity = { title: "Synthetic title", artist: "Test Artist" };
  const result = { title: "Synthetic title", body: chart };
  const onResult = vi.fn();
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError(kind));
  await act(() => root.render(<CleanupPanel onResult={onResult} chart={chart} chartFirst songIdentity={identity} open />));
  await input(original);
  await act(async () => action().click());
  const link = host.querySelector<HTMLAnchorElement>(".field-error a")!;
  expect(link.textContent).toContain(`${label} (new tab)`);
  expect(link.href).toBe(settingsUrl);
  expect(link.target).toBe("_blank");
  expect(link.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
  expect(host.textContent).toContain("Signed in as test.");
  expect(host.textContent).not.toContain("Only the app owner");
  expect(host.textContent).toContain("No lyrics were imported.");
  const keepHere = (event: Event) => event.preventDefault();
  link.addEventListener("click", keepHere); // The fixture does not navigate to a real key page.
  await act(() => link.click());
  await act(() => { window.dispatchEvent(new Event("focus")); });
  expect(area().value).toBe(original);
  expect(host.querySelector<HTMLInputElement>('input[type="checkbox"]')!.checked).toBe(true);
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(onResult).not.toHaveBeenCalled();
  vi.mocked(cleanUpSong).mockResolvedValueOnce(result);
  await act(async () => action().click());
  expect(cleanUpSong).toHaveBeenLastCalledWith(original, chart, undefined, undefined, undefined, identity);
  expect(onResult).toHaveBeenCalledWith(result, true);
});

it("keeps denied or revoked consent actionable and spends only on explicit retry", async () => {
  const onResult = vi.fn();
  vi.mocked(cleanUpSong).mockRejectedValue(new CleanupError("no_grant"));
  await act(() => root.render(<CleanupPanel onResult={onResult} open />));
  await input("Alpha beta");
  await act(async () => action().click());
  await act(() => { window.dispatchEvent(new Event("focus")); });
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(host.textContent).toContain("Give Chordbook permission");
  await act(async () => action().click());
  expect(cleanUpSong).toHaveBeenCalledTimes(2);
  expect(area().value).toBe("Alpha beta");
  expect(host.querySelector<HTMLAnchorElement>(".field-error a")!.href).toBe(settingsUrl);
  expect(onResult).not.toHaveBeenCalled();
});

it("clears the old consent error after an account change without submitting the retained text", async () => {
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("no_grant"));
  await act(() => root.render(<CleanupPanel onResult={() => {}} open />));
  await input("Alpha beta");
  await act(async () => action().click());
  expect(host.querySelector("a")).not.toBeNull();
  await act(() => authChanged!());
  expect(host.querySelector("a")).toBeNull();
  expect(host.textContent).not.toContain("Give Chordbook permission");
  expect(area().value).toBe("Alpha beta");
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
});

it("keeps refused pasted text and blocks duplicate submission while a modified legitimate request can run", async () => {
  const original = "Lyrics\nAlpha beta\nSource: Test Archive";
  const onResult = vi.fn();
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("provider_content_filter"));
  await act(() => root.render(<CleanupPanel onResult={onResult} open />));
  await input(original);
  expect(action().disabled).toBe(false);
  await act(async () => action().click());
  expect(area().value).toBe(original);
  expect(host.textContent).toContain("The AI provider declined this request");
  expect(host.textContent).not.toMatch(/try again|another model|retry/i);
  expect(action().disabled).toBe(true);
  await act(() => action().click());
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(onResult).not.toHaveBeenCalled();
  await input("Alpha beta\nGamma delta");
  expect(action().disabled).toBe(false);
  expect(host.textContent).not.toContain("The AI provider declined this request");
  vi.mocked(cleanUpSong).mockResolvedValueOnce({ title: "Synthetic", body: "[C]Alpha [G]beta" });
  await act(async () => action().click());
  expect(cleanUpSong).toHaveBeenCalledTimes(2);
  expect(onResult).toHaveBeenCalledWith({ title: "Synthetic", body: "[C]Alpha [G]beta" }, false);
});

it("allows a new selected arrangement without resubmitting the refused context", async () => {
  const onResult = vi.fn(), songIdentity = { title: "Synthetic", artist: "Test Artist" };
  vi.mocked(cleanUpSong).mockRejectedValueOnce(new CleanupError("provider_content_filter"));
  const render = (chart: string) => root.render(<CleanupPanel onResult={onResult} chart={chart} chartFirst songIdentity={songIdentity} />);
  await act(() => render("{time: 4/4}\n[C] [G]"));
  await input("Alpha beta");
  await act(async () => action().click());
  expect(action().disabled).toBe(true);
  expect(area().value).toBe("Alpha beta");
  await act(() => render("{time: 3/4}\n[D] [A]"));
  expect(action().disabled).toBe(false);
  expect(area().value).toBe("Alpha beta");
  vi.mocked(cleanUpSong).mockResolvedValueOnce({ title: "Synthetic", body: "[D]Alpha [A]beta" });
  await act(async () => action().click());
  expect(cleanUpSong).toHaveBeenLastCalledWith("Alpha beta", "{time: 3/4}\n[D] [A]", undefined, undefined, undefined, songIdentity);
  expect(onResult).toHaveBeenCalledWith({ title: "Synthetic", body: "[D]Alpha [A]beta" }, true);
});

it("parses text copied by the agent once, straight away, as if it had been pasted", async () => {
  const chart = "{time: 4/4}\n[C]Alpha [G]beta";
  const result = { title: "Synthetic", body: chart };
  const onResult = vi.fn();
  const onDirtyChange = vi.fn();
  vi.mocked(cleanUpSong).mockResolvedValueOnce(result);
  await act(async () => root.render(<CleanupPanel onResult={onResult} chart={chart} chartFirst initialText="Copied page text" onDirtyChange={onDirtyChange} open />));
  expect(area().value).toBe("Copied page text");
  expect(onDirtyChange).toHaveBeenCalledWith(true);
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
  expect(cleanUpSong).toHaveBeenLastCalledWith("Copied page text", chart, undefined, undefined, undefined, undefined);
  expect(onResult).toHaveBeenCalledWith(result, true);
  await act(() => root.render(<CleanupPanel onResult={onResult} chart={chart} chartFirst initialText="Copied page text" onDirtyChange={onDirtyChange} open />));
  expect(cleanUpSong).toHaveBeenCalledTimes(1);
});

it("suggests lyric sites for the selected song, opening in a new tab", async () => {
  await act(() => root.render(<CleanupPanel onResult={() => {}} songIdentity={{ title: "Let It Be", artist: "The Beatles" }} open />));
  const links = [...host.querySelectorAll<HTMLAnchorElement>("a")];
  expect(links.map(link => link.textContent)).toEqual(["thebeatles.com", "AZLyrics", "Songfacts", "Musixmatch", "Lyrics.com", "Ultimate Guitar (chords)", "Chordify", "E-Chords", "Songsterr", "Chordie", "Web search"]);
  expect(links[1].href).toBe("https://www.azlyrics.com/lyrics/beatles/letitbe.html");
  for (const link of links) {
    expect(link.target).toBe("_blank");
    expect(link.rel.split(" ")).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
  }
  expect(cleanUpSong).not.toHaveBeenCalled();
});

it("suggests no sites for a song without a title", async () => {
  await act(() => root.render(<CleanupPanel onResult={() => {}} songIdentity={{ title: " " }} open />));
  expect(host.querySelectorAll("a")).toHaveLength(0);
});
