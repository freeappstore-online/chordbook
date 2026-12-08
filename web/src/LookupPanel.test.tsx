// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import LookupPanel from "./LookupPanel";
import { fas } from "./App";
import { getPending, pendingKey, setPending } from "./agent";
import { newSong } from "./music";
import { ProxyNoGrantError } from "@freeappstore/sdk";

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
  vi.spyOn(fas.auth, "user", "get").mockReturnValue({ id: "account-one", login: "me" } as never);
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

it("opens per-app consent after no_grant even when a provider connection already exists", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  vi.spyOn(fas.proxy, "fetch").mockRejectedValue(new ProxyNoGrantError("proagentstore"));
  const connect = vi.spyOn(fas.keys, "connect").mockResolvedValue();
  await show();
  await act(() => button("Get lyrics from my agent")!.click());
  expect(text()).toContain("not approved for this app");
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
  expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
  await act(() => button("Paste with AI")!.click());
  expect(onPaste).toHaveBeenCalled();
});

it("shows the fetching state with Cancel, and Cancel forgets the task", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(200, { id: "t1", status: "running" }));
  await show();
  await act(() => button("Get lyrics from my agent")!.click());
  expect(text()).toContain("Your agent is fetching…");
  expect(getPending(pendingKey(song, "account-one"))?.taskId).toBe("t1");
  await act(() => button("Cancel")!.click());
  expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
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
    setPending(pendingKey(song, "account-one"), { taskId: "t9", startedAt: Date.now() });
    const onResult = vi.fn();
    await show({ onResult });
    expect(text()).toContain("Your agent is fetching…");
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(call.mock.calls[0][0]).toBe("mcp.proagentstore.online/v1/instances/self/tasks/t9");
    expect(onResult).toHaveBeenCalledWith({
      song: { title: "Wonderwall", body: "[Em]Today" },
      sources: ["https://example.com/w"],
    });
    expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
  } finally {
    vi.useRealTimers();
  }
});

it("retains a completed task after save failure and retries saving without creating another task", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(async () => json(200, {
      id: "saved-later", status: "completed", result: { title: "Synthetic", body: "[C]cue" }, sources: [],
    }));
    const key = pendingKey(song, "account-one");
    setPending(key, { taskId: "saved-later", startedAt: Date.now() });
    const onResult = vi.fn().mockReturnValueOnce(false).mockReturnValueOnce(true);
    await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(getPending(key)?.taskId).toBe("saved-later");
    expect(button("Retry saving fetched song")).toBeTruthy();
    await act(() => button("Retry saving fetched song")!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledTimes(2);
    expect(getPending(key)).toBeUndefined();
    expect(fetch.mock.calls.every(([, init]) => init?.method !== "POST")).toBe(true);
  } finally { vi.useRealTimers(); }
});

it("retains legacy unbound requests without polling them as the signed-in account", async () => {
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  const fetch = vi.spyOn(fas.proxy, "fetch");
  setPending(pendingKey(song), { taskId: "old-unbound", startedAt: Date.now() });
  await show();
  expect(text()).toContain("no account information");
  expect(fetch).not.toHaveBeenCalled();
  expect(getPending(pendingKey(song))?.taskId).toBe("old-unbound");
});

it("aborts and ignores an old account's result after sign-in changes, keeping both accounts' requests separate", async () => {
  vi.useFakeTimers();
  let current = { id: "account-one", login: "one" } as typeof fas.auth.user;
  const listeners = new Set<Parameters<typeof fas.auth.onChange>[0]>();
  vi.spyOn(fas.auth, "user", "get").mockImplementation(() => current);
  vi.spyOn(fas.auth, "onChange").mockImplementation((listener) => {
    listeners.add(listener); listener(current); return () => { listeners.delete(listener); };
  });
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  let resolve: (response: Response) => void = () => {};
  const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>((done) => { resolve = done; }));
  const firstKey = pendingKey(song, "account-one"), secondKey = pendingKey(song, "account-two");
  setPending(firstKey, { taskId: "owner-request", startedAt: Date.now() });
  const onResult = vi.fn();
  try {
    await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(fetch).toHaveBeenCalledOnce();
    await act(() => {
      current = { id: "account-two", login: "two" } as typeof fas.auth.user;
      for (const listener of listeners) listener(current);
    });
    await act(async () => resolve(json(200, { id: "owner-request", status: "completed", result: { title: "Synthetic", body: "[C]old account" }, sources: [] })));
    expect(onResult).not.toHaveBeenCalled();
    expect(getPending(firstKey)?.taskId).toBe("owner-request");
    expect(getPending(secondKey)).toBeUndefined();
    expect(button("Get lyrics from my agent")).toBeTruthy();
    expect(text()).not.toContain("Your agent is fetching");
  } finally { vi.useRealTimers(); }
});

it("keeps polling through a same-account session notification without creating another task", async () => {
  vi.useFakeTimers();
  const current = { id: "account-one", login: "one" } as typeof fas.auth.user;
  const listeners = new Set<Parameters<typeof fas.auth.onChange>[0]>();
  vi.spyOn(fas.auth, "user", "get").mockReturnValue(current);
  vi.spyOn(fas.auth, "onChange").mockImplementation((listener) => {
    listeners.add(listener); listener(current); return () => { listeners.delete(listener); };
  });
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  let resolve: (response: Response) => void = () => {};
  const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>((done) => { resolve = done; }));
  const key = pendingKey(song, "account-one");
  setPending(key, { taskId: "same-account", startedAt: Date.now() });
  const onResult = vi.fn();
  try {
    await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    await act(() => { for (const listener of listeners) listener({ ...current! }); });
    await act(async () => resolve(json(200, { id: "same-account", status: "completed", result: { title: "Synthetic", body: "[C]cue" }, sources: [] })));
    expect(onResult).toHaveBeenCalledOnce();
    expect(fetch).toHaveBeenCalledOnce();
    expect(getPending(key)).toBeUndefined();
  } finally { vi.useRealTimers(); }
});

it.each(["connection", "post"])("does not resume or save a task after Cancel during %s", async (stage) => {
  vi.useFakeTimers();
  let resolveGrant: (ready: boolean) => void = () => {}, resolvePost: (response: Response) => void = () => {};
  let checks = 0;
  vi.spyOn(fas.keys, "has").mockImplementation(() => {
    if (++checks === 1 || stage === "post") return Promise.resolve(true);
    return new Promise<boolean>((resolve) => { resolveGrant = resolve; });
  });
  const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>((resolve) => { resolvePost = resolve; }));
  const onResult = vi.fn();
  try {
    await show({ onResult });
    await act(() => button("Get lyrics from my agent")!.click());
    expect(button("Cancel")).toBeTruthy();
    await act(() => button("Cancel")!.click());
    await act(async () => {
      if (stage === "connection") resolveGrant(true);
      else resolvePost(json(200, { id: "cancelled-late", status: "running" }));
    });
    await act(() => vi.advanceTimersByTimeAsync(10000));
    expect(onResult).not.toHaveBeenCalled();
    expect(fetch).toHaveBeenCalledTimes(stage === "connection" ? 0 : 1);
    expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
    expect(text()).not.toContain("Your agent is fetching");
  } finally { vi.useRealTimers(); }
});

it.each(["body", "key", "bpm"] as const)("keeps personal %s edits made while a lookup is in flight", async (field) => {
  vi.useFakeTimers();
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  let resolve: (response: Response) => void = () => {};
  vi.spyOn(fas.proxy, "fetch").mockImplementation(async (_path, init) => {
    if (init?.method === "POST") return json(200, { id: "before-edit", status: "running" });
    return new Promise<Response>((done) => { resolve = done; });
  });
  const personal = { ...song, body: "[C]Original personal cue" }, onResult = vi.fn();
  try {
    await show({ song: personal, onResult });
    await act(() => button("Get lyrics from my agent")!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    const edited = { ...personal, ...(field === "body" ? { body: "[D]My newer personal cue" } : field === "key" ? { key: "D" } : { bpm: 72 }) };
    await show({ song: edited, onResult });
    await act(async () => resolve(json(200, { id: "before-edit", status: "completed", result: { title: "Synthetic", body: "[C]Old fetched cue" }, sources: [] })));
    expect(onResult).not.toHaveBeenCalled();
    expect(edited[field]).toBe(field === "body" ? "[D]My newer personal cue" : field === "key" ? "D" : 72);
    expect(text()).toContain("saved arrangement changed");
    expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
  } finally { vi.useRealTimers(); }
});

it("defers applying an in-flight lookup while the personal editor is active", async () => {
  vi.useFakeTimers();
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  let resolve: (response: Response) => void = () => {};
  const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>((done) => { resolve = done; }));
  const key = pendingKey(song, "account-one"), onResult = vi.fn();
  setPending(key, { taskId: "editing", startedAt: Date.now(), targetBody: song.body });
  try {
    await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    await show({ onResult, active: false });
    await act(async () => resolve(json(200, { id: "editing", status: "completed", result: { title: "Synthetic", body: "[C]cue" }, sources: [] })));
    expect(onResult).not.toHaveBeenCalled();
    expect(getPending(key)?.taskId).toBe("editing");
    fetch.mockImplementation(async () => json(200, { id: "editing", status: "completed", result: { title: "Synthetic", body: "[C]cue" }, sources: [] }));
    await show({ onResult, active: true });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledOnce();
  } finally { vi.useRealTimers(); }
});
