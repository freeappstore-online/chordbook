// @vitest-environment happy-dom
import { beforeEach, expect, it, vi } from "vitest";
import { handleChunkError } from "./chunk-reload";

beforeEach(() => sessionStorage.clear());
const event = () => new Event("vite:preloadError", { cancelable: true });

it("reloads once and hides the error when nothing is unsaved", () => {
  const e = event(), reload = vi.fn(() => true);
  handleChunkError(e, reload, sessionStorage, 100_000);
  expect(reload).toHaveBeenCalledTimes(1);
  expect(e.defaultPrevented).toBe(true);
});

it("does not reload again within 30 seconds", () => {
  handleChunkError(event(), () => true, sessionStorage, 100_000);
  const e = event(), reload = vi.fn(() => true);
  handleChunkError(e, reload, sessionStorage, 120_000);
  expect(reload).not.toHaveBeenCalled();
  expect(e.defaultPrevented).toBe(false);
  handleChunkError(e, reload, sessionStorage, 131_000);
  expect(reload).toHaveBeenCalledTimes(1);
});

it("keeps unsaved work: a busy reload leaves the error and allows a later retry", () => {
  const e = event();
  handleChunkError(e, () => false, sessionStorage, 100_000);
  expect(e.defaultPrevented).toBe(false);
  const reload = vi.fn(() => true);
  handleChunkError(event(), reload, sessionStorage, 101_000);
  expect(reload).toHaveBeenCalledTimes(1);
});
