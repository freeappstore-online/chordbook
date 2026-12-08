// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import Editor from "./Editor";
import { newSong } from "./music";

it("keeps manual editing focused on song fields without AI import controls", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host), onSave = vi.fn();
  const song = { ...newSong(), title: "Manual song", body: "[C]Own words" };
  try {
    await act(() => root.render(<Editor song={song} onChange={() => {}} onSave={onSave}
      onClose={() => {}} onDelete={() => {}} existing={false} />));
    expect(host.textContent).toContain("Song title");
    expect(host.textContent).not.toMatch(/Anthropic|clean up|Place chords with AI|Populate result/);
    expect(host.querySelector("#cleanup-text")).toBeNull();
    await act(() => [...host.querySelectorAll<HTMLButtonElement>("button")].find(button => button.textContent?.includes("Save song"))!.click());
    expect(onSave).toHaveBeenCalledWith(song);
  } finally { await act(() => root.unmount()); host.remove(); vi.unstubAllGlobals(); }
});
