import { describe, expect, it } from "vitest";
import { desktopSongTools, remoteSongTools, type DesktopSongSnapshot } from "./desktop-song-tools";
import { newSong, type Song } from "./music";
import { songSlug } from "./catalog";

const saved = () => ({ ...newSong(), id: "private-adele-copy", title: "Someone Like You", artist: "Adele", kind: "original" as const,
  body: "{time: 3/4}\n{section: Personal verse}\n[D]Private alpha [A]beta", key: "D", bpm: 72, capo: 3,
  note: "My private provenance", labels: ["Private label"], unexpectedCredential: "NEVER_RETURN" });
function fixture(songs: Song[] = [saved()]) {
  const state: DesktopSongSnapshot = { songs, selected: songs[0], playback: {} };
  const tools = desktopSongTools(() => state);
  const call = (name: string, args: Record<string, unknown> = {}) => tools.find(tool => tool.name === name)!.handler(args);
  return { state, tools, call };
}
describe("read-only local desktop song tools", () => {
  it("offers only named read tools and bounded metadata search without lyric or unrelated data", () => {
    const { call, tools } = fixture();
    expect(tools.map(tool => tool.name)).toEqual(["list_songs", "read_song"]);
    const result = call("list_songs", { query: "adèle" });
    expect(result).toMatchObject({ total: 1, songs: [{ id: "private-adele-copy", title: "Someone Like You", artist: "Adele" }], nextOffset: null });
    expect(JSON.stringify(result)).not.toMatch(/Private alpha|My private provenance|Private label|NEVER_RETURN|body|auth|token/i);
    expect(call("list_songs", { query: "missing" })).toMatchObject({ total: 0, songs: [] });
    expect(() => call("list_songs", { limit: 51 })).toThrow();
    expect(() => call("list_songs", { offset: -1 })).toThrow();
    expect(() => call("list_songs", { query: "x".repeat(161) })).toThrow();
    expect(() => call("list_songs", { query: 12 })).toThrow();
  });
  it("pages saved identities and reads the latest snapshot instead of a stale mount-time library", () => {
    const songs = Array.from({ length: 55 }, (_, id) => ({ ...saved(), id: `song-${id}` }));
    const { call, state } = fixture(songs);
    expect(call("list_songs", { limit: 50 })).toMatchObject({ total: 55, nextOffset: 50 });
    expect(call("list_songs", { offset: 50, limit: 50 })).toMatchObject({ songs: expect.any(Array), nextOffset: null });
    state.songs = [{ ...saved(), body: "[D]Newly saved personal words" }];
    expect(call("read_song", { id: "private-adele-copy" })).toMatchObject({ body: { text: "[D]Newly saved personal words" } });
    expect(() => call("read_song", { id: "song-0" })).toThrow(/not in this window/);
  });
  it("defaults to the actual private saved copy and distinguishes the displayed standard and its version", () => {
    const { call, state } = fixture();
    const result = call("read_song", { id: "private-adele-copy" });
    expect(result).toMatchObject({ selected: true, view: "saved", source: "My saved lyrics", lessonVersion: null,
      standardVersion: "adele-someone-like-you-bar-changes-1", arrangement: { key: "D", bpm: 72, capo: 3, occurrences: 2, ticks: 6 },
      body: { text: saved().body }, note: "My private provenance" });
    expect(JSON.stringify(result)).not.toContain("NEVER_RETURN");
    const displayed = call("read_song", { id: "private-adele-copy", view: "displayed" });
    expect(displayed).toMatchObject({ view: "standard", source: "Standard chord chart: Someone Like You", lessonVersion: "adele-someone-like-you-bar-changes-1", arrangement: { occurrences: 118, ticks: 304 } });
    expect(JSON.stringify(displayed)).not.toContain("Private alpha");
    state.playback = { [songSlug(state.songs[0])]: { shift: 2, rate: 90, source: "saved", pulse: 1 } };
    expect(call("read_song", { id: "private-adele-copy", view: "displayed" })).toMatchObject({ view: "saved", source: "My saved lyrics", playback: { shift: 2, rate: 90, source: "saved", pulse: 1 } });
    expect(saved().body).toContain("Private alpha");
  });
  it("bounds each private response and rejects unknown songs and malformed requests", () => {
    const { call } = fixture([{ ...saved(), body: Array(250).fill("[D]Synthetic words").join("\n") }]);
    expect(call("read_song", { id: "private-adele-copy" })).toMatchObject({ body: { startLine: 0, endLine: 200, totalLines: 250, nextLine: 200 } });
    expect(call("read_song", { id: "private-adele-copy", startLine: 200, lineCount: 50 })).toMatchObject({ body: { startLine: 200, endLine: 250, nextLine: null } });
    expect(() => call("read_song", { id: "missing" })).toThrow(/list_songs/);
    expect(() => call("read_song", { id: "private-adele-copy", view: "anything" })).toThrow();
    expect(() => call("read_song", { id: "private-adele-copy", startLine: 251 })).toThrow();
    expect(() => call("read_song", { id: "private-adele-copy", lineCount: 201 })).toThrow();
    const large = fixture([{ ...saved(), body: "[D]" + "x".repeat(40001) }]);
    expect(() => large.call("read_song", { id: "private-adele-copy" })).toThrow(/40,000/);
    const excessiveMetadata = fixture([{ ...saved(), id: "x".repeat(10000), title: "t".repeat(10000), artist: "a".repeat(10000) }]);
    const metadata = excessiveMetadata.call("list_songs");
    expect(metadata).toMatchObject({ songs: [{ id: null, title: "t".repeat(160), artist: "a".repeat(160) }] });
    expect(JSON.stringify(metadata).length).toBeLessThan(2000);
  });
});

describe("remote song tools", () => {
  const big = { ...newSong(), id: "big", title: "Big", artist: "Synthetic", body: Array.from({ length: 200 }, (_, i) => `[G]synthetic line ${i} ${"x".repeat(60)}`).join("\n"), note: "n".repeat(5000) };
  const tools = remoteSongTools(() => ({ songs: [big], selected: big, playback: {} }));
  const call = (name: string, args: Record<string, unknown>) => tools.find(tool => tool.name === name)!.handler(args, { signal: new AbortController().signal, deadline: 0 }) as Record<string, any>;
  it("are read-only and keep every reply under the relay's 12 KiB limit", () => {
    expect(tools.every(tool => tool.readOnly && !tool.destructive)).toBe(true);
    const page = call("read_song", { id: "big" });
    expect(new TextEncoder().encode(JSON.stringify(page)).length).toBeLessThan(12 * 1024);
    expect(page.body.nextLine).toBeGreaterThan(0);
    expect(call("read_song", { id: "big", startLine: page.body.nextLine }).body.startLine).toBe(page.body.nextLine);
  });
  it("return errors as { error } instead of throwing", () => {
    expect(call("read_song", { id: "missing" })).toEqual({ error: expect.stringContaining("not in this window/tab") });
  });
});
