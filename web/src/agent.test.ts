// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProxyNoGrantError } from "@freeappstore/sdk";
import { fas } from "./App";
import { CHART_RULES, SYSTEM_PROMPT } from "./ai";
import {
  GIVE_UP_MS,
  LookupError,
  applyLookup,
  awaitLookup,
  buildTask,
  checkLookup,
  ensureConnected,
  getPending,
  nextDelay,
  setPending,
  startLookup,
  takeConnectResult,
} from "./agent";
import { fromChordPro, newSong, ticksPerPulse, toChordPro } from "./music";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status });
const proxy = () => vi.spyOn(fas.proxy, "fetch");
const song = { title: "Wonderwall", artist: "Oasis" };
const found = { title: "Wonderwall", artist: "Oasis", key: "Em", body: "[Em]Today" };
const done = (extra = {}) => ({
  id: "t1",
  status: "completed",
  result: found,
  sources: ["https://example.com/wonderwall", "javascript:alert(1)"],
  ...extra,
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("request building", () => {
  it("sends the song, the paste-and-clean rules unchanged, and the CleanSong schema", () => {
    const task = buildTask(song);
    expect(task.type).toBe("web.extract");
    expect(task.input.instruction).toContain('"Wonderwall" by Oasis');
    expect(task.input.formatRules).toContain(SYSTEM_PROMPT);
    expect(task.input.formatRules).not.toContain(CHART_RULES);
    expect(task.input.schema.required).toEqual(["title", "body"]);
    expect(Object.keys(task.input.schema.properties)).toEqual([
      "title",
      "artist",
      "key",
      "body",
    ]);
  });
  it("requests lyric text for an existing arrangement instead of searching for competing chords", () => {
    const chart = "{time: 4/4}\n{section: Verse}\nAlpha…\n| [C] | [G] |";
    const task = buildTask(song, chart);
    expect(task.input.instruction).toContain("fetch lyrics only, not another chord arrangement");
    expect(task.input.instruction).toContain("official artist or publisher lyric page");
    expect(task.input.instruction).toContain("move on immediately if a page is blocked");
    expect(task.input.formatRules).toContain("split it at those phrase anchors");
    expect(task.input.formatRules).toContain("never insert a dash between sung syllables");
    expect(task.input.instruction).toContain(chart);
  });
  it("uses individually checked lyric starting pages only for the matching song and artist", () => {
    const chart = "{time: 4/4}\n| [C] |";
    const known = buildTask({ title: "Let it be!", artist: "The Beatles" }, chart);
    expect(known.input.instruction).toContain("https://www.thebeatles.com/let-it-be-1");
    expect(known.input.instruction).toContain("Open and read it now, verify the song title and artist");
    expect(known.input.instruction).toContain("not arrangement provenance");
    expect(buildTask({ title: "Let It Be", artist: "Different Artist" }, chart).input.instruction).not.toContain("thebeatles.com");
    expect(buildTask({ title: "Hey Jude", artist: "The Beatles" }, chart).input.instruction).toContain("https://www.thebeatles.com/hey-jude");
    expect(buildTask({ title: "Hallelujah", artist: "Leonard Cohen" }, chart).input.instruction).toContain("hallelujah-chords-64977");
  });
  it("keeps complete charts and rejects oversized requests instead of cutting music", () => {
    const chart = "{time: 4/4}\n{comment: explanation}\n| [C] |";
    const task = buildTask(song, chart);
    expect(task.input.formatRules).toContain(SYSTEM_PROMPT + "\n" + CHART_RULES);
    expect(task.input.instruction).toContain("<chart>\n{time: 4/4}\n| [C] |\n</chart>");
    expect(task.input.instruction).not.toContain("explanation");
    expect(() => buildTask(song, "{time: 4/4}\n| [C] |\n".repeat(2000))).toThrow(expect.objectContaining({ kind: "too_large" }));
    expect(new TextEncoder().encode(task.input.formatRules).length).toBeLessThanOrEqual(8192);
  });
});

describe("starting and checking", () => {
  it("posts the task through the proxy to the grant's own instance", async () => {
    const call = proxy().mockResolvedValue(json(200, { id: "t1", status: "running" }));
    expect(await startLookup(song)).toBe("t1");
    const [url, init] = call.mock.calls[0];
    expect(url).toBe("mcp.proagentstore.online/v1/instances/self/tasks");
    expect(init?.method).toBe("POST");
    expect(JSON.parse(String(init?.body))).toEqual(buildTask(song));
  });
  it.each([
    [403, { error: "not_connected" }, "not_connected"],
    [403, { error: "grant_revoked" }, "not_connected"],
    [403, { error: "no_grant" }, "no_grant"],
    [403, { error: "path_not_allowed" }, "forbidden"],
    [403, { error: "app_mismatch" }, "forbidden"],
    [429, { error: "daily_cap_reached" }, "daily_cap"],
    [429, { error: "account_spend_limit: 24h ceiling" }, "spend_limit"],
    [503, { error: "runner_offline" }, "runner_offline"],
    [409, { error: "runner_outdated" }, "runner_outdated"],
    [409, { error: "instance_paused" }, "instance_paused"],
    [409, { error: "A web lookup is already running on this agent." }, "busy"],
    [500, { error: "boom" }, "failed"],
  ])("maps %i %j to %s", async (status, body, kind) => {
    proxy().mockResolvedValue(json(status, body));
    await expect(startLookup(song)).rejects.toMatchObject({ kind });
  });
  it("maps what proxy.fetch throws", async () => {
    proxy().mockRejectedValueOnce(new ProxyNoGrantError("proagentstore"));
    await expect(startLookup(song)).rejects.toMatchObject({ kind: "no_grant" });
    proxy().mockRejectedValueOnce(new Error("proxy.fetch: request was unauthorized."));
    await expect(startLookup(song)).rejects.toMatchObject({ kind: "signed_out" });
  });
  it("is still running while queued or running", async () => {
    proxy().mockResolvedValue(json(200, { id: "t1", status: "running" }));
    expect(await checkLookup("t1")).toBeNull();
  });
  it("validates the result with the clean-up parser and keeps only http(s) sources", async () => {
    const call = proxy().mockResolvedValue(json(200, done()));
    expect(await checkLookup("t1")).toEqual({
      song: found,
      sources: ["https://example.com/wonderwall"],
    });
    expect(call.mock.calls[0][0]).toBe("mcp.proagentstore.online/v1/instances/self/tasks/t1");
  });
  it("keeps the music validator's reason when fetched lyrics change the selected arrangement", async () => {
    const chart = { key: "C", bpm: 72, body: "{time: 4/4}\n{section: Verse}\n| [C] | [G] |" };
    proxy().mockResolvedValue(json(200, done({ result: { title: "Synthetic", body: "{section: Verse}\n[C]one" } })));
    await expect(checkLookup("t1", chart)).rejects.toMatchObject({
      kind: "timing", detail: "The AI changed the arrangement's chords or sections. Your saved song was not changed.",
    });
  });
  it("rejects a result that is not a song", async () => {
    proxy().mockResolvedValue(json(200, done({ result: { title: "x" } })));
    await expect(checkLookup("t1")).rejects.toMatchObject({ kind: "invalid" });
  });
  it.each([
    ["provider_content_filter", "provider_content_filter"],
    ["runner_offline", "runner_offline"],
    ["runner_outdated", "runner_outdated"],
    ["budget_time", "lookup_timeout"],
    ["budget_steps", "search_limit"],
    ["budget_tokens", "lookup_budget"],
    ["budget_spend", "lookup_budget"],
    ["budget_pool", "spend_limit"],
    ["schema_mismatch", "invalid"],
    ["no_source", "invalid"],
    ["blocked", "blocked"],
    ["cancelled", "cancelled"],
  ])("maps a failed task (%s) to %s", async (error, kind) => {
    proxy().mockResolvedValue(json(200, { id: "t1", status: "failed", error }));
    await expect(checkLookup("t1")).rejects.toMatchObject({ kind });
  });
});

describe("polling", () => {
  const running = () => json(200, { id: "t1", status: "running" });
  const sleeps = () => {
    const delays: number[] = [];
    return { delays, sleep: async (ms: number) => void delays.push(ms) };
  };
  it("backs off from 2s to 10s and returns the song", async () => {
    const { delays, sleep } = sleeps();
    const call = proxy();
    for (let i = 0; i < 6; i++) call.mockResolvedValueOnce(running());
    call.mockResolvedValueOnce(json(200, done()));
    const result = await awaitLookup("t1", Date.now(), new AbortController().signal, sleep);
    expect(result?.song.title).toBe("Wonderwall");
    expect(delays).toEqual([2000, 3000, 4500, 6750, 10000, 10000, 10000]);
    expect(nextDelay(10000)).toBe(10000);
  });
  it("gives up once the wait is over", async () => {
    proxy().mockResolvedValue(running());
    const start = 1_000;
    await expect(
      awaitLookup("t1", start, new AbortController().signal, async () => {}, () => start + GIVE_UP_MS + 1),
    ).rejects.toMatchObject({ kind: "timeout" });
  });
  it("stops quietly when cancelled", async () => {
    const control = new AbortController();
    const call = proxy().mockResolvedValue(running());
    const result = await awaitLookup("t1", Date.now(), control.signal, async () => control.abort());
    expect(result).toBeNull();
    expect(call).not.toHaveBeenCalled();
  });
  it("retries a dropped connection but not an answer from the server", async () => {
    const { sleep } = sleeps();
    proxy()
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(json(200, done()));
    expect((await awaitLookup("t1", Date.now(), new AbortController().signal, sleep))?.song.key).toBe("Em");
    proxy().mockReset().mockResolvedValue(json(404, { error: "not_found" }));
    await expect(
      awaitLookup("t1", Date.now(), new AbortController().signal, sleep),
    ).rejects.toBeInstanceOf(LookupError);
    const call = proxy().mockReset().mockRejectedValue(new TypeError("Failed to fetch"));
    await expect(
      awaitLookup("t1", Date.now(), new AbortController().signal, sleep),
    ).rejects.toMatchObject({ kind: "check_failed", diagnostic: { code: "transport" } });
    expect(call).toHaveBeenCalledTimes(3);
  });
  it("retries server availability failures while keeping a malformed read distinct from a terminal task", async () => {
    const call = proxy().mockResolvedValueOnce(json(503, { error: "temporarily_unavailable" }))
      .mockResolvedValueOnce(json(200, done()));
    expect(await awaitLookup("t1", Date.now(), new AbortController().signal, async () => {}))
      .toMatchObject({ song: found });
    expect(call).toHaveBeenCalledTimes(2);
    call.mockReset().mockResolvedValue(json(200, { status: "unexpected" }));
    await expect(awaitLookup("t1", Date.now(), new AbortController().signal, async () => {}))
      .rejects.toMatchObject({ kind: "check_failed", diagnostic: { code: "malformed_task" } });
    expect(call).toHaveBeenCalledTimes(1);
  });
  it.each(["blocked", "cancelled", "failed"])("does not poll a terminal %s reply again", async (error) => {
    const call = proxy().mockResolvedValue(json(200, {
      id: "t1", status: error === "cancelled" ? "cancelled" : "failed", error,
      reason: "Synthetic terminal diagnostic",
    }));
    await expect(awaitLookup("t1", Date.now(), new AbortController().signal, async () => {}))
      .rejects.toBeInstanceOf(LookupError);
    expect(call).toHaveBeenCalledTimes(1);
  });
});

describe("resume and saving", () => {
  it("validates the selected arrangement and retains its clock/key through save and export", async () => {
    const chart = { key: "D", bpm: 168, body: "{time: 12/8}\n{pulse: 3}\n{beats: 6,6}\n[D]source [A]source" };
    proxy().mockResolvedValue(json(200, done({ result: { title: "Synthetic", key: "C", body: "{key: C}\n{tempo: 60}\n{capo: 9}\n[D]one [A]two" } })));
    const fetched = (await checkLookup("t1", chart))!;
    const personal = Object.freeze({ ...newSong(), key: "G", bpm: 60, capo: 2, body: "[G]My custom words" });
    const saved = applyLookup(personal, fetched);
    expect(saved).toMatchObject({ key: "D", bpm: 168, capo: 2 });
    expect(saved.body).not.toMatch(/\{(?:key|tempo|capo):/);
    expect(ticksPerPulse(saved.body)).toBe(3);
    const imported = fromChordPro(toChordPro(saved));
    expect(imported).toMatchObject({ key: "D", bpm: 168, capo: 2 });
    expect(imported.body).toBe(saved.body);
    expect(personal.body).toBe("[G]My custom words");
  });

  it("can recover an already-completed request after its polling deadline", async () => {
    proxy().mockResolvedValue(json(200, done()));
    expect(await awaitLookup("t1", 0, new AbortController().signal, async () => {}, () => GIVE_UP_MS + 1))
      .toMatchObject({ song: found });
  });

  it("keeps a pending task per song until it is cleared", () => {
    expect(getPending("a")).toBeUndefined();
    setPending("a", { taskId: "t1", startedAt: 5 });
    setPending("b", { taskId: "t2", startedAt: 6 });
    expect(getPending("a")).toEqual({ taskId: "t1", startedAt: 5 });
    setPending("a", null);
    expect(getPending("a")).toBeUndefined();
    expect(getPending("b")).toEqual({ taskId: "t2", startedAt: 6 });
    setPending("b", null);
    expect(localStorage.length).toBe(0);
  });
  it("saves an editable personal song that keeps its identity and names the source", () => {
    const base = { ...newSong(), title: "Wonderwall", artist: "Oasis", kind: "starter" as const, labels: ["Rock"] };
    const saved = applyLookup(base, { song: found, sources: ["https://a.example/x", "https://b.example/y"] });
    expect(saved).toMatchObject({
      id: base.id,
      title: "Wonderwall",
      key: "Em",
      body: "[Em]Today",
      kind: "original",
      labels: ["Rock"],
      note: "Fetched by your agent from: https://a.example/x https://b.example/y Timing has not been checked against a selected arrangement.",
    });
  });
});

describe("connecting", () => {
  it("does not connect again when ProAgentStore is already connected", async () => {
    vi.spyOn(fas.keys, "has").mockResolvedValue(true);
    const connect = vi.spyOn(fas.keys, "connect").mockResolvedValue();
    expect(await ensureConnected()).toBe(true);
    expect(connect).not.toHaveBeenCalled();
  });
  it("sends the user to connect when there is no grant", async () => {
    const has = vi.spyOn(fas.keys, "has").mockResolvedValue(false);
    const connect = vi.spyOn(fas.keys, "connect").mockResolvedValue();
    expect(await ensureConnected()).toBe(false);
    expect(has).toHaveBeenCalledWith("proagentstore");
    expect(connect).toHaveBeenCalledWith("proagentstore");
  });
  it.each(["connected", "denied", "error"])("reads %s from the return address and cleans it", (r) => {
    history.replaceState(null, "", `/song/wonderwall?x=1&fas_connect=proagentstore&fas_connect_result=${r}#h`);
    expect(takeConnectResult()).toBe(r);
    expect(location.pathname + location.search + location.hash).toBe("/song/wonderwall?x=1#h");
    expect(takeConnectResult()).toBeNull();
  });
  it("ignores another provider", () => {
    history.replaceState(null, "", "/?fas_connect=other&fas_connect_result=connected");
    expect(takeConnectResult()).toBeNull();
    expect(location.search).toContain("fas_connect=other");
  });
});
