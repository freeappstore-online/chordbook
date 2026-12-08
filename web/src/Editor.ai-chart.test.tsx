// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Editor from "./Editor";
import { newSong } from "./music";
import type CleanupPanel from "./CleanupPanel";

let cleanup: Parameters<typeof CleanupPanel>[0];
vi.mock("./CleanupPanel", () => ({ default: (props: Parameters<typeof CleanupPanel>[0]) => { cleanup = props; return null; } }));
afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("uses the selected paste chart without replacing the personal draft until AI returns", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), onChange = vi.fn();
  const song = Object.freeze({ ...newSong(), title: "Selected song", artist: "Selected artist", key: "D", bpm: 60, capo: 3, body: "[D]My personal draft" });
  const context = { key: "D", bpm: 168, body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]source [A]source" };
  try {
    await act(() => root.render(<Editor song={song} aiChart={context} onChange={onChange}
      onSave={() => {}} onClose={() => {}} onDelete={() => {}} existing paste />));
    expect(cleanup!.chart).toBe(context.body);
    expect(cleanup!.chartFirst).toBe(true);
    expect(cleanup!.songIdentity).toEqual({ title: "Selected song", artist: "Selected artist" });
    expect(onChange).not.toHaveBeenCalled();
    await act(() => cleanup!.onResult({ title: "Synthetic", key: "C", body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]one [A]two" }, true));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ key: "D", bpm: 168, capo: 3, kind: "original" }));
    expect(host.querySelector<HTMLInputElement>('input[type="number"]')?.value).toBe("168");
    expect(song.body).toBe("[D]My personal draft");
    const oldRequest = cleanup!.onResult;
    await act(() => root.render(<Editor song={{ ...song, body: "[D]My newer draft" }} aiChart={context} onChange={onChange}
      onSave={() => {}} onClose={() => {}} onDelete={() => {}} existing paste />));
    onChange.mockClear();
    let applied: boolean | void;
    await act(() => { applied = oldRequest({ title: "Synthetic", body: "[D]older reply" }, true); });
    expect(applied!).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  } finally { await act(() => root.unmount()); }
});
