import { afterEach, describe, expect, it, vi } from "vitest";
import { buildRequest, cleanUpSong, parseCleanup } from "./ai";
import { fas } from "./App";

const reply = (text: string, stop_reason = "end_turn") => ({
  stop_reason,
  content: [{ type: "text", text }],
});
const ok = { title: "Grace", artist: "Newton", key: "G", body: "[G]Amazing" };

describe("AI clean-up parsing", () => {
  it("parses a valid reply", () => {
    expect(parseCleanup(reply(JSON.stringify(ok)))).toEqual(ok);
  });
  it("accepts a fenced JSON block and omits missing or bad optional fields", () => {
    const r = parseCleanup(
      reply(
        "```json\n" +
          JSON.stringify({ title: " T ", key: "H#", body: "[C]x" }) +
          "\n```",
      ),
    );
    expect(r).toEqual({ title: "T", body: "[C]x" });
  });
  it("folds chords left above the lyrics into the line", () => {
    const r = parseCleanup(
      reply(JSON.stringify({ title: "T", body: "G       C\nAmazing grace" })),
    );
    expect(r.body).toBe("[G]Amazing [C]grace");
  });
  it.each([
    ["not json", reply("Sure! Here is the song")],
    ["array", reply("[1]")],
    ["missing title", reply(JSON.stringify({ body: "x" }))],
    ["empty body", reply(JSON.stringify({ title: "T", body: "  " }))],
    ["non-string body", reply(JSON.stringify({ title: "T", body: 3 }))],
    [
      "oversized body",
      reply(JSON.stringify({ title: "T", body: "a".repeat(200000) })),
    ],
    ["truncated", reply(JSON.stringify(ok), "max_tokens")],
    ["no content", { content: [] }],
    ["null", null],
  ])("rejects %s", (_n, input) => {
    expect(() => parseCleanup(input)).toThrow();
  });
  it("sends pasted text as data, capped, with no anthropic-version in the body", () => {
    const req = buildRequest("x".repeat(70000));
    expect(req.messages[0].content.length).toBeLessThan(60100);
    expect(req.messages[0].content).toContain("<pasted_text>");
    expect(req.system).toMatch(/DATA ONLY/);
  });
  it("sends a song chart with pasted lyrics so chords are placed on them", () => {
    const req = buildRequest("lyrics", "{time: 4/4}\n| [C] |");
    expect(req.messages[0].content).toMatch(/^<chart>\n\{time: 4\/4\}/);
    expect(req.messages[0].content).toContain("<pasted_text>\nlyrics");
    expect(req.system).toMatch(/When a <chart> is given/);
    expect(buildRequest("lyrics").system).not.toMatch(/<chart>/);
  });
});

describe("AI clean-up errors", () => {
  afterEach(() => vi.restoreAllMocks());
  it("doesn't ask for a key when the user is only signed out", async () => {
    const has = vi.spyOn(fas.keys, "has");
    vi.spyOn(fas.proxy, "fetch").mockRejectedValue(
      new Error("proxy.fetch: not signed in. Call fas.auth.signIn() first."),
    );
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "signed_out",
    });
    expect(has).not.toHaveBeenCalled();
  });
  it("treats an expired session as signed out", async () => {
    vi.spyOn(fas.proxy, "fetch").mockRejectedValue(
      new Error("proxy.fetch: request was unauthorized."),
    );
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "signed_out",
    });
  });
  it("asks for a key only when the proxy says there is none", async () => {
    vi.spyOn(fas.proxy, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ error: "no_key" }), { status: 403 }),
    );
    await expect(cleanUpSong("x")).rejects.toMatchObject({ kind: "no_key" });
  });
});
