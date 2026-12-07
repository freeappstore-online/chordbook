// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Discover from "./Discover";
import { CATALOG, catalogSong } from "./catalog";

afterEach(() => { document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("puts icon-only save/open actions beside Discover tile content and keeps their existing behavior", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const add = vi.fn(), choose = vi.fn(), draft = vi.fn(), open = vi.fn();
  try {
    await act(() => root.render(<Discover songs={[]} add={add} choose={choose} draft={draft} open={open} />));
    const cards = [...host.querySelectorAll<HTMLElement>(".catalog-card")];
    expect(cards).toHaveLength(24);
    for (const card of cards) {
      const actions = card.querySelector<HTMLElement>(".catalog-card-actions")!;
      expect(actions.parentElement).toBe(card);
      expect(card.querySelector(".catalog-card-content .catalog-card-actions")).toBeNull();
      expect(actions.textContent).toBe("");
      expect(actions.querySelectorAll("button")).toHaveLength(1);
      expect(actions.querySelector("svg")).not.toBeNull();
      expect(actions.querySelector("button")!.title).toBe(actions.querySelector("button")!.getAttribute("aria-label"));
    }
    const firstCard = cards.find((card) => card.querySelector(".collection-action"))!;
    const title = firstCard.querySelector(".catalog-open strong")!.textContent!;
    const button = firstCard.querySelector<HTMLButtonElement>(".collection-action")!;
    expect(button.classList.contains("selected")).toBe(false);
    await act(() => button.click());
    expect(add).toHaveBeenCalledWith(expect.objectContaining({ title }));
    const song = { ...catalogSong(CATALOG.find((entry) => entry.title === title)!), body: "[D]Personal words", key: "D", capo: 2, bpm: 72 };
    await act(() => root.render(<Discover songs={[song]} add={add} choose={choose} draft={draft} open={open} />));
    const savedAction = host.querySelector<HTMLButtonElement>(`.catalog-card-actions [aria-label="Open ${title} from My library"]`)!;
    expect(savedAction.classList.contains("selected")).toBe(true);
    expect(savedAction.textContent).toBe("");
    await act(() => savedAction.click());
    expect(choose).toHaveBeenCalledWith(song);
    expect(add).toHaveBeenCalledOnce();
  } finally { await act(() => root.unmount()); }
});

it("keeps reference creation as one icon action rather than a separate tile footer", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const host = document.createElement("div"); document.body.append(host);
  const root = createRoot(host);
  const draft = vi.fn();
  try {
    await act(() => root.render(<Discover songs={[]} add={() => {}} choose={() => {}} draft={draft} open={() => {}} />));
    await act(() => [...host.querySelectorAll<HTMLButtonElement>(".catalog-types button")].find((button) => button.textContent?.startsWith("Chart links"))!.click());
    const card = host.querySelector<HTMLElement>(".catalog-card")!;
    const title = card.querySelector(".catalog-open strong")!.textContent!;
    const action = card.querySelector<HTMLButtonElement>(".catalog-card-actions button")!;
    expect(action.textContent).toBe("");
    expect(action.getAttribute("aria-label")).toBe(`Create sheet for ${title}`);
    expect(card.querySelector(".catalog-card-content .catalog-card-actions")).toBeNull();
    await act(() => action.click());
    expect(draft).toHaveBeenCalledWith(expect.objectContaining({ title }));
  } finally { await act(() => root.unmount()); }
});
