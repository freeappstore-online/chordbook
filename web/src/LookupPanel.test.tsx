// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import LookupPanel from "./LookupPanel";
import { fas } from "./App";
import { GIVE_UP_MS, getPending, pendingKey, setPending } from "./agent";
import { chordTimeline, newSong, ticksPerPulse } from "./music";
import { LYRIC_FORMAT } from "./lyric-format";
import { chartContext } from "./chart-context";
import { ProxyNoGrantError } from "@freeappstore/sdk";

const song = { ...newSong(), title: "Wonderwall", artist: "Oasis", kind: "starter" as const };
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
let host: HTMLElement;
let root: Root;
const diagnosticLog = vi.fn();
const text = () => host.textContent ?? "";
const button = (label: string) =>
  Array.from(host.querySelectorAll("button")).find((b) => b.textContent?.includes(label));
const show = async (props: Partial<Parameters<typeof LookupPanel>[0]> = {}) => {
  await act(() =>
    root.render(<LookupPanel song={song} onResult={() => {}} onPaste={() => {}} {...props} />),
  );
};

beforeEach(() => {
  diagnosticLog.mockReset();
  vi.spyOn(fas.log, "info").mockImplementation((...args) => { diagnosticLog(...args); });
  vi.spyOn(fas.log, "warn").mockImplementation((...args) => { diagnosticLog(...args); });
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

it("reports a provider content refusal without retry or paste suggestions", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const fetch = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(200, {
      id: "provider-refusal", status: "failed", error: "provider_content_filter", reason: "Private provider diagnostics",
    }));
    const key = pendingKey(song, "account-one"), onResult = vi.fn(), onPaste = vi.fn();
    setPending(key, { taskId: "provider-refusal", startedAt: Date.now() });
    await show({ onResult, onPaste });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(text()).toContain("The AI provider blocked this lyric request under its content policy");
    expect(text()).not.toContain("Private provider diagnostics");
    expect(text()).not.toMatch(/try again|retry|paste/i);
    expect(button("Paste with AI")).toBeUndefined();
    expect(button("Get lyrics from my agent")!.disabled).toBe(true);
    await act(() => vi.advanceTimersByTimeAsync(10000));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(onResult).not.toHaveBeenCalled();
    expect(onPaste).not.toHaveBeenCalled();
    expect(getPending(key)).toBeUndefined();
  } finally { vi.useRealTimers(); }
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
  expect(diagnosticLog.mock.calls.at(-1)?.[1]).toMatchObject({ event: "local_wait_stopped", code: "local_cancel" });
  expect(diagnosticLog.mock.calls.some(([, data]) => data.status === "cancelled")).toBe(false);
});

it("keeps a locally timed-out lookup and checks that task without a second paid POST", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    let completed = false;
    const call = vi.spyOn(fas.proxy, "fetch").mockImplementation(async (_path, init) => json(200,
      init?.method === "POST" ? { id: "still-working", status: "running" } : completed ? {
        id: "still-working", status: "completed", result: { title: "Synthetic", body: "[G]Alpha" }, sources: [],
      } : { id: "still-working", status: "running" }));
    const onResult = vi.fn(), key = pendingKey(song, "account-one");
    await show({ onResult });
    await act(() => button("Get lyrics from my agent")!.click());
    const original = getPending(key)!;
    vi.setSystemTime(original.startedAt + GIVE_UP_MS + 1);
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(text()).toContain("Chordbook stopped waiting");
    expect(getPending(key)).toMatchObject({ taskId: original.taskId, startedAt: original.startedAt,
      targetBody: original.targetBody, targetKey: original.targetKey, targetBpm: original.targetBpm,
      diagnostic: { attemptId: original.diagnostic!.attemptId, context: original.diagnostic!.context } });
    expect(onResult).not.toHaveBeenCalled();
    completed = true;
    await act(() => button("Check existing lookup")!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledTimes(1);
    expect(call.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
    expect(getPending(key)).toBeUndefined();
  } finally { vi.useRealTimers(); }
});

it("retains the original task after failed checks and retries only GET when the connection returns", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    let available = false;
    const call = vi.spyOn(fas.proxy, "fetch").mockImplementation(async (_path, init) => {
      if (init?.method === "POST") return json(200, { id: "network-interrupted", status: "running" });
      if (!available) throw new TypeError("Synthetic connection failure");
      return json(200, { id: "network-interrupted", status: "completed", result: { title: "Synthetic", body: "[G]Alpha" }, sources: [] });
    });
    const key = pendingKey(song, "account-one"), onResult = vi.fn();
    await show({ onResult });
    await act(() => button("Get lyrics from my agent")!.click());
    await act(() => vi.advanceTimersByTimeAsync(10000));
    expect(text()).toContain("could not check the existing lookup");
    expect(getPending(key)?.taskId).toBe("network-interrupted");
    expect(onResult).not.toHaveBeenCalled();
    available = true;
    await act(() => button("Check existing lookup")!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledTimes(1);
    expect(call.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
    expect(getPending(key)).toBeUndefined();
  } finally { vi.useRealTimers(); }
});

it.each(["budget_time", "budget_steps", "budget_spend"])("keeps a terminal %s separate from a local waiting failure", async error => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const call = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(200, {
      id: "run-limit", status: "failed", error, reason: "PRIVATE_UNSTRUCTURED_REASON",
    }));
    const key = pendingKey(song, "account-one"), onResult = vi.fn();
    setPending(key, { taskId: "run-limit", startedAt: Date.now() });
    await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(text()).toContain("this lookup's");
    expect(text()).not.toContain("PRIVATE_UNSTRUCTURED_REASON");
    expect(text()).not.toContain("account has reached its spend limit");
    expect(button("Check existing lookup")).toBeUndefined();
    expect(getPending(key)).toBeUndefined();
    expect(call).toHaveBeenCalledTimes(1);
    expect(onResult).not.toHaveBeenCalled();
  } finally { vi.useRealTimers(); }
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
    expect(onResult).toHaveBeenCalledWith(expect.objectContaining({
      song: { title: "Wonderwall", body: "[Em]Today" },
      sources: ["https://example.com/w"],
      diagnostics: expect.objectContaining({ owner: "account-one", attempt: expect.objectContaining({ history: "legacy", context: expect.objectContaining({ prompt: "unknown", source: "unknown" }) }) }),
    }));
    expect(getPending(pendingKey(song, "account-one"))).toBeUndefined();
  } finally {
    vi.useRealTimers();
  }
});

it("snapshots the occurrence protocol in the actual task and resumes that original arrangement after reload", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const personal = { ...song, key: "D", bpm: 72, body: "[D]Personal words" };
    const chart = chartContext({ ...personal, key: "C", bpm: 168, body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[C]Alpha [G]beta" }, true, true)!;
    const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(async (_path, init) => json(200,
      init?.method === "POST" ? { id: "placements", status: "running" } : {
        id: "placements", status: "completed", result: { title: "Synthetic", placements: [{ id: 0, text: "Alpha " }, { id: 1, text: "beta" }] }, sources: [],
      }));
    const onResult = vi.fn();
    await show({ song: personal, chart, onResult });
    await act(() => button("Get lyrics from my agent")!.click());
    const sent = JSON.parse(String(fetch.mock.calls.find(([, init]) => init?.method === "POST")![1]!.body));
    expect(sent.input.schema.properties.placements).toMatchObject({ minItems: 2, maxItems: 2 });
    expect(sent.input.instruction).toContain("[0:C]Alpha [1:G]beta");
    expect(getPending(pendingKey(personal, "account-one"))?.chart).toEqual(chart);
    await act(() => root.unmount()); root = createRoot(host);
    await show({ song: personal, chart: { ...chart, body: "[D]Different selected source" }, onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(fetch.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
    const found = onResult.mock.calls[0][0];
    expect(found.chart).toEqual(chart);
    expect(found.chart.lyricFormat).toBe(LYRIC_FORMAT);
    expect(ticksPerPulse(found.song.body)).toBe(3);
    expect(chordTimeline(found.song.body).map(event => event.beats)).toEqual([6, 6]);
    expect(personal.body).toBe("[D]Personal words");
  } finally { vi.useRealTimers(); }
});

it("resumes a legacy chart task with its body parser after new chart requests use occurrence text", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const legacy = { key: "C", bpm: 72, body: "{time: 4/4}\n[C] [G]" };
    setPending(pendingKey(song, "account-one"), { taskId: "legacy-body", startedAt: Date.now(), chart: legacy });
    const fetch = vi.spyOn(fas.proxy, "fetch").mockResolvedValue(json(200, {
      id: "legacy-body", status: "completed", result: { title: "Synthetic", body: "[C]Alpha [G]beta" }, sources: [],
    }));
    const onResult = vi.fn();
    await show({ chart: { ...legacy, lyricFormat: LYRIC_FORMAT }, onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult.mock.calls[0][0].chart).toEqual(legacy);
    expect(onResult.mock.calls[0][0].song.body).toContain("[C]Alpha [G]beta");
    expect(fetch.mock.calls.every(([, init]) => init?.method !== "POST")).toBe(true);
  } finally { vi.useRealTimers(); }
});

it("resumes an otherwise valid task when optional diagnostic metadata is corrupt", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    setPending(pendingKey(song, "account-one"), { taskId: "retained-task", startedAt: Date.now(), diagnostic: { version: 999 } as never });
    const fetch = vi.spyOn(fas.proxy, "fetch").mockImplementation(async () => json(200, {
      status: "completed", result: { title: "Synthetic", body: "[C]Synthetic text" },
    }));
    const onResult = vi.fn(); await show({ onResult });
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledOnce();
    expect(onResult.mock.calls[0][0].diagnostics.attempt).toMatchObject({ history: "legacy", context: { source: "unknown", prompt: "unknown" } });
    expect(fetch.mock.calls.every(([, init]) => init?.method !== "POST")).toBe(true);
  } finally { vi.useRealTimers(); }
});

it("retains a completed task after review handoff failure and retries opening it without another task", async () => {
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
    expect(button("Retry opening fetched result")).toBeTruthy();
    expect(diagnosticLog.mock.calls.at(-1)?.[1]).toMatchObject({ event: "review_failed" });
    await act(() => button("Retry opening fetched result")!.click());
    await act(() => vi.advanceTimersByTimeAsync(2100));
    expect(onResult).toHaveBeenCalledTimes(2);
    expect(diagnosticLog.mock.calls.filter(([, data]) => data.event === "task_terminal")).toHaveLength(1);
    expect(diagnosticLog.mock.calls.filter(([, data]) => data.event === "validation_accepted")).toHaveLength(1);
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

it("does not overwrite a newer pending task when a stopped observer finishes recording diagnostics", async () => {
  vi.useFakeTimers();
  try {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    let resolve: (response: Response) => void = () => {};
    vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>(done => { resolve = done; }));
    const key = pendingKey(song, "account-one"), onResult = vi.fn();
    setPending(key, { taskId: "earlier-task", startedAt: Date.now() });
    await show({ onResult }); await act(() => vi.advanceTimersByTimeAsync(2100));
    await show({ onResult, active: false });
    setPending(key, { taskId: "newer-task", startedAt: Date.now() });
    await act(async () => resolve(json(200, { status: "completed", result: { title: "Synthetic", body: "[C]Synthetic" } })));
    expect(onResult).not.toHaveBeenCalled();
    expect(getPending(key)?.taskId).toBe("newer-task");
  } finally { vi.useRealTimers(); }
});

it("keeps delayed POST context on its original account without logging or applying it under the next account", async () => {
  let current = { id: "account-one", login: "one" } as typeof fas.auth.user;
  const listeners = new Set<Parameters<typeof fas.auth.onChange>[0]>();
  vi.spyOn(fas.auth, "user", "get").mockImplementation(() => current);
  vi.spyOn(fas.auth, "onChange").mockImplementation(listener => { listeners.add(listener); return () => { listeners.delete(listener); }; });
  vi.spyOn(fas.keys, "has").mockResolvedValue(true);
  let resolve: (response: Response) => void = () => {};
  vi.spyOn(fas.proxy, "fetch").mockImplementation(() => new Promise<Response>(done => { resolve = done; }));
  const onResult = vi.fn();
  await show({ onResult });
  await act(() => button("Get lyrics from my agent")!.click());
  const count = diagnosticLog.mock.calls.length;
  expect(count).toBeGreaterThan(0);
  await act(() => {
    current = { id: "account-two", login: "two" } as typeof fas.auth.user;
    for (const listener of listeners) listener(current);
  });
  await act(async () => resolve(json(200, { id: "task_11111111-1111-4111-8111-111111111111", status: "running" })));
  expect(onResult).not.toHaveBeenCalled();
  expect(diagnosticLog).toHaveBeenCalledTimes(count);
  expect(getPending(pendingKey(song, "account-one"))?.diagnostic).toMatchObject({ history: "new", context: { source: "unknown" } });
  expect(getPending(pendingKey(song, "account-two"))).toBeUndefined();
  expect(JSON.stringify(diagnosticLog.mock.calls)).not.toMatch(/account-one|account-two|Wonderwall|Oasis/);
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
