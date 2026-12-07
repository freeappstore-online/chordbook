// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { Sheet } from "./Sheet";
import { LIBRARY, correctedAmazingGrace, withBuiltinUpdates } from "./library";
import { beatsPerBar, chordTimeline, initialMeter, parseLine, toChordPro, fromChordPro } from "./music";

import longHoldSheet from "./fixtures/amazing-grace-long-holds.cho?raw";
import legacySheet from "./fixtures/amazing-grace-legacy.cho?raw";

const amazing = LIBRARY.find((song) => song.id === "amazing-grace")!;
const counts = (body: string, beat: number, active = -1) => {
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={body} beat={beat} active={active} />);
  return [...host.querySelectorAll(".chord-name")].map((chord) => ({
    dots: chord.querySelectorAll(".chord-beats i").length,
    filled: chord.querySelectorAll(".chord-beats i.filled").length,
  }));
};
afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("fills untimed three-beat chords independently, including repeated names", () => {
  const body = "{time: 3/4}\n[G]one [C]two [G]three [D]four";
  expect(beatsPerBar(body)).toBe(3);
  expect(counts(body, -1).every(({ dots, filled }) => dots === 3 && filled === 0)).toBe(true);
  for (let beat = 0; beat < 3; beat++)
    expect(counts(body, beat, 0).slice(0, 3)).toEqual([
      { dots: 3, filled: beat + 1 }, { dots: 3, filled: 0 }, { dots: 3, filled: 0 },
    ]);
  expect(counts(body, 6, 2).slice(0, 4)).toEqual([
    { dots: 3, filled: 3 }, { dots: 3, filled: 3 },
    { dots: 3, filled: 1 }, { dots: 3, filled: 0 },
  ]);
  // Seeking backwards rewinds completed occurrences too.
  expect(counts(body, 1, 0)[2].filled).toBe(0);
  expect(counts(body, -1).every(({ filled }) => filled === 0)).toBe(true);
});

it("uses split-bar durations and follows meter changes", () => {
  const body = "{time: 4/4}\n| [C] [G] | [C] |\n{time: 3/4}\n| [Am] [F] |";
  expect(counts(body, 8, 3)).toEqual([
    { dots: 2, filled: 2 }, { dots: 2, filled: 2 }, { dots: 4, filled: 4 },
    { dots: 1, filled: 1 }, { dots: 2, filled: 0 },
  ]);
});

it("adds the missing Amazing Grace meter without replacing personal lyrics or settings", () => {
  const body = legacySheet.replace("{time: 3/4}\n", "").trim();
  for (const personalBody of [body + "\nMy verse", "{section: My arrangement}\n[G]My words [D]here"]) {
    const legacy = Object.freeze({ ...amazing, body: personalBody, favorite: true, shift: -2, bpm: 70 });
    expect(initialMeter(legacy.body).label).toBe("4/4");
    const upgraded = withBuiltinUpdates(legacy);
    expect(upgraded).toEqual({ ...legacy, body: "{time: 3/4}\n" + personalBody });
    expect(legacy.body).toBe(personalBody);
    expect(initialMeter(upgraded.body).label).toBe("3/4");
    expect(chordTimeline(upgraded.body).every(({ beats, meter }) => beats === 3 && meter === "3/4")).toBe(true);
    expect(counts(upgraded.body, -1).every(({ dots }) => dots === 3)).toBe(true);
    expect(withBuiltinUpdates(upgraded)).toBe(upgraded);
  }
});

it("keeps explicit Amazing Grace meters and unrelated arrangements unchanged", () => {
  const body = legacySheet.replace("{time: 3/4}\n", "").trim();
  for (const song of [amazing, { ...amazing, body: "{time: 4/4}\n" + body },
    { ...amazing, body: "{time: 6/8}\n" + body },
    { ...amazing, body: body + "\n{time: 2/4}\n[G]Last bar" },
    { ...amazing, body, id: "my-song" }])
    expect(withBuiltinUpdates(song)).toBe(song);
});

it("upgrades unchanged old sheets and keeps personal fields intact", () => {
  for (const body of [legacySheet.trim(), legacySheet.replace("{time: 3/4}\n", "").trim(), legacySheet.replace(/\n/g, "\r\n").trim(), longHoldSheet.trim(), longHoldSheet.replace("{time: 3/4}\n", "").trim()]) {
    const saved = Object.freeze({ ...amazing, body, favorite: true, bpm: 72, shift: -2, labels: ["My set"] });
    expect(withBuiltinUpdates(saved)).toEqual({ ...saved, body: amazing.body });
    expect(saved.body).toBe(body);
  }
});

it("restores a custom arrangement in G without losing personal settings", () => {
  const custom = Object.freeze({ ...amazing, key: "D", body: "[D]My arrangement", bpm: 72, capo: 2, shift: -2, favorite: true, labels: ["Sunday"] });
  expect(correctedAmazingGrace(custom)).toEqual({ ...custom, key: "G", body: amazing.body });
  expect(custom.body).toBe("[D]My arrangement");
  const oldInAnotherKey = { ...custom, body: legacySheet.trim() };
  expect(withBuiltinUpdates(oldInAnotherKey)).toBe(oldInAnotherKey);
});

it("aligns the simplified Excell harmony with syllables and scores 48 beats per verse", () => {
  const timeline = chordTimeline(amazing.body);
  const durations = [1, 3, 2, 1, 2, 1, 3, 3, 2, 1, 3, 2, 1, 3, 3, 3, 2, 1, 2, 1, 2, 1, 3, 2];
  expect(timeline).toHaveLength(96);
  for (let verse = 0; verse < 4; verse++) {
    const events = timeline.slice(verse * 24, (verse + 1) * 24);
    expect(events.map(({ beats }) => beats)).toEqual(durations);
    expect(events.reduce((sum, { beats }) => sum + beats, 0)).toBe(48);
    expect(events[0].barBeat).toBe(2); // Each verse starts with its pickup.
  }
  const lyricLines = amazing.body.split("\n").filter((line) => line.includes("["));
  expect(parseLine(lyricLines[0]).filter(({ chord }) => chord).map(({ chord, text }) => [chord, text.trim().split(/\s/)[0]])).toEqual([
    ["G", "A-"], ["G", "mazing"], ["G", "grace,"], ["D7", "how"], ["Em", "sweet"], ["C", "the"], ["G", "sound,"],
  ]);
  expect(lyricLines[5]).toContain("[D7]re-[G]lieved");
  expect(lyricLines[8]).toContain("dan-[D7]gers");
  expect(lyricLines[12]).toContain("pro-[D7]mised");
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={amazing.body} beat={6} active={3} shift={2} />);
  expect(host.textContent).not.toContain("{beats:");
  expect(host.textContent).not.toContain("{pickup:");
  expect(host.querySelectorAll(".chord-name")[3].textContent).toBe("E7");
  expect(counts(amazing.body, 6, 3).slice(0, 4)).toEqual([
    { dots: 1, filled: 1 }, { dots: 3, filled: 3 }, { dots: 2, filled: 2 }, { dots: 1, filled: 1 },
  ]);
  expect(fromChordPro(toChordPro(amazing)).body).toBe(amazing.body);
});

it("shows a new chord box at every bar, including saved, and labels held words", () => {
  const timeline = chordTimeline(amazing.body);
  for (let verse = 0; verse < 4; verse++) {
    let at = 0;
    const starts = timeline.slice(verse * 24, (verse + 1) * 24).map((event) => {
      const start = at;
      at += event.beats;
      expect(event.beats).toBeLessThanOrEqual(3);
      return start;
    });
    for (let beat = 1; beat < 48; beat += 3) expect(starts).toContain(beat);
  }
  const pieces = amazing.body.split("\n").flatMap(parseLine).filter(({ chord }) => chord);
  expect(pieces[7]).toEqual({ chord: "G", text: "saved a " });
  expect(timeline.slice(0, 7).reduce((n, { beats }) => n + beats, 0)).toBe(13);
  expect(pieces[11]).toEqual({ chord: "G", text: "—" });
  expect(pieces[23]).toEqual({ chord: "G", text: "—" });
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Sheet body={amazing.body} beat={13} active={7} />);
  expect(host.querySelectorAll(".chord-name")[7].textContent).toBe("G");
  expect(host.querySelectorAll(".lyric-text")[8].textContent).toBe("saved a ");
  expect(counts(amazing.body, 13, 7)[7]).toEqual({ dots: 3, filled: 1 });
});

it("keeps chord-shape taps separate from lyric seeking with beat dots inside buttons", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const shape = vi.fn(), seek = vi.fn();
  try {
    await act(() => root.render(<Sheet body={"{time: 3/4}\n[C]Hello [G]there"} beat={1} active={0} onChord={shape} onSeek={seek} />));
    const chord = host.querySelector<HTMLButtonElement>("button.chord-name")!;
    expect(chord.getAttribute("aria-label")).toBe("C chord shape");
    await act(() => chord.querySelector<HTMLElement>(".chord-beats i")!.click());
    expect(shape).toHaveBeenCalledWith("C");
    expect(seek).not.toHaveBeenCalled();
    await act(() => host.querySelector<HTMLElement>(".lyric-text")!.click());
    expect(seek).toHaveBeenCalledWith(0);
  } finally {
    await act(() => root.unmount());
  }
});
