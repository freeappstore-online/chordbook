// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import SongInfo, { songComments } from "./SongInfo";
import { newSong, type Song } from "./music";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("collects explanatory comments without confusing musical section headings", () => {
  expect(songComments("{section: Verse}\n{comment: Count slowly.}\n {c: Count slowly.} \n{C: Use the first shape.}\n{comment Keep counting}\n[C]word\n{section: Chorus}"))
    .toEqual(["Count slowly.", "Use the first shape.", "Keep counting"]);
});

it("keeps notes hidden until requested, returns focus, and shows the current source", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const song = Object.freeze({ ...newSong(), title: "Practice", body: "{comment: Count six.}\n[C]cue", note: "Source: https://example.com/score ." });
  let selected: Song = song;
  let hint = "Dots count eighth notes", source = "Standard chord chart";
  const render = () => root.render(<SongInfo song={selected} hint={hint} source={source} />);
  try {
    await act(render);
    expect(host.textContent).not.toContain("Count six");
    expect(host.textContent).not.toContain(hint);
    expect(host.querySelector("dialog")).toBeNull();
    const trigger = host.querySelector<HTMLButtonElement>('[aria-label="Song information"]')!;
    await act(() => trigger.click());
    expect(host.querySelector("dialog")?.hasAttribute("open")).toBe(true);
    expect(host.querySelector("dialog")?.textContent).toContain("Count six.");
    expect(host.querySelector("dialog")?.textContent).toContain(hint);
    const link = host.querySelector<HTMLAnchorElement>("dialog a")!;
    expect(link.href).toBe("https://example.com/score");
    expect(link.rel).toBe("noopener noreferrer");
    selected = { ...song, body: "{c: My private notes}\n[G]own", note: "Personal source." };
    hint = "Saved arrangement"; source = "My saved lyrics";
    await act(render);
    expect(host.querySelector("dialog")?.textContent).toContain("My saved lyrics");
    expect(host.querySelector("dialog")?.textContent).toContain("My private notes");
    expect(host.querySelector("dialog")?.textContent).not.toContain("Count six");
    await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Close song information"]')!.click());
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    await act(() => trigger.click());
    await act(() => host.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true })));
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(song.body).toBe("{comment: Count six.}\n[C]cue");
  } finally { await act(() => root.unmount()); }
});
