import { ProxyNoGrantError } from "@freeappstore/sdk";
import { fas } from "./App";
import { CHART_RULES, SYSTEM_PROMPT, parseArrangementSong, type CleanSong } from "./ai";
import { compactChart, type ChartContext } from "./ai-chart";
import { PROVIDER, type Lookup } from "./lookup-state";
export { PROVIDER, applyLookup, getPending, pendingKey, setPending, takeConnectResult } from "./lookup-state";
export type { Lookup, Pending } from "./lookup-state";
import type { Song } from "./music";
import { LYRIC_FORMAT, PLACEMENT_RULES, annotateOccurrences, placementSchema, type LyricFormat } from "./lyric-placement";
import { lyricSourceHints } from "./lyric-sources";
import { diagnosticReceipt, recordDiagnostic, type DiagnosticFields, type LookupDiagnostics } from "./ai-diagnostics";
import type { ValidationDetails, ValidationCode } from "./ai-validation";

// "Get lyrics from my agent": a web.extract task on the user's own ProAgentStore
// agent, run through the FAS proxy with the OAuth grant from fas.keys.connect.
const TASKS = "mcp.proagentstore.online/v1/instances/self/tasks";
// The agent's own limit is 3 minutes; this is how long we wait before giving up.
export const GIVE_UP_MS = 5 * 60_000;
export const FIRST_DELAY_MS = 2000;
export const MAX_DELAY_MS = 10000;
// Consecutive failed checks tolerated before the lookup counts as failed.
const MAX_CHECK_ERRORS = 3;
// web.extract refuses an instruction over 4 KB rather than cutting it.
const MAX_INSTRUCTION_BYTES = 4096;
const MAX_SOURCES = 3;

// Keep the arrangement formatting rules shared with paste-and-clean. Lookup
// guidance adds source verification and an explicit finish instead of browsing on.
const LOOKUP_NOTE = `You are not given pasted text. You find the song's page on the web yourself; wherever the rules below say "pasted text" or "page copy", they mean the page you read. Put the result in the required schema.
Verify the song title and artist on the actual source page. A search snippet or a page for another song is not a lyric source. Once a readable matching source has the requested lyrics, use it and finish instead of continuing to search. If a source is blocked, do not revisit it or try to defeat its restrictions. If readable sources do not provide the requested content, finish with status blocked and a concise reason rather than filling gaps from memory.

`;

// The CleanSong shape, in the keywords web.extract's validator enforces.
export const SONG_SCHEMA = {
  type: "object",
  properties: {
    title: { type: "string", minLength: 1, maxLength: 160 },
    artist: { type: "string", maxLength: 160 },
    key: { type: "string", maxLength: 4 },
    body: { type: "string", minLength: 1, maxLength: 60000 },
  },
  required: ["title", "body"],
  additionalProperties: false,
} as const;

const bytes = (s: string) => new TextEncoder().encode(s).length;

export function buildTask(song: Pick<Song, "title" | "artist">, chart?: string, format?: LyricFormat, cueOnly = false) {
  const name = `"${song.title}"${song.artist ? ` by ${song.artist}` : ""}`;
  const head = chart
    ? `Find the lyrics of the song ${name} on the web and return them as a Chordbook song using the supplied chart. The chart already supplies every chord: fetch lyrics only, not another chord arrangement. Prefer an official artist or publisher lyric page; use a publicly readable source and move on immediately if a page is blocked.`
    : `Find the lyrics and chords of the song ${name} on the web and return them as a Chordbook song.`;
  const kept = chart ? compactChart(format === LYRIC_FORMAT ? annotateOccurrences(chart, cueOnly) : chart) : "";
  const hints = chart ? lyricSourceHints(song) : [];
  const source = hints.length
    ? `\nStart by opening this previously checked lyric page: ${hints.join(" ")}. Open and read it now, verify the song title and artist, and use only lyrics actually present; if unavailable, find another readable source. This is a lyric-source hint, not arrangement provenance.`
    : "";
  const instruction = kept ? `${head}${source}\n<chart>\n${kept}\n</chart>` : head;
  if (bytes(instruction) > MAX_INSTRUCTION_BYTES) throw new LookupError("too_large");
  return {
    type: "web.extract",
    input: {
      instruction,
      formatRules: LOOKUP_NOTE + (chart && format === LYRIC_FORMAT ? PLACEMENT_RULES : SYSTEM_PROMPT + (chart ? "\n" + CHART_RULES : "")),
      schema: chart && format === LYRIC_FORMAT ? placementSchema(chart) : SONG_SCHEMA,
    },
  };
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
  | "timing"
  | "too_large"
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
  timing: "The fetched lyrics did not preserve the selected arrangement. Your saved song was not changed." + PASTE,
  too_large: "This arrangement is too large for one agent lookup. Use Paste with AI to keep the complete chart.",
  review_failed: "The fetched result could not be opened for review. Nothing was saved. Keep this song open and retry opening the result.",
  legacy_pending: "An older request on this device has no account information. Start a new lookup with the account you want to use.",
  changed: "Your saved arrangement changed during this lookup and was kept. Start a new lookup to use your current copy.",
  blocked: "Your agent could not find a usable source for this lookup. Your saved song was not changed." + PASTE,
  cancelled: "The lookup was stopped in ProAgentStore. Your saved song was not changed.",
  lookup_timeout: "Your agent reached this lookup's time limit before returning a usable result." + PASTE,
  search_limit: "Your agent reached this lookup's search-step limit before returning a usable result." + PASTE,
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
  chart?: string,
  format?: LyricFormat,
  cueOnly = false,
  diagnostics?: LookupDiagnostics,
): Promise<string> {
  const res = await call(TASKS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildTask(song, chart, format, cueOnly)),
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
    let song: CleanSong;
    try {
      song = parseArrangementSong(task.result, chart?.body, chart?.lyricFormat, chart?.wordCues, chart?.cueOnly, chart?.onsetAnchors);
    } catch (e) {
      const timing = e && typeof e === "object" && "kind" in e && e.kind === "timing";
      const detail = timing && "detail" in e && typeof e.detail === "string" ? e.detail : "";
      // The validator's static reason explains a refused arrangement without
      // exposing fetched lyrics, and the user's saved song remains untouched.
      const reason = e && typeof e === "object" && "validation" in e ? e.validation as ({ code: ValidationCode } & ValidationDetails) | undefined : undefined;
      recordDiagnostic(diagnostics, "validation_rejected", reason ?? { code: "unknown" }, true);
      throw new LookupError(timing ? "timing" : "invalid", detail, reason ?? { code: "unknown" });
    }
    const sources = (Array.isArray(task.sources) ? task.sources : [])
      .filter((s): s is string => typeof s === "string" && /^https?:\/\//i.test(s))
      .slice(0, MAX_SOURCES);
    recordDiagnostic(diagnostics, "validation_accepted", {}, true);
    return { song, sources, ...(chart ? { chart } : {}), ...(diagnostics ? { diagnostics } : {}) };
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
