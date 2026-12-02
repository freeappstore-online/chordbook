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
  const reply = (status: number, body: unknown) =>
    vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify(body), { status }));
  const signedIn = () => {
    vi.spyOn(fas.auth, "token", "get").mockReturnValue("t");
    return vi.spyOn(fas.auth, "signOut").mockImplementation(() => {});
  };
  it("says signed out without calling the proxy when there is no session", async () => {
    vi.spyOn(fas.auth, "token", "get").mockReturnValue(null);
    const call = vi.spyOn(globalThis, "fetch");
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "signed_out",
    });
    expect(call).not.toHaveBeenCalled();
  });
  it("reports a rejected API key without signing the user out", async () => {
    const signOut = signedIn();
    reply(401, {
      type: "error",
      error: { type: "authentication_error", message: "invalid x-api-key" },
    });
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "bad_key",
      detail: "invalid x-api-key",
    });
    expect(signOut).not.toHaveBeenCalled();
  });
  it("signs out and shows the reason when the platform rejects the session", async () => {
    const signOut = signedIn();
    reply(401, { error: "session revoked" });
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "signed_out",
      detail: "session revoked",
    });
    expect(signOut).toHaveBeenCalled();
  });
  it("asks for a key only when the proxy says there is none", async () => {
    signedIn();
    reply(403, { error: "no_key" });
    await expect(cleanUpSong("x")).rejects.toMatchObject({ kind: "no_key" });
  });
  it("shows the status and reason of any other failure", async () => {
    signedIn();
    reply(502, { error: "upstream response too large" });
    await expect(cleanUpSong("x")).rejects.toMatchObject({
      kind: "failed",
      detail: "HTTP 502: upstream response too large",
    });
  });
});
