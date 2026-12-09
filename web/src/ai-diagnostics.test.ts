// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ owner: "account-one", token: "synthetic-session", log: vi.fn(), fetch: vi.fn() }));
vi.mock("./App", () => ({ fas: { auth: { get user() { return { id: state.owner }; }, get token() { return state.token; } },
  log: { info: state.log, warn: state.log }, proxy: { fetch: state.fetch } } }));
import { createDiagnosticAttempt, recordDiagnostic, validDiagnosticAttempt, type LookupDiagnostics } from "./ai-diagnostics";
import { awaitLookup, checkLookup, GIVE_UP_MS, lookupDiagnosticFields, startLookup } from "./agent";
import { parseArrangementSong } from "./ai";
import { chartContext } from "./chart-context";
import { beatLesson } from "./beat-lessons";
import { catalogBySlug, catalogSong } from "./catalog";
import { newSong } from "./music";
import { LYRIC_FORMAT } from "./lyric-format";

const taskId = "task_11111111-1111-4111-8111-111111111111";
const source = { ...newSong(), title: "Synthetic private title", artist: "Synthetic private artist", body: "{time: 3/4}\n{pickup: 1}\n{beats: 1,3}\n[C]Synthetic private text [G]continued", key: "C", bpm: 90, capo: 2 };
const request = (): LookupDiagnostics => ({ owner: "account-one", attempt: { ...createDiagnosticAttempt(source, chartContext(source), { source: "saved", shift: 2, rate: 90, pulse: 1 }), taskId } });
const events = () => state.log.mock.calls.map(([, data]) => data as Record<string, any>);
const json = (body: unknown) => new Response(JSON.stringify(body));
beforeEach(() => { state.owner = "account-one"; state.token = "synthetic-session"; state.log.mockReset(); state.fetch.mockReset(); });

describe("AI request diagnostics", () => {
  it("freezes the selected standard clock and playback context independently from a customized saved copy", () => {
    const saved = { ...catalogSong(catalogBySlug("leonard-cohen-hallelujah")!), body: "{time: 4/4}\n[D]Synthetic personal text", key: "D", bpm: 72, capo: 4 };
    const standard = beatLesson(saved, "leonard-cohen-hallelujah")!;
    const chart = chartContext(standard.song, true, standard.wordCues, standard.cueOnly, standard.onsetAnchors)!;
    const attempt = createDiagnosticAttempt(saved, chart, { source: "standard", lessonVersion: standard.version, shift: 2, rate: 85, pulse: 3 });
    expect(attempt.context).toMatchObject({ source: "standard", lesson: standard.version, protocol: LYRIC_FORMAT, occurrences: 95, ticks: 672,
      pulse: 3, displayedPulse: 3, meters: ["12/8"], bpm: 72, key: "D", capo: 4, shift: 2, rate: 85 });
    chart.body = "[C]Synthetic changed source";
    expect(attempt.context.occurrences).toBe(95);
    const personal = createDiagnosticAttempt(saved, chartContext(saved), { source: "saved" });
    expect(personal.context).toMatchObject({ source: "saved", lesson: "none", occurrences: 1, ticks: 4, meters: ["4/4"] });
    expect(saved.body).toContain("Synthetic personal text");
    expect(JSON.stringify(attempt)).not.toMatch(/Synthetic|private|personal|account-one/);
  });
  it("leaves no-chart musical facts absent and old pending request context unknown", () => {
    const none = createDiagnosticAttempt(source);
    expect(none.context).toMatchObject({ source: "unprepared", protocol: "song-body-v1" });
    expect(none.context.occurrences).toBeUndefined();
    const legacy = createDiagnosticAttempt(source, chartContext(source), { source: "saved" }, true);
    expect(legacy).toMatchObject({ history: "legacy", context: { source: "unknown", lesson: "unknown", prompt: "unknown", protocol: "unknown", validation: "unknown" } });
    expect(legacy.context.occurrences).toBeUndefined();
    expect(validDiagnosticAttempt(JSON.parse(JSON.stringify(legacy)))).toBe(true);
  });
  it("retains frozen known historical revisions when a pending request resumes after an upgrade", () => {
    const diagnostics = request();
    Object.assign(diagnostics.attempt.context, { prompt: "lookup-2", validation: "arrangement-2", protocol: "occurrence-text-v2", lesson: "amazing-grace-bar-changes-1", source: "standard" });
    const resumed = { owner: diagnostics.owner, attempt: structuredClone(diagnostics.attempt) };
    recordDiagnostic(resumed, "resumed");
    expect(events()[0].context).toMatchObject({ prompt: "lookup-2", validation: "arrangement-2", protocol: "occurrence-text-v2", lesson: "amazing-grace-bar-changes-1", source: "standard" });
  });
  it("bounds mixed-meter context and explicitly reports incomplete meter summaries", () => {
    const body = ["2/4", "3/4", "4/4", "6/8", "12/8"].map(meter => `{time: ${meter}}\n[C]Synthetic`).join("\n");
    const attempt = createDiagnosticAttempt(source, chartContext({ ...source, body }));
    expect(attempt.context.meters).toHaveLength(4);
    expect(attempt.context.metersComplete).toBe(false);
  });
  it("projects only structural data and keeps every emitted event below the backend payload cap", () => {
    const diagnostics = request();
    Object.assign(diagnostics.attempt.context, { body: "Synthetic forbidden", lesson: "Synthetic forbidden", build: "Synthetic forbidden", meters: Array(5000).fill("4/4") });
    recordDiagnostic(diagnostics, "lookup_failed", { code: "Synthetic forbidden", category: "Synthetic forbidden", expected: Infinity,
      actual: 4, occurrence: 1, ...{ reason: "Synthetic forbidden", auth: "Synthetic forbidden" } });
    const data = events()[0];
    expect(data).toMatchObject({ event: "lookup_failed", code: "unknown", category: "unknown", actual: 4, occurrence: 1, context: { lesson: "unknown", build: "unknown" } });
    expect(JSON.stringify(data)).not.toMatch(/Synthetic|account-one|session|reason|auth|body/);
    expect(new TextEncoder().encode(JSON.stringify(data)).length).toBeLessThanOrEqual(3072);
    expect(data.context.meters).toHaveLength(4);
  });
  it("keeps ordered stable event identities and does not repeat already observed task/validation events", () => {
    const diagnostics = request();
    recordDiagnostic(diagnostics, "task_terminal", { status: "completed" }, true);
    recordDiagnostic(diagnostics, "task_terminal", { status: "completed" }, true);
    recordDiagnostic(diagnostics, "validation_accepted", {}, true);
    expect(events().map(event => [event.sequence, event.event])).toEqual([[1, "task_terminal"], [2, "validation_accepted"]]);
    expect(events()[0].eventId).toBe(`${diagnostics.attempt.attemptId}:${events()[0].observerId}:1`);
    const restored = { owner: diagnostics.owner, attempt: structuredClone(diagnostics.attempt) };
    recordDiagnostic(restored, "task_terminal", { status: "completed" }, true);
    expect(events()).toHaveLength(2);
  });
  it("distinguishes independent restored observers without claiming an atomic cross-tab sequence", async () => {
    const first = request(), second = structuredClone(first);
    recordDiagnostic(first, "task_terminal", { status: "completed" }, true);
    vi.resetModules();
    const anotherObserver = await import("./ai-diagnostics");
    anotherObserver.recordDiagnostic(second, "task_terminal", { status: "completed" }, true);
    const [one, two] = events();
    expect(one.sequence).toBe(1); expect(two.sequence).toBe(1);
    expect(one.observerId).not.toBe(two.observerId);
    expect(one.eventId).not.toBe(two.eventId);
    expect(one.observationKey).toBe(two.observationKey);
  });
  it("suppresses old-account and stale-generation callbacks, and logger failures never escape", () => {
    const diagnostics = request(); state.owner = "account-two";
    recordDiagnostic(diagnostics, "saved");
    state.owner = "account-one";
    recordDiagnostic({ ...diagnostics, canRecord: () => false }, "task_terminal", { status: "completed" });
    expect(state.log).not.toHaveBeenCalled();
    state.log.mockImplementation(() => { throw new Error("Synthetic logger unavailable"); });
    expect(() => recordDiagnostic(diagnostics, "saved")).not.toThrow();
    state.log.mockReset(); state.token = "";
    recordDiagnostic(diagnostics, "saved"); expect(state.log).not.toHaveBeenCalled();
  });
  it("links an additive proxy receipt without changing the PAGS task envelope", async () => {
    const diagnostics = request(); delete diagnostics.attempt.taskId;
    state.fetch.mockResolvedValue(new Response(JSON.stringify({ id: taskId }), { headers: { "X-FAS-Request-Id": "22222222-2222-4222-8222-222222222222", "X-FAS-Receipt-State": "quota_limited" } }));
    expect(await startLookup(source, undefined, undefined, false, diagnostics)).toBe(taskId);
    const [, init] = state.fetch.mock.calls[0];
    expect(init.headers["X-FAS-Attempt-Id"]).toBe(diagnostics.attempt.attemptId);
    expect(Object.keys(JSON.parse(init.body))).toEqual(["type", "input"]);
    expect(diagnostics.attempt.receiptId).toBe("22222222-2222-4222-8222-222222222222");
    expect(diagnostics.attempt.receiptState).toBe("quota_limited");
  });
  it("separates provider completion from app rejection without logging the result or raw reasons", async () => {
    const diagnostics = request();
    state.fetch.mockResolvedValue(json({ status: "completed", result: { title: "Synthetic", placements: [{ id: 0, text: "Synthetic private text" }] } }));
    await expect(checkLookup(taskId, chartContext(source), diagnostics)).rejects.toMatchObject({ kind: "timing", diagnostic: { code: "placement_count", expected: 2, actual: 1 } });
    expect(events().map(event => [event.event, event.code])).toEqual([["task_terminal", "none"], ["validation_rejected", "placement_count"]]);
    expect(JSON.stringify(events())).not.toMatch(/Synthetic|private/);
  });
  it.each(["provider_content_filter", "blocked", "budget_time", "budget_steps", "budget_tokens"])("preserves original task cause %s separately from its UI category", async code => {
    const diagnostics = request(); state.fetch.mockResolvedValue(json({ status: "failed", error: code, reason: "Synthetic private provider detail" }));
    let failure: unknown; try { await checkLookup(taskId, undefined, diagnostics); } catch (error) { failure = error; }
    expect(lookupDiagnosticFields(failure).code).toBe(code);
    expect(events()[0]).toMatchObject({ event: "task_terminal", code, status: "failed" });
    expect(JSON.stringify(events())).not.toContain("Synthetic");
  });
  it("distinguishes build rejection, malformed task, transport and polling deadline without raw messages", async () => {
    const diagnostics = request();
    const failures: unknown[] = [];
    try { await startLookup(source, "| [C] |\n".repeat(2000), undefined, false, diagnostics); } catch (error) { failures.push(error); }
    state.fetch.mockResolvedValueOnce(json({ status: "synthetic-malformed-state" }));
    try { await checkLookup(taskId, undefined, diagnostics); } catch (error) { failures.push(error); }
    state.fetch.mockRejectedValueOnce(new Error("Synthetic private network detail"));
    try { await startLookup(source, undefined, undefined, false, diagnostics); } catch (error) { failures.push(error); }
    state.fetch.mockResolvedValue(json({ status: "running" }));
    try { await awaitLookup(taskId, 0, new AbortController().signal, async () => {}, () => GIVE_UP_MS + 1, undefined, diagnostics); } catch (error) { failures.push(error); }
    for (const failure of failures) recordDiagnostic(diagnostics, "lookup_failed", lookupDiagnosticFields(failure));
    expect(events().map(event => event.code)).toEqual(["too_large", "malformed_task", "transport", "poll_timeout"]);
    expect(JSON.stringify(events())).not.toContain("Synthetic");
  });
});

describe("structural validator reasons", () => {
  const chart = "{time: 4/4}\n[C] [G]";
  it.each([
    [[], "placement_count"],
    [[{ id: 0, text: "Synthetic" }, { id: 0, text: "" }], "placement_duplicate"],
    [[{ id: 1, text: "Synthetic" }, { id: 0, text: "" }], "placement_order"],
    [[{ id: 0, text: "Synthetic" }, { id: 4, text: "" }], "placement_missing"],
    [[{ id: 0, text: "[C]Synthetic" }, { id: 1, text: "" }], "placement_text"],
    [[{ id: 0, text: "" }, { id: 1, text: "" }], "lyrics_empty"],
    [[{ id: 0, text: "x".repeat(6001) }, { id: 1, text: "" }], "placement_too_large"],
  ])("classifies invalid synthetic placements without error-message matching", (placements, code) => {
    let failure: unknown; try { parseArrangementSong({ title: "Synthetic", placements }, chart, LYRIC_FORMAT); } catch (error) { failure = error; }
    expect(failure).toMatchObject({ validation: { code } });
  });
  it.each([
    ["[C]Synthetic", "chord_count"], ["[D]Synthetic [G]text", "chord_changed"],
    ["{section: Synthetic}\n[C]Synthetic [G]text", "section_changed"],
  ])("keeps music guards with precise structural reasons", (body, code) => {
    expect(() => parseArrangementSong({ title: "Synthetic", body }, chart)).toThrow(expect.objectContaining({ validation: expect.objectContaining({ code }) }));
  });
});
