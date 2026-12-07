// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Reader from "./Reader";
import { DEFAULT_PREFS } from "./Settings";
import { catalogBySlug, catalogSong } from "./catalog";
import { beatLesson } from "./beat-lessons";
import { chordTimeline } from "./music";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("moves the actual chart guidance into information without changing playable sections or copied source", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const host = document.createElement("div"), actions = document.createElement("div");
  document.body.append(host, actions);
  const root = createRoot(host);
  const song = catalogSong(catalogBySlug("the-beatles-let-it-be")!);
  const before = JSON.stringify(song);
  const lesson = beatLesson(song, "the-beatles-let-it-be")!;
  try {
    await act(() => root.render(<Reader song={song} beatChart={lesson} playback={{ shift: 0, rate: 100 }} setPlayback={() => {}}
      prefs={DEFAULT_PREFS} memory={new Map()} active playing={false} setPlaying={() => {}}
      edit={() => {}} lookedUp={() => {}} actionsSlot={actions} notify={() => {}} next={() => {}} />));
    expect(host.querySelector(".source-hint")).toBeNull();
    expect(host.textContent).not.toContain(lesson.hint);
    expect(host.textContent).not.toContain("Album-form beginner chart");
    expect(host.textContent).not.toContain(lesson.song.note);
    expect([...host.querySelectorAll(".sheet-section")].map((heading) => heading.textContent)).toContain("Intro");
    expect([...host.querySelectorAll(".sheet-section")].map((heading) => heading.textContent)).toContain("Verse 1");
    expect(host.querySelectorAll(".sheet-scroll .chord-name")).toHaveLength(chordTimeline(song.body).length);
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song information"]')!.click());
    expect(actions.querySelector(".song-info-dialog")?.textContent).toContain(lesson.hint);
    expect(actions.querySelector(".song-info-dialog")?.textContent).toContain("Album-form beginner chart");
    expect(actions.querySelector(".song-info-dialog")?.textContent).toContain(lesson.song.note);
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Close song information"]')!.click());
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!.click());
    await act(() => actions.querySelector<HTMLButtonElement>('[aria-label="Copy song"]')!.click());
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("{comment: Album-form beginner chart."));
    expect(JSON.stringify(song)).toBe(before);
  } finally { await act(() => root.unmount()); }
});
