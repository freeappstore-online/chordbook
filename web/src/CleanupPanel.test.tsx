// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CleanupPanel from "./CleanupPanel";
import { CleanupError, cleanUpSong } from "./ai";
import { LYRIC_FORMAT } from "./lyric-format";
import { fas } from "./App";

vi.mock("./App", () => ({ fas: { auth: { user: { id: "test-account", login: "test" }, onChange: vi.fn() } } }));
vi.mock("@freeappstore/sdk/ui", () => ({ SignInPrompt: () => null }));
vi.mock("./ai", async (original) => ({ ...await original<typeof import("./ai")>(), cleanUpSong: vi.fn() }));
let host: HTMLDivElement, root: Root;
let authChanged: (() => void) | undefined;
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.mocked(cleanUpSong).mockReset();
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
  const render = (chart: string) => root.render(<CleanupPanel onResult={onResult} chart={chart} chartFirst lyricFormat={LYRIC_FORMAT} songIdentity={songIdentity} />);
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
  expect(cleanUpSong).toHaveBeenLastCalledWith("Alpha beta", "{time: 3/4}\n[D] [A]", LYRIC_FORMAT, undefined, undefined, undefined, songIdentity);
  expect(onResult).toHaveBeenCalledWith({ title: "Synthetic", body: "[D]Alpha [A]beta" }, true);
});
