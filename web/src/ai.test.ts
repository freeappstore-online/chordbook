import { afterEach, describe, expect, it, vi } from "vitest";
import { buildRequest, CLEANUP_MESSAGES, cleanUpSong, parseCleanup } from "./ai";
import { fas } from "./App";
import { LYRIC_FORMAT } from "./lyric-format";
import { chordTimeline } from "./music";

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
  it("distinguishes a provider refusal and truncation even when a JSON prefix looks usable", () => {
    expect(() => parseCleanup(reply(JSON.stringify(ok), "refusal"))).toThrow(expect.objectContaining({ kind: "provider_content_filter", detail: "" }));
    for (const stop of ["max_tokens", "model_context_window_exceeded"])
      expect(() => parseCleanup(reply(JSON.stringify(ok), stop))).toThrow(expect.objectContaining({ kind: "truncated" }));
    expect(() => parseCleanup({ stop_reason: "refusal", content: [] })).toThrow(expect.objectContaining({ kind: "provider_content_filter" }));
    expect(CLEANUP_MESSAGES.provider_content_filter).not.toMatch(/try again|retry|another model|paste instead/i);
    expect(CLEANUP_MESSAGES.truncated).toContain("cut off");
  });

  it("handles split text blocks and refuses an unfinished tool response", () => {
    const json = JSON.stringify(ok), middle = Math.floor(json.length / 2);
    expect(parseCleanup({ stop_reason: "end_turn", content: [
      { type: "text", text: json.slice(0, middle) }, { type: "text", text: json.slice(middle) },
    ] })).toEqual(ok);
    expect(() => parseCleanup(reply(json, "tool_use"))).toThrow(expect.objectContaining({ kind: "invalid" }));
  });

  it("removes only paired website labels and adds selected identity without changing lyric words", () => {
    const text = "\nLyrics\n\nAlpha, beta!\nGamma delta.\n\nSource: Test Archive\n";
    const chart = "{time: 3/4}\n{beats: 2,1}\n[C]Alpha [G]beta";
    const request = buildRequest(text, chart, LYRIC_FORMAT, false, { title: "Synthetic title", artist: "Test Artist" });
    expect(request.messages[0].content).toContain('<selected_song>\n{"title":"Synthetic title","artist":"Test Artist"}\n</selected_song>');
    expect(request.messages[0].content).toContain("[0:C]Alpha [1:G]beta");
    expect(request.messages[0].content).toContain("<pasted_text>\n\nAlpha, beta!\nGamma delta.\n\n</pasted_text>");
    expect(request.messages[0].content).not.toContain("Lyrics\n");
    expect(request.messages[0].content).not.toContain("Source: Test Archive");
    expect(buildRequest("Lyrics\nAlpha beta").messages[0].content).toContain("Lyrics\nAlpha beta");
    expect(buildRequest("Alpha beta\nSource: Test Archive").messages[0].content).toContain("Alpha beta\nSource: Test Archive");
    expect(buildRequest("Alpha beta").messages[0].content).not.toContain("<selected_song>");
    expect(text).toContain("Lyrics"); // UI input is data and remains untouched.
    const clean = parseCleanup(reply(JSON.stringify({ title: "Synthetic title", placements: [{ id: 0, text: "Alpha " }, { id: 1, text: "beta" }] })), chart, LYRIC_FORMAT);
    expect(chordTimeline(clean.body).map(({ chord, beats, meter }) => ({ chord, beats, meter })))
      .toEqual(chordTimeline(chart).map(({ chord, beats, meter }) => ({ chord, beats, meter })));
    expect(() => parseCleanup(reply(JSON.stringify({ title: "Synthetic title", placements: [{ id: 0, text: "Alpha beta" }] })), chart, LYRIC_FORMAT))
      .toThrow(expect.objectContaining({ kind: "timing" }));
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
  it("keeps a missing app consent distinct from a missing key or sign-in", async () => {
    const signOut = signedIn();
    reply(403, { error: "no_grant", provider: "anthropic", message: "This app is not allowed to use your anthropic key." });
    await expect(cleanUpSong("Alpha beta")).rejects.toMatchObject({ kind: "no_grant", detail: "" });
    expect(signOut).not.toHaveBeenCalled();
    expect(CLEANUP_MESSAGES.no_grant).toContain("Give Chordbook permission");
    expect(CLEANUP_MESSAGES.no_grant).not.toMatch(/only.*owner/i);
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
  it("maps a structured policy refusal without retrying or signing out", async () => {
    const signOut = signedIn();
    const call = reply(403, { error: "provider_content_filter", message: "Private provider explanation" });
    await expect(cleanUpSong("Synthetic text")).rejects.toMatchObject({ kind: "provider_content_filter", detail: "" });
    expect(call).toHaveBeenCalledTimes(1);
    expect(signOut).not.toHaveBeenCalled();
  });

  it("passes selected identity with one direct paste request", async () => {
    signedIn();
    const call = reply(200, { content: [{ type: "text", text: JSON.stringify(ok) }], stop_reason: "end_turn" });
    await cleanUpSong("Synthetic text", undefined, undefined, false, false, undefined, { title: "Known title", artist: "Known artist" });
    const sent = JSON.parse(String(call.mock.calls[0][1]?.body));
    expect(sent.messages[0].content).toContain('<selected_song>\n{"title":"Known title","artist":"Known artist"}');
    expect(call).toHaveBeenCalledTimes(1);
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
