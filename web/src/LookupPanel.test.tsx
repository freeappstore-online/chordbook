// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import LookupPanel from "./LookupPanel";
import { fas } from "./App";
import { getPending, pendingKey, setPending } from "./agent";
import { newSong } from "./music";

const song = { ...newSong(), title: "Wonderwall", artist: "Oasis", kind: "starter" as const };
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
let host: HTMLElement;
let root: Root;
const text = () => host.textContent ?? "";
const button = (label: string) =>
  Array.from(host.querySelectorAll("button")).find((b) => b.textContent?.includes(label));
const show = async (props: Partial<Parameters<typeof LookupPanel>[0]> = {}) => {
  await act(() =>
    root.render(<LookupPanel song={song} onResult={() => {}} onPaste={() => {}} {...props} />),
  );
};

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.spyOn(fas.auth, "user", "get").mockReturnValue({ login: "me" } as never);
  vi.spyOn(fas.auth, "token", "get").mockReturnValue("t");
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
});
afterEach(async () => {
  await act(() => root.unmount());
  document.body.innerHTML = "";
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  localStorage.clear();
});

it("offers the lookup when connected", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  await show();
  expect(button("Get lyrics from my agent")).toBeTruthy();
  expect(button("Connect ProAgentStore")).toBeUndefined();
});

it("offers Connect ProAgentStore when there is no grant, and sends the user there on tap", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(false);
  const connect = vi.spyOn(fas.keys, "connect").mockResolvedValue();
  await show();
  await act(() => button("Connect ProAgentStore")!.click());
  expect(connect).toHaveBeenCalledWith("proagentstore");
});

it("shows the offline message with the paste fallback", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(503, { error: "runner_offline" }));
  const onPaste = vi.fn();
  await show({ onPaste });
  await act(() => button("Get lyrics from my agent")!.click());
  expect(text()).toContain("computer is off or offline");
  expect(getPending(pendingKey(song))).toBeUndefined();
  await act(() => button("Paste with AI")!.click());
  expect(onPaste).toHaveBeenCalled();
});

it("shows the fetching state with Cancel, and Cancel forgets the task", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(200, { id: "t1", status: "running" }));
  await show();
  await act(() => button("Get lyrics from my agent")!.click());
  expect(text()).toContain("Your agent is fetching…");
  expect(getPending(pendingKey(song))?.taskId).toBe("t1");
  await act(() => button("Cancel")!.click());
  expect(getPending(pendingKey(song))).toBeUndefined();
  expect(button("Get lyrics from my agent")).toBeTruthy();
});

it("resumes a pending task after a reload and hands over the song", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const call = vi
      .spyOn(fas.proxy, "fetch")
      .mockResolvedValue(
        json(200, {
          id: "t9",
          status: "completed",
          result: { title: "Wonderwall", body: "[Em]Today" },
          sources: ["https://example.com/w"],
        }),
      );
    setPending(pendingKey(song), { taskId: "t9", startedAt: Date.now() });
    const onResult = vi.fn();
    await show({ onResult });
    expect(text()).toContain("Your agent is fetching…");
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(call.mock.calls[0][0]).toBe("mcp.proagentstore.online/v1/instances/self/tasks/t9");
    expect(onResult).toHaveBeenCalledWith({
      song: { title: "Wonderwall", body: "[Em]Today" },
      sources: ["https://example.com/w"],
    });
    expect(getPending(pendingKey(song))).toBeUndefined();
  } finally {
    vi.useRealTimers();
  }
});
