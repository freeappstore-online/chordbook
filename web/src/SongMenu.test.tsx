// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import SongMenu from "./SongMenu";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("keeps source and secondary actions behind one icon, closes on action, Escape and backdrop, and restores focus", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const copy = vi.fn(), chooseSource = vi.fn();
  const props = { standardView: true, hasChart: true, chooseSource, copy, edit: vi.fn(), exportSong: vi.fn(), information: vi.fn() };
  try {
    await act(() => root.render(<SongMenu {...props} />));
    const trigger = host.querySelector<HTMLButtonElement>('[aria-label="Song actions"]')!;
    expect(host.querySelectorAll("button")).toHaveLength(1);
    expect(trigger.textContent).toBe("");
    expect(trigger.title).toContain("Chord chart");
    expect(host.querySelector("dialog")).toBeNull();
    await act(() => trigger.click());
    expect(host.querySelector("dialog")?.hasAttribute("open")).toBe(true);
    expect(host.querySelector('[aria-pressed="true"]')?.textContent).toBe("Chord chart");
    await act(() => host.querySelector<HTMLButtonElement>('[aria-label="Copy song"]')!.click());
    expect(copy).toHaveBeenCalledOnce();
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    await act(() => trigger.click());
    await act(() => [...host.querySelectorAll<HTMLButtonElement>(".source-choice button")].find((b) => b.textContent === "My saved lyrics")!.click());
    expect(chooseSource).toHaveBeenCalledWith(true);
    expect(host.querySelector("dialog")).toBeNull();
    await act(() => root.render(<SongMenu {...props} standardView={false} />));
    expect(trigger.title).toContain("My saved lyrics");
    expect(trigger.classList.contains("personal-source")).toBe(true);
    await act(() => trigger.click());
    await act(() => host.querySelector("dialog")!.dispatchEvent(new Event("cancel", { cancelable: true })));
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    await act(() => trigger.click());
    await act(() => host.querySelector("dialog")!.click());
    expect(host.querySelector("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  } finally { await act(() => root.unmount()); }
});
