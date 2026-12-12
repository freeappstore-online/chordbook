import { ProxyNoGrantError } from "@freeappstore/sdk";
import { fas } from "./fas";
import { MAX_PASTE } from "./ai";
import type { ChartContext } from "./ai-chart";
import { PROVIDER, type Lookup } from "./lookup-state";
export { PROVIDER, getPending, lookupNote, pendingKey, setPending, takeConnectResult } from "./lookup-state";
export type { Lookup, Pending } from "./lookup-state";
import type { Song } from "./song";
import { AVOID_CHORD_SITES, AVOID_LYRIC_SITES, chordSearches, lyricPages, lyricSourceHints } from "./lyric-sources";
import { diagnosticReceipt, recordDiagnostic, type DiagnosticFields, type LookupDiagnostics } from "./ai-diagnostics";

// "Get lyrics from my agent": a web.extract copy-mode task on the user's own
// ProAgentStore agent, run through the FAS proxy with the OAuth grant from
// fas.keys.connect. The agent only finds the page and points at the lyrics;
// ProAgentStore copies that text verbatim and no AI writes lyrics (#96).
// Paste with AI then parses the copied text like any pasted page.
const TASKS = "mcp.proagentstore.online/v1/instances/self/tasks";
// The agent's own limit is 3 minutes; this is how long we wait before giving up.
export const GIVE_UP_MS = 5 * 60_000;
export const FIRST_DELAY_MS = 2000;
export const MAX_DELAY_MS = 10000;
// Consecutive failed checks tolerated before the lookup counts as failed.
const MAX_CHECK_ERRORS = 3;
const MAX_SOURCES = 3;

export function buildTask(song: Pick<Song, "title" | "artist">) {
  const name = `"${song.title}"${song.artist ? ` by ${song.artist}` : ""}`;
  const pages = lyricPages(song);
  const hints = pages.length ? [] : lyricSourceHints(song);
  // The tested site order (#101): open pages directly, search only as a fallback.
  const instruction = `Find a web page that shows the complete lyrics of the song ${name}. Verify the song title and artist on the page itself: a search snippet or a page for another song does not count. If a page is blocked, missing or incomplete, move on.` +
    (pages.length ? ` Open these pages directly, in this order, and use the first one that shows the complete lyrics: ${pages.map((page, i) => `${i + 1}) ${page.url}`).join(" ")}. Do not reach AZLyrics through a search result: its search links go through a redirect that blocks.` : "") +
    (hints.length ? ` Start with this previously checked page: ${hints.join(" ")}.` : "") +
    ` If none of them works, search the web; good sources are elyrics.net, lyrics.az and lyrics.com, and hymnary.org or hymnal.net for hymns. Skip ${AVOID_LYRIC_SITES.join(", ")}: they block automated visitors or no longer exist.`;
  return { type: "web.extract", input: { mode: "copy", instruction } };
}

// "Find and add" (#112): the same verbatim copy, from a page with chords.
export function buildChordTask(song: Pick<Song, "title" | "artist">) {
  const name = `"${song.title}"${song.artist ? ` by ${song.artist}` : ""}`;
  const searches = chordSearches(song);
  const instruction = `Find a web page that shows the guitar chords together with the complete lyrics of the song ${name}: each chord line stands above its lyric line. Verify the song title and artist on the page itself: a search snippet or a page for another song does not count.` +
    ` Open this search, then open a result of type Chords by the right artist, preferring the best rated: ${searches[0]} . If that fails, use this search the same way: ${searches[1]} . Skip results that are tablature only, bass, drums, Pro or Official: they do not show a plain chord sheet.` +
    ` Point at the one element that holds the whole chord sheet, chords and lyrics together, including any key or capo line directly above it. Leave out menus, comments, chord diagrams and ratings.` +
    ` Skip ${AVOID_CHORD_SITES.join(", ")}: they block automated visitors.` +
    ` Only if no page with chords works, find a page with the complete lyrics instead${lyricPages(song).length ? `: ${lyricPages(song).map(page => page.url).join(" ")}` : ""} and copy those.`;
  return { type: "web.extract", input: { mode: "copy", instruction } };
}

export type LookupFailure =
  | "not_connected"
  | "no_grant"
  | "signed_out"
  | "provider_content_filter"
  | "runner_offline"
  | "runner_outdated"
  | "instance_paused"
  | "daily_cap"
  | "spend_limit"
  | "busy"
  | "forbidden"
  | "invalid"
  | "review_failed"
  | "legacy_pending"
  | "changed"
  | "blocked"
  | "cancelled"
  | "lookup_timeout"
  | "search_limit"
  | "lookup_budget"
  | "check_failed"
  | "timeout"
  | "failed";

export class LookupError extends Error {
  constructor(
    readonly kind: LookupFailure,
    readonly detail = "",
    readonly diagnostic: DiagnosticFields = {},
  ) {
    super(detail ? `${kind}: ${detail}` : kind);
  }
}

const PASTE = " You can paste the song from a website instead.";
export const LOOKUP_MESSAGES: Record<LookupFailure, string> = {
  not_connected: "Connect ProAgentStore to let your agent look up songs.",
  no_grant:
    "This connection is not approved for this app. Connect your ProAgentStore account, then try again.",
  signed_out:
    "Your Chordbook sign-in is no longer valid. Sign in again under Settings → Account, then try again.",
  provider_content_filter: "The AI provider blocked this lyric request under its content policy. Your saved song was not changed.",
  runner_offline:
    "Your agent's computer is off or offline. Turn it on and try again." + PASTE,
  runner_outdated:
    "The agent on your computer needs an update before it can look up songs." +
    PASTE,
  instance_paused: "Your agent is paused. Resume it in ProAgentStore." + PASTE,
  daily_cap: "You have used today's agent lookups for this app. Try again tomorrow." + PASTE,
  spend_limit:
    "Your ProAgentStore account has reached its spend limit for now. Try again later." +
    PASTE,
  busy: "Your agent is already fetching a song. Try again in a minute.",
  forbidden:
    "ProAgentStore refused this request. Connect ProAgentStore again, or paste the song instead.",
  invalid: "Your agent could not find a usable song." + PASTE,
  review_failed: "The copied lyrics could not be opened for review. Nothing was saved. Keep this song open and retry opening the result.",
  legacy_pending: "An older request on this device has no account information. Start a new lookup with the account you want to use.",
  changed: "Your saved arrangement changed during this lookup and was kept. Start a new lookup to use your current copy.",
  blocked: "Your agent stopped without returning a usable lyric result. Your saved song was not changed." + PASTE,
  cancelled: "The lookup was stopped in ProAgentStore. Your saved song was not changed.",
  lookup_timeout: "Your agent reached this lookup's time limit before returning a usable result." + PASTE,
  search_limit: "Your agent reached this lookup's step limit before returning a usable result." + PASTE,
  lookup_budget: "Your agent reached this lookup's processing limit before returning a usable result." + PASTE,
  check_failed: "Chordbook could not check the existing lookup. It may still be running; check it again without starting another request.",
  timeout: "Chordbook stopped waiting. The existing lookup may still be running; check it again without starting another request.",
  failed: "Your agent could not fetch the song." + PASTE,
};

// Task error codes (web.extract) that mean something more specific than "failed".
const TASK_ERRORS: Record<string, LookupFailure> = {
  provider_content_filter: "provider_content_filter",
  runner_offline: "runner_offline",
  runner_outdated: "runner_outdated",
  budget_time: "lookup_timeout",
  budget_steps: "search_limit",
  budget_tokens: "lookup_budget",
  budget_spend: "lookup_budget",
  budget_pool: "spend_limit",
  blocked: "blocked",
  cancelled: "cancelled",
  schema_mismatch: "invalid",
  no_result: "invalid",
  no_source: "invalid",
  result_too_large: "invalid",
  bad_ref: "invalid",
  no_text: "invalid",
};

function fromResponse(status: number, reason: string): LookupError {
  if (status === 403) {
    if (reason === "not_connected" || reason === "grant_revoked")
      return new LookupError("not_connected");
    if (reason === "no_grant") return new LookupError("no_grant");
    return new LookupError("forbidden", reason);
  }
  if (status === 429)
    return new LookupError(
      reason.startsWith("account_spend_limit") ? "spend_limit" : "daily_cap",
    );
  if (status === 503 && reason === "runner_offline")
    return new LookupError("runner_offline");
  if (status === 409) {
    if (reason === "runner_outdated") return new LookupError("runner_outdated");
    if (reason === "instance_paused") return new LookupError("instance_paused");
    return new LookupError("busy");
  }
  return new LookupError("failed", `HTTP ${status}: ${reason}`);
}

// proxy.fetch throws for a refused session and for a key it may not spend.
function fromThrown(e: unknown): LookupError {
  if (e instanceof LookupError) return e;
  if (e instanceof ProxyNoGrantError) return new LookupError("no_grant");
  const message = e instanceof Error ? e.message : String(e);
  if (/unauthorized|not signed in/i.test(message))
    return new LookupError("signed_out");
  return new LookupError("failed", message);
}

async function call(path: string, init?: RequestInit, diagnostics?: LookupDiagnostics): Promise<Response> {
  try {
    const response = await fas.proxy.fetch(path, diagnostics ? { ...init, headers: { ...init?.headers,
      "X-FAS-Attempt-Id": diagnostics.attempt.attemptId } } : init);
    try { diagnosticReceipt(diagnostics?.attempt, response.headers?.get?.("X-FAS-Request-Id"), response.headers?.get?.("X-FAS-Receipt-State")); } catch { /* Optional proxy metadata must not fail a response. */ }
    return response;
  } catch (e) {
    try { diagnosticReceipt(diagnostics?.attempt, e && typeof e === "object" && "proxyReceiptId" in e ? e.proxyReceiptId : undefined, e && typeof e === "object" && "recordingState" in e ? e.recordingState : undefined); } catch { /* Best effort. */ }
    const error = fromThrown(e);
    throw new LookupError(error.kind, error.detail, { code: error.kind === "failed" ? "transport" : error.kind });
  }
}
export const lookupDiagnosticFields = (error: unknown): DiagnosticFields => error instanceof LookupError
  ? { code: error.kind, ...error.diagnostic, category: error.kind } : { code: "unknown", category: "failed" };
async function responseError(response: Response, diagnostics?: LookupDiagnostics): Promise<LookupError> {
  const body = await response.json().catch(() => null) as { error?: unknown; message?: unknown; proxyReceiptId?: unknown } | null;
  diagnosticReceipt(diagnostics?.attempt, body?.proxyReceiptId);
  const reason = String(body?.error ?? body?.message ?? response.statusText);
  const error = fromResponse(response.status, reason);
  return new LookupError(error.kind, error.detail, { code: typeof body?.error === "string" ? body.error : error.kind, httpStatus: response.status });
}

// Sends the user to ProAgentStore to approve the app unless they already have.
// Returns true when already connected, false when the page is navigating away.
export async function ensureConnected(): Promise<boolean> {
  if (await fas.keys.has(PROVIDER)) return true;
  try {
    await fas.keys.connect(PROVIDER);
  } catch (e) {
    throw new LookupError("failed", e instanceof Error ? e.message : "");
  }
  return false;
}

export async function startLookup(
  song: Pick<Song, "title" | "artist">,
  diagnostics?: LookupDiagnostics,
  task = buildTask(song),
): Promise<string> {
  const res = await call(TASKS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  }, diagnostics);
  if (!res.ok) throw await responseError(res, diagnostics);
  const body = (await res.json().catch(() => null)) as { id?: unknown } | null;
  if (typeof body?.id !== "string" || !body.id)
    throw new LookupError("failed", "no task id", { code: "no_task_id" });
  return body.id;
}


type Check = Lookup | null;

// One look at the task: null while it is still running.
export async function checkLookup(taskId: string, chart?: ChartContext, diagnostics?: LookupDiagnostics): Promise<Check> {
  const res = await call(`${TASKS}/${encodeURIComponent(taskId)}`, undefined, diagnostics);
  if (!res.ok) throw await responseError(res, diagnostics);
  const task = (await res.json().catch(() => null)) as {
    status?: unknown;
    result?: unknown;
    sources?: unknown;
    error?: unknown;
    reason?: unknown;
  } | null;
  if (!task || typeof task.status !== "string" || !["queued", "running", "completed", "failed", "cancelled"].includes(task.status))
    throw new LookupError("failed", "unreadable reply", { code: "malformed_task" });
  if (task.status === "queued" || task.status === "running") return null;
  recordDiagnostic(diagnostics, "task_terminal", { status: task.status, code: typeof task.error === "string" ? task.error : "none" }, true);
  if (task.status === "completed") {
    // Copy mode returns the page's own text; it is parsed later, in review.
    const copied = task.result as { text?: unknown } | null;
    const text = typeof copied?.text === "string" ? copied.text.replace(/\r\n?/g, "\n").trim() : "";
    if (!/[\p{L}\p{N}]/u.test(text) || text.length > MAX_PASTE) {
      recordDiagnostic(diagnostics, "validation_rejected", { code: text ? "lyrics_too_large" : "lyrics_empty" }, true);
      throw new LookupError("invalid", "", { code: text ? "lyrics_too_large" : "lyrics_empty" });
    }
    const sources = (Array.isArray(task.sources) ? task.sources : [])
      .filter((s): s is string => typeof s === "string" && /^https?:\/\//i.test(s))
      .slice(0, MAX_SOURCES);
    recordDiagnostic(diagnostics, "validation_accepted", {}, true);
    return { text, sources, ...(chart ? { chart } : {}), ...(diagnostics ? { diagnostics } : {}) };
  }
  const code = typeof task.error === "string" ? task.error : task.status === "cancelled" ? "cancelled" : "failed";
  throw new LookupError(TASK_ERRORS[code] ?? "failed", "", { code, status: task.status });
}

export const nextDelay = (ms: number) => Math.min(MAX_DELAY_MS, Math.round(ms * 1.5));

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const t = setTimeout(done, ms);
    function done() {
      clearTimeout(t);
      signal.removeEventListener("abort", done);
      resolve();
    }
    signal.addEventListener("abort", done);
  });

// Checks the task with a growing delay (2s up to 10s) until it ends. Returns
// null when cancelled through the signal.
export async function awaitLookup(
  taskId: string,
  startedAt: number,
  signal: AbortSignal,
  sleep: (ms: number, signal: AbortSignal) => Promise<void> = wait,
  now: () => number = Date.now,
  chart?: ChartContext,
  diagnostics?: LookupDiagnostics,
): Promise<Lookup | null> {
  let delay = FIRST_DELAY_MS;
  let errors = 0;
  for (;;) {
    await sleep(delay, signal);
    if (signal.aborted) return null;
    try {
      const done = await checkLookup(taskId, chart, diagnostics);
      errors = 0;
      if (done) return done;
      if (now() - startedAt > GIVE_UP_MS) throw new LookupError("timeout", "", { code: "poll_timeout" });
    } catch (e) {
      // A dropped connection is retried; an answer from the server is final.
      if (e instanceof LookupError && e.diagnostic.code === "malformed_task")
        throw new LookupError("check_failed", "", e.diagnostic);
      const transient =
        e instanceof LookupError &&
        e.kind === "failed" &&
        (e.diagnostic.code === "transport" ||
          e.diagnostic.httpStatus !== undefined && e.diagnostic.httpStatus >= 500);
      if (!transient) throw e;
      if (++errors >= MAX_CHECK_ERRORS)
        throw new LookupError("check_failed", "", e instanceof LookupError ? e.diagnostic : {});
    }
    if (signal.aborted) return null;
    delay = nextDelay(delay);
  }
}
