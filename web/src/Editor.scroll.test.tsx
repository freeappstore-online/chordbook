// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Editor from "./Editor";
import { newSong, type Song } from "./music";

let root: Root, host: HTMLDivElement;
let draft: Song, change: (song: Song) => void;
let width = 500, wrap = 1;
let callbacks: ResizeObserverCallback[], disconnected: ReturnType<typeof vi.fn>[];
let frames: FrameRequestCallback[];
let previousHeight: PropertyDescriptor | undefined;
const area = () => host.querySelector<HTMLTextAreaElement>("#lyrics")!;
const contentHeight = (input: HTMLTextAreaElement) => Math.max(240, input.value.split("\n").length * 24 * wrap + 30);
const expectedHeight = (input: HTMLTextAreaElement) => {
  const style = getComputedStyle(input);
  return `${contentHeight(input) + (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0)}px`;
};
const show = async (body: string) => {
  function Controlled() {
    const [song, setSong] = useState({ ...newSong(), title: "Synthetic", body });
    draft = song; change = setSong;
    return <Editor song={song} onChange={setSong} onSave={() => {}} onClose={() => {}} onDelete={() => {}} existing />;
  }
  await act(() => root.render(<Controlled />));
};
const click = async (name: string) => {
  const button = [...host.querySelectorAll<HTMLButtonElement>("button")].find(item => item.textContent?.trim() === name)!;
  expect(button).toBeTruthy();
  await act(() => button.click());
};

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  width = 500; wrap = 1; callbacks = []; disconnected = []; frames = [];
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frames.push(callback); return frames.length; });
  vi.stubGlobal("ResizeObserver", class {
    disconnect = vi.fn();
    observe = vi.fn();
    constructor(callback: ResizeObserverCallback) { callbacks.push(callback); disconnected.push(this.disconnect); }
  });
  previousHeight = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "scrollHeight");
  Object.defineProperty(HTMLTextAreaElement.prototype, "scrollHeight", { configurable: true,
    get(this: HTMLTextAreaElement) { return contentHeight(this); } });
  vi.spyOn(HTMLTextAreaElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ width } as DOMRect));
  host = document.createElement("div"); document.body.append(host); root = createRoot(host);
});
afterEach(async () => {
  await act(() => root.unmount()); host.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals();
  if (previousHeight) Object.defineProperty(HTMLTextAreaElement.prototype, "scrollHeight", previousHeight);
  else delete (HTMLTextAreaElement.prototype as unknown as Record<string, unknown>).scrollHeight;
});

it("grows for long input and shrinks after deletion without scrolling inside the textarea", async () => {
  await show(Array(80).fill("[C]Synthetic supplied text").join("\n"));
  expect(area().style.height).toBe(expectedHeight(area()));
  const longHeight = parseFloat(area().style.height);
  area().scrollTop = 250;
  await act(() => change({ ...draft, body: "[C]Short text" }));
  expect(area().style.height).toBe(expectedHeight(area()));
  expect(parseFloat(area().style.height)).toBeLessThan(longHeight);
  expect(area().scrollTop).toBe(0);
  await act(() => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(area(), Array(120).fill("New line").join("\n"));
    area().dispatchEvent(new Event("input", { bubbles: true }));
  });
  expect(draft.body.split("\n")).toHaveLength(120);
  expect(area().style.height).toBe(expectedHeight(area()));
});

it("refits after toolbar insertion, a width change and returning from preview", async () => {
  await show(Array(20).fill("[C]Synthetic text").join("\n"));
  const old = area().style.height;
  await click("+ Chorus");
  await act(() => frames.splice(0).forEach(callback => callback(0)));
  expect(draft.body).toContain("{section: Chorus}");
  expect(area().style.height).toBe(expectedHeight(area()));
  expect(area().style.height).not.toBe(old);
  expect(document.activeElement).toBe(area());
  wrap = 2; width = 250;
  await act(() => callbacks[0]([{ contentRect: { width } } as ResizeObserverEntry], {} as ResizeObserver));
  expect(area().style.height).toBe(expectedHeight(area()));
  await click("Preview");
  expect(host.querySelector("#lyrics")).toBeNull();
  expect(disconnected[0]).toHaveBeenCalledOnce();
  await click("Write");
  expect(area().style.height).toBe(expectedHeight(area()));
  wrap = 3;
  await act(() => window.dispatchEvent(new Event("resize")));
  expect(area().style.height).toBe(expectedHeight(area()));
});

it("does not measure again for its own observed height change", async () => {
  await show("[C]Synthetic text");
  const height = area().style.height;
  wrap = 3;
  await act(() => callbacks[0]([{ contentRect: { width } } as ResizeObserverEntry], {} as ResizeObserver));
  expect(area().style.height).toBe(height);
});

it("makes the dialog body the only vertical scroll owner and leaves save/close controls outside it", async () => {
  await show(Array(150).fill("[C]Synthetic text").join("\n"));
  const css = readFileSync("src/index.css", "utf8");
  const body = css.match(/\.editor-body\s*\{([^}]+)\}/)![1];
  const textarea = css.match(/\.editor-body textarea\s*\{([^}]+)\}/)![1];
  expect(body).toContain("overflow-y: auto");
  expect(body).toContain("min-height: 0");
  expect(textarea).toContain("overflow: hidden");
  expect(textarea).toContain("resize: none");
  expect(host.querySelector(".editor-body .editor-footer")).toBeNull();
  expect(host.querySelector(".editor-body .editor-header")).toBeNull();
  expect(host.querySelector(".editor-footer")?.textContent).toContain("Save song");
  expect(document.body.style.overflow).toBe("hidden");
});
