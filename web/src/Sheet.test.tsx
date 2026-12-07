// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { Sheet } from "./Sheet";
import { LIBRARY, withDefaultMeter } from "./library";
import { beatsPerBar, chordTimeline, initialMeter } from "./music";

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

it("fills Amazing Grace's three beats in each chord independently, including repeats", () => {
  expect(beatsPerBar(amazing.body)).toBe(3);
  expect(counts(amazing.body, -1).every(({ dots, filled }) => dots === 3 && filled === 0)).toBe(true);
  for (let beat = 0; beat < 3; beat++)
    expect(counts(amazing.body, beat, 0).slice(0, 3)).toEqual([
      { dots: 3, filled: beat + 1 }, { dots: 3, filled: 0 }, { dots: 3, filled: 0 },
    ]);
  expect(counts(amazing.body, 6, 2).slice(0, 4)).toEqual([
    { dots: 3, filled: 3 }, { dots: 3, filled: 3 },
    { dots: 3, filled: 1 }, { dots: 3, filled: 0 },
  ]);
  // Seeking backwards rewinds completed occurrences too.
  expect(counts(amazing.body, 1, 0)[2].filled).toBe(0);
  expect(counts(amazing.body, -1).every(({ filled }) => filled === 0)).toBe(true);
});

it("uses split-bar durations and follows meter changes", () => {
  const body = "{time: 4/4}\n| [C] [G] | [C] |\n{time: 3/4}\n| [Am] [F] |";
  expect(counts(body, 8, 3)).toEqual([
    { dots: 2, filled: 2 }, { dots: 2, filled: 2 }, { dots: 4, filled: 4 },
    { dots: 1, filled: 1 }, { dots: 2, filled: 0 },
  ]);
});

it("adds the missing Amazing Grace meter without replacing personal lyrics or settings", () => {
  const body = amazing.body.replace("{time: 3/4}\n", "");
  for (const personalBody of [body, body + "\nMy verse", "{section: My arrangement}\n[G]My words [D]here"]) {
    const legacy = Object.freeze({ ...amazing, body: personalBody, favorite: true, shift: -2, bpm: 70 });
    expect(initialMeter(legacy.body).label).toBe("4/4");
    const upgraded = withDefaultMeter(legacy);
    expect(upgraded).toEqual({ ...legacy, body: "{time: 3/4}\n" + personalBody });
    expect(legacy.body).toBe(personalBody);
    expect(initialMeter(upgraded.body).label).toBe("3/4");
    expect(chordTimeline(upgraded.body).every(({ beats, meter }) => beats === 3 && meter === "3/4")).toBe(true);
    expect(counts(upgraded.body, -1).every(({ dots }) => dots === 3)).toBe(true);
    expect(withDefaultMeter(upgraded)).toBe(upgraded);
  }
});

it("keeps explicit Amazing Grace meters and unrelated arrangements unchanged", () => {
  const body = amazing.body.replace("{time: 3/4}\n", "");
  for (const song of [amazing, { ...amazing, body: "{time: 4/4}\n" + body },
    { ...amazing, body: "{time: 6/8}\n" + body },
    { ...amazing, body: body + "\n{time: 2/4}\n[G]Last bar" },
    { ...amazing, body, id: "my-song" }])
    expect(withDefaultMeter(song)).toBe(song);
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
