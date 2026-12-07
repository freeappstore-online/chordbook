// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from "vitest";
import { newSong } from "./music";
import { copyText, displayedSong, songCopyText } from "./song-copy";

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  delete (document as unknown as { execCommand?: unknown }).execCommand;
});

it("copies the actual saved sheet with effective chords, key, tempo and timing", () => {
  const song = Object.freeze({ ...newSong(), id: "amazing-grace", title: "My Amazing Grace", artist: "My arrangement", key: "G", bpm: 80, capo: 2, shift: -2,
    body: "{time: 3/4}\n{pickup: 1}\n{beats: 1,3}\n[G/B]My [C]different words\nThat saved a wretch like [D]me!" });
  const original = JSON.stringify(song);
  const text = songCopyText(song, { shift: 5, rate: 90 }, false, {
    url: "https://chordbook.freeappstore.online/song/amazing-grace?code=private#token=secret",
    bundle: "/assets/index-test.js?cache=private#secret", meter: "3/4",
  });
  expect(text).toContain("{title: My Amazing Grace}");
  expect(text).toContain("{key: C}\n{capo: 2}\n{tempo: 72}");
  expect(text).toContain("[C/E]My [F]different words");
  expect(text).toContain("That saved a wretch like [G]me!"); // It does not substitute the catalog.
  expect(text).toContain("{time: 3/4}\n{pickup: 1}\n{beats: 1,3}");
  expect(text).toContain("Song ID: amazing-grace");
  expect(text).toContain("Base key: G; transpose: +5 semitones; tempo: 90% of 80 BPM; displayed time: 3/4");
  expect(text).toContain("Page: https://chordbook.freeappstore.online/song/amazing-grace}");
  expect(text).toContain("App bundle: /assets/index-test.js}");
  expect(text).not.toMatch(/private|secret|token=/);
  expect(JSON.stringify(song)).toBe(original);
  expect(displayedSong({ ...song, key: "Bb", body: "[Bbmaj7/F]Hi" }, { shift: -2, rate: 100 }, true).body).toBe("[Abmaj7/Eb]Hi");
});

it("uses the browser clipboard when available", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  expect(await copyText("[G]Exact text")).toBe(true);
  expect(writeText).toHaveBeenCalledWith("[G]Exact text");
  expect(document.querySelector("textarea")).toBeNull();
});

it("falls back after clipboard denial and restores keyboard focus", async () => {
  vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("Denied")) } });
  const trigger = document.createElement("button");
  document.body.append(trigger);
  trigger.focus();
  const execCommand = vi.fn(() => {
    expect(document.querySelector("textarea")?.value).toBe("[C]Fallback");
    return true;
  });
  Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
  expect(await copyText("[C]Fallback")).toBe(true);
  expect(execCommand).toHaveBeenCalledWith("copy");
  expect(document.querySelector("textarea")).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

it("reports failure when both clipboard methods are unavailable", async () => {
  vi.stubGlobal("navigator", {});
  expect(await copyText("[G]Cannot copy")).toBe(false);
  expect(document.querySelector("textarea")).toBeNull();
});
