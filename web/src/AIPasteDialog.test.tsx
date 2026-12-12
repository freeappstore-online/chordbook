// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import AIPasteDialog from "./AIPasteDialog";
import type CleanupPanel from "./CleanupPanel";
import type LookupPanel from "./LookupPanel";
import { chordTimeline } from "./timeline";
import { newSong } from "./song";

const auth = vi.hoisted(() => ({ id: null as string | null, changed: undefined as ((user: { id: string } | null) => void) | undefined }));
vi.mock("./fas", () => ({ fas: { auth: {
  get user() { return auth.id ? { id: auth.id } : null; },
  onChange(callback: (user: { id: string } | null) => void) { auth.changed = callback; return () => { auth.changed = undefined; }; },
} } }));
let cleanup: Parameters<typeof CleanupPanel>[0];
vi.mock("./CleanupPanel", () => ({ default: (props: Parameters<typeof CleanupPanel>[0]) => { cleanup = props; return <textarea aria-label="Original song text" />; } }));
let lookup: Parameters<typeof LookupPanel>[0] | undefined;
vi.mock("./LookupPanel", () => ({ default: (props: Parameters<typeof LookupPanel>[0]) => { lookup = props; return <button type="button">Get lyrics from my agent</button>; } }));
let host: HTMLDivElement, root: Root;
const original = Object.freeze({ ...newSong(), title: "Synthetic song", artist: "Test artist", key: "D", bpm: 60, capo: 3, body: "[D]My saved words" });
const chart = { key: "D", bpm: 168, body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]cue [A]cue" };
const result = { ...original, body: "{time: 4/4}\n{section: Verse}\n{beats: 4,4}\n[C]one two [G]three four", key: "C" };
const action = (name: string) => [...host.querySelectorAll<HTMLButtonElement>("button")].find(button => button.getAttribute("aria-label") === name || button.textContent === name)!;
const show = (props: Partial<Parameters<typeof AIPasteDialog>[0]> = {}) => act(() => root.render(<AIPasteDialog song={original} onSave={() => true} onClose={() => {}} {...props} />));
const type = async (area: HTMLTextAreaElement, value: string) => act(() => {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(area, value);
  area.dispatchEvent(new Event("input", { bubbles: true }));
});
beforeEach(() => {
  auth.id = null; auth.changed = undefined; lookup = undefined;
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => { await act(() => root.unmount()); host.remove(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

it("separates AI input and natural result preview from manual metadata controls, saving only on request", async () => {
  const save = vi.fn().mockReturnValue(true);
  await show({ chart, onSave: save });
  expect(cleanup.standalone).toBe(true);
  expect(cleanup.chart).toBe(chart.body);
  expect(cleanup.songIdentity).toEqual({ title: original.title, artist: original.artist });
  expect(host.querySelectorAll(".ai-import-scroll")).toHaveLength(1);
  expect(host.querySelectorAll(".ai-import-pane")).toHaveLength(2);
  expect(host.querySelector(".editor-fields")).toBeNull();
  expect(host.querySelector(".section-palette")).toBeNull();
  expect(action("Save result").disabled).toBe(true);
  await act(() => cleanup.onResult({ title: "Ignored metadata", key: "C", body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]one [A]two" }, true));
  expect(save).not.toHaveBeenCalled();
  expect(host.querySelectorAll(".ai-result-sheet .chord-name")).toHaveLength(2);
  await act(() => action("Save result").click());
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ title: original.title, artist: original.artist, key: "D", bpm: 168, capo: 3, kind: "original" }), null, false);
  expect(original.body).toBe("[D]My saved words");
});

it("parses lyrics the agent copied as pasted text and keeps where they came from on the saved song", async () => {
  const save = vi.fn().mockReturnValue(true);
  const note = "Lyrics copied by your agent from: https://lyrics.example/song";
  await show({ chart, initialText: "Copied page text", note, onSave: save });
  expect(cleanup.initialText).toBe("Copied page text");
  expect(cleanup.chart).toBe(chart.body);
  expect(host.textContent).toContain(note);
  await act(() => cleanup.onResult({ title: "Synthetic", body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]one [A]two" }, true));
  await act(() => action("Save result").click());
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ note, kind: "original", key: "D", bpm: 168 }), null, false);
});

it("names the chords whose words need checking and opens them (#110)", async () => {
  await show({ chart });
  const body = "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]one [A]two";
  await act(() => cleanup.onResult({ title: "Synthetic", body, check: [1] }, true));
  expect(host.textContent).toContain("Check the words at chord 2.");
  await act(() => action("chord 2").click());
  expect(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')?.value).toBe("two");
  await act(() => cleanup.onResult({ title: "Synthetic", body }, true));
  expect(host.textContent).not.toContain("Check the words at");
});

it("asks your agent from the same pop-up and populates the copied text there (#100)", async () => {
  const save = vi.fn().mockReturnValue(true);
  await show({ chart, onSave: save });
  expect(lookup?.song).toBe(original);
  expect(lookup?.chart).toBe(chart);
  const before = cleanup;
  let applied: unknown;
  await act(() => { applied = lookup!.onResult({ text: "Copied page text", sources: ["https://lyrics.example/song"] }); });
  expect(applied).toBe(true);
  expect(cleanup).not.toBe(before);
  expect(cleanup.initialText).toBe("Copied page text");
  expect(host.textContent).toContain("https://lyrics.example/song");
  await act(() => cleanup.onResult({ title: "Synthetic", body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]one [A]two" }, true));
  await act(() => action("Save result").click());
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ note: expect.stringContaining("https://lyrics.example/song") }), null, false);
});

it("offers the agent only for a song with a title", async () => {
  await show({ song: { ...original, title: "" } });
  expect(lookup).toBeUndefined();
});

it("edits one occurrence in place and moves words/lines with undo while preserving the complete clock", async () => {
  const save = vi.fn().mockReturnValue(true);
  await show({ initialResult: result, onSave: save });
  await act(() => action("Edit lyrics at G chord 2").click());
  expect(host.querySelectorAll(".ai-result-sheet textarea")).toHaveLength(1);
  let area = host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!;
  expect(area.value.trim()).toBe("three four");
  await act(() => action("Move first word to previous chord").click());
  area = host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!;
  expect(area.value.trim()).toBe("four");
  expect(host.querySelector(".ai-import-result")?.textContent).toContain("one two three");
  await act(() => action("Undo correction").click());
  expect(area.value.trim()).toBe("three four");
  await act(() => action("Redo correction").click());
  expect(area.value.trim()).toBe("four");
  await act(() => action("Undo correction").click());
  await type(area, "three\nfour");
  await act(() => action("Move first line to previous chord").click());
  expect(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!.value.trim()).toBe("four");
  await act(() => action("Save result").click());
  const saved = save.mock.calls[0][0];
  expect(chordTimeline(saved.body).map(({ chord, beats, meter, barBeat }) => ({ chord, beats, meter, barBeat })))
    .toEqual(chordTimeline(result.body).map(({ chord, beats, meter, barBeat }) => ({ chord, beats, meter, barBeat })));
  expect(saved.body.replace(/\{[^}]*\}|\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim()).toBe("one two three four");
});

it("keeps an unsuccessful save open and allows retry without losing corrections", async () => {
  const save = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true), close = vi.fn();
  await show({ initialResult: result, onSave: save, onClose: close });
  await act(() => action("Save result").click());
  expect(host.textContent).toContain("result could not be saved");
  expect(action("Save result").disabled).toBe(false);
  expect(host.querySelectorAll(".chord-name")).toHaveLength(2);
  expect(close).not.toHaveBeenCalled();
  await act(() => action("Save result").click());
  expect(save).toHaveBeenCalledTimes(2);
});

it("marks retained previews honestly after source changes or failed requests", async () => {
  await show();
  await act(() => cleanup.onResult(result, false));
  await act(() => cleanup.onRequestChange?.());
  expect(host.textContent).toContain("preview is from the earlier text");
  expect(action("Save previous result")).toBeTruthy();
  await act(() => cleanup.onFailure?.());
  expect(host.textContent).toContain("latest request failed");
  expect(host.textContent).toContain("nothing was saved");
  expect(host.querySelectorAll(".chord-name")).toHaveLength(2);
});

it("rejects a late AI reply after the result or selected source was edited", async () => {
  await show({ initialResult: result });
  const late = cleanup.onResult;
  await act(() => action("Edit lyrics at G chord 2").click());
  await type(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!, "edited words");
  let accepted: boolean | void;
  await act(() => { accepted = late({ title: "Synthetic", body: "[C]Old reply" }, false); });
  expect(accepted!).toBe(false);
  expect(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!.value).toBe("edited words");
  const oldSource = cleanup.onResult;
  await show({ song: { ...original, body: "[D]Newer personal source" }, initialResult: result });
  await act(() => { accepted = oldSource({ title: "Synthetic", body: "[C]Old reply" }, false); });
  expect(accepted!).toBe(false);
});


it("keeps invalid musical markup out of lyric edits and focuses the selected occurrence", async () => {
  await show({ initialResult: result });
  await act(() => action("Edit lyrics at G chord 2").click());
  const area = host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!;
  expect(document.activeElement).toBe(area);
  await type(area, "[Am]changed music");
  expect(area.value).toBe("[Am]changed music");
  expect(host.textContent).toContain("Edit lyrics only");
  expect(action("Save result").disabled).toBe(true);
  expect(host.querySelectorAll(".chord-name")).toHaveLength(2);
  await type(area, "corrected words");
  expect(action("Save result").disabled).toBe(false);
  expect(document.body.style.overflow).toBe("hidden");
});

it("keeps an account-owned preview but prevents saving it after switching accounts", async () => {
  const save = vi.fn().mockReturnValue(true);
  auth.id = "first-account";
  await show({ initialResult: result, initialOwner: "first-account", onSave: save });
  await act(() => { auth.id = "next-account"; auth.changed?.({ id: auth.id }); });
  expect(action("Save result").disabled).toBe(true);
  expect(host.textContent).toContain("belongs to the previous account");
  expect(host.querySelectorAll(".ai-import-result .chord-name")).toHaveLength(2);
  await act(() => action("Save result").click());
  expect(save).not.toHaveBeenCalled();
});

it("checks the live principal before save even before an auth change notification arrives", async () => {
  const save = vi.fn().mockReturnValue(true);
  auth.id = "first-account";
  await show({ initialResult: result, initialOwner: "first-account", onSave: save });
  auth.id = "next-account";
  await act(() => action("Save result").click());
  expect(host.textContent).toContain("result was not saved");
  expect(save).not.toHaveBeenCalled();
});

it("binds a result after a guest signs in rather than binding the empty workspace to the guest", async () => {
  const save = vi.fn().mockReturnValue(true), owner = vi.fn();
  await show({ onSave: save, onOwner: owner });
  await act(() => { auth.id = "signed-in-account"; auth.changed?.({ id: auth.id }); });
  await act(() => cleanup.onBusyChange?.(true));
  await act(() => cleanup.onResult(result, false));
  await act(() => cleanup.onBusyChange?.(false));
  expect(owner).toHaveBeenCalledWith("signed-in-account");
  expect(action("Save result").disabled).toBe(false);
  await act(() => action("Save result").click());
  expect(save).toHaveBeenCalledWith(expect.objectContaining({ body: result.body }), "signed-in-account", false);
});

it("discards a late paste result from the request's previous account", async () => {
  auth.id = "first-account";
  await show();
  await act(() => cleanup.onBusyChange?.(true));
  const oldResult = cleanup.onResult;
  await act(() => { auth.id = "next-account"; auth.changed?.({ id: auth.id }); });
  let accepted: boolean | void;
  await act(() => { accepted = oldResult(result, false); });
  expect(accepted!).toBe(false);
  expect(action("Save result").disabled).toBe(true);
  expect(host.textContent).toContain("reply was discarded");
});

it("cannot populate under a new account and use undo to save the previous account's history", async () => {
  const save = vi.fn().mockReturnValue(true), owner = vi.fn();
  auth.id = "first-account";
  await show({ initialResult: result, initialOwner: "first-account", onSave: save, onOwner: owner });
  await act(() => action("Edit lyrics at G chord 2").click());
  await type(host.querySelector<HTMLTextAreaElement>('[aria-label="Lyrics at chord 2"]')!, "first account edits");
  await act(() => { auth.id = "next-account"; auth.changed?.({ id: auth.id }); });
  expect(cleanup.disabled).toBe(true);
  let allowed: boolean | undefined, accepted: boolean | void;
  await act(() => { allowed = cleanup.beforeRun?.(); });
  expect(allowed).toBe(false);
  await act(() => { accepted = cleanup.onResult({ ...result, body: "[C]New account result" }, false); });
  expect(accepted!).toBe(false);
  expect(owner).not.toHaveBeenCalled();
  await act(() => action("Undo correction").click());
  expect(action("Save result").disabled).toBe(true);
  await act(() => action("Save result").click());
  expect(save).not.toHaveBeenCalled();
});
