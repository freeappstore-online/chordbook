import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanUpSong } from "./ai";
import { fas } from "./App";

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}
// «0»Supplied «1»words: the reply gives positions; the words come from the paste.
const song = { title: "Synthetic", body: "[C]Supplied words" };
const success = { stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ title: "Synthetic", lines: [{ from: 0, to: 2, chords: [{ at: 0, chord: "C" }] }] }) }] };
const response = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });

function session() {
  let token: string | null = "first-session";
  let id = "first-account";
  vi.spyOn(fas.auth, "token", "get").mockImplementation(() => token);
  vi.spyOn(fas.auth, "user", "get").mockImplementation(() => ({ id, login: id }) as never);
  const signOut = vi.spyOn(fas.auth, "signOut").mockImplementation(() => {});
  return { signOut, change(nextToken: string | null, nextId = "next-account") { token = nextToken; id = nextId; } };
}
afterEach(() => vi.restoreAllMocks());

describe("AI paste session ownership", () => {
  it.each([
    ["new account", "next-session", "next-account"],
    ["sign out", null, ""],
    ["new token for same account", "renewed-session", "first-account"],
    ["changed principal", "first-session", "next-account"],
  ])("discards success after %s", async (_label, token, id) => {
    const auth = session(), pending = deferred<Response>();
    vi.spyOn(globalThis, "fetch").mockReturnValue(pending.promise);
    const result = cleanUpSong("Supplied words");
    auth.change(token, id);
    pending.resolve(response(200, success));
    await expect(result).rejects.toMatchObject({ kind: "account_changed", detail: "" });
    expect(auth.signOut).not.toHaveBeenCalled();
  });

  it("checks ownership again after an asynchronous body read", async () => {
    const auth = session(), body = deferred<unknown>();
    const json = vi.fn(() => body.promise);
    vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: true, status: 200, json } as unknown as Response);
    const result = cleanUpSong("Supplied words");
    await vi.waitFor(() => expect(json).toHaveBeenCalled());
    auth.change("next-session");
    body.resolve(success);
    await expect(result).rejects.toMatchObject({ kind: "account_changed", detail: "" });
    expect(auth.signOut).not.toHaveBeenCalled();
  });

  it.each([
    [401, { error: "Private previous session diagnostics" }],
    [401, { type: "error", error: { type: "authentication_error", message: "Private previous key diagnostics" } }],
    [403, { error: "provider_content_filter", message: "Private previous provider diagnostics" }],
  ])("discards previous-session HTTP %i without changing the new sign-in", async (status, body) => {
    const auth = session(), pending = deferred<Response>();
    vi.spyOn(globalThis, "fetch").mockReturnValue(pending.promise);
    const result = cleanUpSong("Supplied words");
    auth.change("next-session");
    pending.resolve(response(status, body));
    await expect(result).rejects.toMatchObject({ kind: "account_changed", detail: "" });
    expect(auth.signOut).not.toHaveBeenCalled();
  });

  it("does not expose a previous-session network error", async () => {
    const auth = session(), pending = deferred<Response>();
    vi.spyOn(globalThis, "fetch").mockReturnValue(pending.promise);
    const result = cleanUpSong("Supplied words");
    auth.change("next-session");
    pending.reject(new Error("Private previous network diagnostics"));
    await expect(result).rejects.toMatchObject({ kind: "account_changed", detail: "" });
    expect(auth.signOut).not.toHaveBeenCalled();
  });

  it("accepts the response while its session remains signed in", async () => {
    const auth = session();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(response(200, success));
    await expect(cleanUpSong("Supplied words")).resolves.toEqual(song);
    expect(auth.signOut).not.toHaveBeenCalled();
  });
});
