// @vitest-environment happy-dom
import { lyricPages } from "./lyric-sources";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProxyNoGrantError } from "@freeappstore/sdk";
import { fas } from "./fas";
import {
  GIVE_UP_MS,
  LookupError,
  awaitLookup,
  buildTask,
  checkLookup,
  ensureConnected,
  getPending,
  lookupNote,
  nextDelay,
  setPending,
  startLookup,
  takeConnectResult,
} from "./agent";

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status });
const proxy = () => vi.spyOn(fas.proxy, "fetch");
const song = { title: "Wonderwall", artist: "Oasis" };
const copied = "Today is gonna be the day";
const found = { text: copied, url: "https://example.com/wonderwall", title: "Wonderwall lyrics" };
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
  it("asks for a copy-mode lookup: the agent points at the lyrics and never writes them", () => {
    const task = buildTask(song);
    expect(task).toEqual({ type: "web.extract", input: { mode: "copy", instruction: expect.any(String) } });
    expect(task.input.instruction).toContain('"Wonderwall" by Oasis');
    expect(task.input.instruction).toContain("Verify the song title and artist on the page itself");
    expect(task.input).not.toHaveProperty("formatRules");
    expect(task.input).not.toHaveProperty("schema");
  });
  it("uses individually checked lyric starting pages only for the matching song and artist", () => {
    expect(buildTask({ title: "Let it be!", artist: "The Beatles" }).input.instruction).toContain("https://www.thebeatles.com/let-it-be-1");
    expect(buildTask({ title: "Let It Be", artist: "Different Artist" }).input.instruction).not.toContain("thebeatles.com");
    expect(buildTask({ title: "Hey Jude", artist: "The Beatles" }).input.instruction).toContain("https://www.thebeatles.com/hey-jude");
    expect(buildTask({ title: "Hallelujah", artist: "Leonard Cohen" }).input.instruction).toContain("hallelujah-chords-64977");
  });
  it("sends the tested lyric pages in order, with the sites to skip (#101)", () => {
    const text = buildTask({ title: "Let It Be", artist: "The Beatles" }).input.instruction;
    const order = ["https://www.thebeatles.com/let-it-be-1", "https://www.azlyrics.com/lyrics/beatles/letitbe.html",
      "https://www.songfacts.com/lyrics/the-beatles/let-it-be", "https://www.musixmatch.com/lyrics/The-Beatles/Let-It-Be"];
    expect(order.map(url => text.indexOf(url))).toEqual([...order.map(url => text.indexOf(url))].sort((a, b) => a - b));
    expect(order.every(url => text.includes(url))).toBe(true);
    expect(text).toContain("Skip genius.com");
    expect(text).toContain("Do not reach AZLyrics through a search result");
  });
  it("builds each site's own address from the title and artist", () => {
    expect(lyricPages({ title: "Don't Stop Believin'", artist: "Journey" }).map(page => page.url)).toEqual([
      "https://www.azlyrics.com/lyrics/journey/dontstopbelievin.html",
      "https://www.songfacts.com/lyrics/journey/dont-stop-believin",
      "https://www.musixmatch.com/lyrics/Journey/Dont-Stop-Believin",
    ]);
    expect(lyricPages({ title: "Have You Ever Seen the Rain?", artist: "Creedence Clearwater Revival" })[0].url)
      .toBe("https://www.azlyrics.com/lyrics/creedenceclearwaterrevival/haveyoueverseentherain.html");
    expect(lyricPages({ title: "The Rain", artist: "The" })[0].url).toBe("https://www.azlyrics.com/lyrics/the/therain.html");
    expect(lyricPages({ title: "Song", artist: "" })).toEqual([]);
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
  it("returns the copied page text with only http(s) sources", async () => {
    const call = proxy().mockResolvedValue(json(200, done()));
    expect(await checkLookup("t1")).toEqual({ text: copied, sources: ["https://example.com/wonderwall"] });
    expect(call.mock.calls[0][0]).toBe("mcp.proagentstore.online/v1/instances/self/tasks/t1");
  });
  it("keeps the selected arrangement with the copied text for review", async () => {
    const chart = { key: "C", bpm: 72, body: "{time: 4/4}\n| [C] | [G] |" };
    proxy().mockResolvedValue(json(200, done()));
    expect(await checkLookup("t1", chart)).toMatchObject({ text: copied, chart });
  });
  it.each([{ title: "x" }, { text: "  " }, { text: "x".repeat(60001) }, null])("rejects a result without usable copied text (%j)", async (result) => {
    proxy().mockResolvedValue(json(200, done({ result })));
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
    ["bad_ref", "invalid"],
    ["no_text", "invalid"],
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
    expect(result?.text).toBe(copied);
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
    expect((await awaitLookup("t1", Date.now(), new AbortController().signal, sleep))?.text).toBe(copied);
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
      .toMatchObject({ text: copied });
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
  it("can recover an already-completed request after its polling deadline", async () => {
    proxy().mockResolvedValue(json(200, done()));
    expect(await awaitLookup("t1", 0, new AbortController().signal, async () => {}, () => GIVE_UP_MS + 1))
      .toMatchObject({ text: copied });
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
  it("names the pages the lyrics were copied from", () => {
    expect(lookupNote({ text: copied, sources: ["https://a.example/x", "https://b.example/y"] }))
      .toBe("Lyrics copied by your agent from: https://a.example/x https://b.example/y");
    expect(lookupNote({ text: copied, sources: [] })).toBe("Lyrics copied by your agent from the web.");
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
