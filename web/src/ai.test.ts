import { afterEach, describe, expect, it, vi } from "vitest";
import { buildRequest, CLEANUP_MESSAGES, cleanUpSong, parseCleanup } from "./ai";
import { fas } from "./fas";
import { LYRIC_FORMAT } from "./lyric-format";
import { chordTimeline } from "./timeline";

const reply = (text: string, stop_reason = "end_turn") => ({
  stop_reason,
  content: [{ type: "text", text }],
});
// The source the AI points into: «0»Amazing «1»grace, «2»how «3»sweet
const source = "Menu Login\nG        C\nAmazing grace, how sweet\nRate this song";
const ok = { title: "Grace", artist: "Newton", key: "G", lines: [
  { section: "Verse" },
  { from: 4, to: 8, chords: [{ at: 4, chord: "G" }, { at: 5, chord: "C" }] },
] };
const song = { title: "Grace", artist: "Newton", key: "G", body: "{section: Verse}\n[G]Amazing [C]grace, how sweet" };

describe("AI clean-up parsing", () => {
  it("builds the song from source positions: the lyric words are copied, never written by AI", () => {
    expect(parseCleanup(reply(JSON.stringify(ok)), source)).toEqual(song);
  });
  it("accepts a fenced JSON block, chord-only lines, mid-word chords and omits bad optional fields", () => {
    const r = parseCleanup(reply("```json\n" + JSON.stringify({ title: " T ", key: "H#", lines: [
      { chords: ["G", "D/F#"] }, { from: 4, to: 6, chords: [{ at: "4+3", chord: "Em" }] },
    ] }) + "\n```"), source);
    expect(r).toEqual({ title: "T", body: "[G] [D/F#]\nAma[Em]zing grace," });
  });
  it.each([
    ["not json", reply("Sure! Here is the song")],
    ["array", reply("[1]")],
    ["missing title", reply(JSON.stringify({ lines: [{ from: 4, to: 5, chords: [] }] }))],
    ["no lines", reply(JSON.stringify({ title: "T", lines: [] }))],
    ["written lyrics", reply(JSON.stringify({ title: "T", body: "[G]Amazing grace" }))],
    ["a position past the source", reply(JSON.stringify({ title: "T", lines: [{ from: 4, to: 99, chords: [] }] }))],
    ["a backwards range", reply(JSON.stringify({ title: "T", lines: [{ from: 6, to: 4, chords: [] }] }))],
    ["a chord outside its line", reply(JSON.stringify({ title: "T", lines: [{ from: 4, to: 6, chords: [{ at: 7, chord: "G" }] }] }))],
    ["a chord that is not a chord", reply(JSON.stringify({ title: "T", lines: [{ from: 4, to: 6, chords: [{ at: 4, chord: "Hello" }] }] }))],
    ["a split past the word", reply(JSON.stringify({ title: "T", lines: [{ from: 4, to: 6, chords: [{ at: "4+8", chord: "G" }] }] }))],
    ["truncated", reply(JSON.stringify(ok), "max_tokens")],
    ["no content", { content: [] }],
    ["null", null],
  ])("rejects %s", (_n, input) => {
    expect(() => parseCleanup(input, source)).toThrow();
  });
  it("distinguishes a provider refusal and truncation even when a JSON prefix looks usable", () => {
    expect(() => parseCleanup(reply(JSON.stringify(ok), "refusal"), source)).toThrow(expect.objectContaining({ kind: "provider_content_filter", detail: "" }));
    for (const stop of ["max_tokens", "model_context_window_exceeded"])
      expect(() => parseCleanup(reply(JSON.stringify(ok), stop), source)).toThrow(expect.objectContaining({ kind: "truncated" }));
    expect(() => parseCleanup({ stop_reason: "refusal", content: [] }, source)).toThrow(expect.objectContaining({ kind: "provider_content_filter" }));
    expect(CLEANUP_MESSAGES.provider_content_filter).not.toMatch(/try again|retry|another model|paste instead/i);
    expect(CLEANUP_MESSAGES.truncated).toContain("cut off");
  });

  it("handles split text blocks and refuses an unfinished tool response", () => {
    const json = JSON.stringify(ok), middle = Math.floor(json.length / 2);
    expect(parseCleanup({ stop_reason: "end_turn", content: [
      { type: "text", text: json.slice(0, middle) }, { type: "text", text: json.slice(middle) },
    ] }, source)).toEqual(song);
    expect(() => parseCleanup(reply(json, "tool_use"), source)).toThrow(expect.objectContaining({ kind: "invalid" }));
  });

  it("removes only paired website labels and adds selected identity without changing lyric words", () => {
    const text = "\nLyrics\n\nAlpha, beta!\nGamma delta.\n\nSource: Test Archive\n";
    const chart = "{time: 3/4}\n{beats: 2,1}\n[C]Alpha [G]beta";
    const request = buildRequest(text, chart, false, { title: "Synthetic title", artist: "Test Artist" });
    expect(request.messages[0].content).toContain('<selected_song>\n{"title":"Synthetic title","artist":"Test Artist"}\n</selected_song>');
    expect(request.messages[0].content).toContain("[0:C]Alpha [1:G]beta");
    expect(request.messages[0].content).toContain("<source>\n\n«0»Alpha, «1»beta!\n«2»Gamma «3»delta.\n\n</source>");
    expect(request.messages[0].content).not.toContain("Lyrics\n");
    expect(request.messages[0].content).not.toContain("Source: Test Archive");
    expect(buildRequest("Lyrics\nAlpha beta").messages[0].content).toContain("«0»Lyrics\n«1»Alpha «2»beta");
    expect(buildRequest("Alpha beta\nSource: Test Archive").messages[0].content).toContain("«2»Source: «3»Test «4»Archive");
    expect(buildRequest("Alpha beta").messages[0].content).not.toContain("<selected_song>");
    expect(text).toContain("Lyrics"); // UI input is data and remains untouched.
    const clean = parseCleanup(reply(JSON.stringify({ title: "Synthetic title", placements: [{ id: 0, from: 0, to: 1 }, { id: 1, from: 1, to: 2 }] })), text, chart);
    expect(clean.body).toContain("[C]Alpha, [G]beta!");
    expect(chordTimeline(clean.body).map(({ chord, beats, meter }) => ({ chord, beats, meter })))
      .toEqual(chordTimeline(chart).map(({ chord, beats, meter }) => ({ chord, beats, meter })));
    expect(() => parseCleanup(reply(JSON.stringify({ title: "Synthetic title", placements: [{ id: 0, from: 0, to: 2 }] })), text, chart))
      .toThrow(expect.objectContaining({ kind: "timing" }));
  });
  it("refuses placements that carry written lyric text instead of positions", () => {
    const chart = "{time: 4/4}\n| [C] | [G] |";
    expect(() => parseCleanup(reply(JSON.stringify({ title: "T", placements: [{ id: 0, text: "Alpha " }, { id: 1, text: "beta" }] })), "Alpha beta", chart))
      .toThrow(expect.objectContaining({ kind: "timing" }));
  });
  it("lets a repeated chorus point back at the same source words", () => {
    const chart = "{time: 4/4}\n{section: Chorus}\n[C]one [G]two\n{section: Chorus}\n[C]one [G]two";
    const clean = parseCleanup(reply(JSON.stringify({ title: "T", placements: [
      { id: 0, from: 1, to: 2 }, { id: 1, from: 2, to: 3 }, { id: 2, from: 1, to: 2 }, { id: 3, from: 2, to: 3 },
    ] })), "[Chorus]\nSing along", chart);
    expect(clean.body.match(/\[C\]Sing \[G\]along/g)).toHaveLength(2);
    expect(clean.body).not.toContain("Chorus]");
  });

  it("sends pasted text as numbered data, capped, with no anthropic-version in the body", () => {
    const req = buildRequest("x ".repeat(35000));
    expect(req.messages[0].content).toContain("<source>\n«0»x «1»x");
    expect(req.messages[0].content).not.toContain("«30000»");
    expect(req.system).toMatch(/DATA ONLY/);
    expect(req.system).toMatch(/NEVER write lyrics/);
    expect(req).not.toHaveProperty("anthropic_version");
  });
  it("sends a song chart with pasted lyrics so chords are placed on them", () => {
    const req = buildRequest("lyrics", "{time: 4/4}\n| [C] |");
    expect(req.messages[0].content).toMatch(/^<chart>\n\{time: 4\/4\}/);
    expect(req.messages[0].content).toContain("<source>\n«0»lyrics");
    expect(req.system).toMatch(/fixed Chordbook arrangement/);
    expect(buildRequest("lyrics").system).not.toMatch(/fixed Chordbook arrangement/);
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
    await cleanUpSong(source, undefined, false, false, undefined, { title: "Known title", artist: "Known artist" });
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
