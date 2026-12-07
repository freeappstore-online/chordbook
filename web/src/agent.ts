import { ProxyNoGrantError } from "@freeappstore/sdk";
import {
  getPreference,
  removePreference,
  setPreference,
} from "@freeappstore/sdk/persist";
import { fas } from "./App";
import { CHART_RULES, SYSTEM_PROMPT, parseSong, type CleanSong } from "./ai";
import { songSlug } from "./catalog";
import type { Song } from "./music";

// "Get lyrics from my agent": a web.extract task on the user's own ProAgentStore
// agent, run through the FAS proxy with the OAuth grant from fas.keys.connect.
export const PROVIDER = "proagentstore";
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

// The rules text is the paste-and-clean prompt, unchanged. This line only says
// where the text comes from, since those rules speak of pasted text.
const LOOKUP_NOTE = `You are not given pasted text. You find the song's page on the web yourself; wherever the rules below say "pasted text" or "page copy", they mean the page you read. Put the result in the required schema.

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

export function buildTask(song: Pick<Song, "title" | "artist">, chart?: string) {
  const head = `Find the lyrics and chords of the song "${song.title}"${song.artist ? ` by ${song.artist}` : ""} on the web and return them as a Chordbook song.`;
  let kept = chart ?? "";
  let instruction = head;
  for (;;) {
    instruction = kept ? `${head}\n<chart>\n${kept}\n</chart>` : head;
    if (bytes(instruction) <= MAX_INSTRUCTION_BYTES || !kept) break;
    kept = kept.slice(0, Math.floor(kept.length * 0.9));
  }
  return {
    type: "web.extract",
    input: {
      instruction,
      formatRules: LOOKUP_NOTE + SYSTEM_PROMPT + (chart ? "\n" + CHART_RULES : ""),
      schema: SONG_SCHEMA,
    },
  };
}

export type LookupFailure =
  | "not_connected"
  | "no_grant"
  | "signed_out"
  | "runner_offline"
  | "runner_outdated"
  | "instance_paused"
  | "daily_cap"
  | "spend_limit"
  | "busy"
  | "forbidden"
  | "invalid"
  | "timeout"
  | "failed";

export class LookupError extends Error {
  constructor(
    readonly kind: LookupFailure,
    readonly detail = "",
  ) {
    super(detail ? `${kind}: ${detail}` : kind);
  }
}

const PASTE = " You can paste the song from a website instead.";
export const LOOKUP_MESSAGES: Record<LookupFailure, string> = {
  not_connected: "Connect ProAgentStore to let your agent look up songs.",
  no_grant:
    "This app can't use your agent yet. Only the app owner can for now." + PASTE,
  signed_out:
    "Your Chordbook sign-in is no longer valid. Sign in again under Settings → Account, then try again.",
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
  timeout: "Your agent took too long." + PASTE,
  failed: "Your agent could not fetch the song." + PASTE,
};

// Task error codes (web.extract) that mean something more specific than "failed".
const TASK_ERRORS: Record<string, LookupFailure> = {
  runner_offline: "runner_offline",
  runner_outdated: "runner_outdated",
  budget_time: "timeout",
  budget_steps: "timeout",
  budget_spend: "spend_limit",
  budget_pool: "spend_limit",
  schema_mismatch: "invalid",
  no_result: "invalid",
  no_source: "invalid",
  result_too_large: "invalid",
};

async function reasonOf(res: Response) {
  const body = (await res.json().catch(() => null)) as {
    error?: unknown;
    message?: unknown;
  } | null;
  return String(body?.error ?? body?.message ?? res.statusText);
}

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

async function call(path: string, init?: RequestInit): Promise<Response> {
  try {
    return await fas.proxy.fetch(path, init);
  } catch (e) {
    throw fromThrown(e);
  }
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
): Promise<string> {
  const res = await call(TASKS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildTask(song, chart)),
  });
  if (!res.ok) throw fromResponse(res.status, await reasonOf(res));
  const body = (await res.json().catch(() => null)) as { id?: unknown } | null;
  if (typeof body?.id !== "string" || !body.id)
    throw new LookupError("failed", "no task id");
  return body.id;
}

export interface Lookup {
  song: CleanSong;
  // Pages the agent read, http(s) only.
  sources: string[];
}

type Check = Lookup | null;

// One look at the task: null while it is still running.
export async function checkLookup(taskId: string): Promise<Check> {
  const res = await call(`${TASKS}/${encodeURIComponent(taskId)}`);
  if (!res.ok) throw fromResponse(res.status, await reasonOf(res));
  const task = (await res.json().catch(() => null)) as {
    status?: unknown;
    result?: unknown;
    sources?: unknown;
    error?: unknown;
    reason?: unknown;
  } | null;
  if (!task || typeof task.status !== "string")
    throw new LookupError("failed", "unreadable reply");
  if (task.status === "queued" || task.status === "running") return null;
  if (task.status === "completed") {
    let song: CleanSong;
    try {
      song = parseSong(task.result);
    } catch {
      throw new LookupError("invalid");
    }
    const sources = (Array.isArray(task.sources) ? task.sources : [])
      .filter((s): s is string => typeof s === "string" && /^https?:\/\//i.test(s))
      .slice(0, MAX_SOURCES);
    return { song, sources };
  }
  const code = typeof task.error === "string" ? task.error : "failed";
  const reason = typeof task.reason === "string" ? task.reason : code;
  throw new LookupError(TASK_ERRORS[code] ?? "failed", TASK_ERRORS[code] ? "" : reason);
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
): Promise<Lookup | null> {
  let delay = FIRST_DELAY_MS;
  let errors = 0;
  for (;;) {
    await sleep(delay, signal);
    if (signal.aborted) return null;
    if (now() - startedAt > GIVE_UP_MS) throw new LookupError("timeout");
    try {
      const done = await checkLookup(taskId);
      errors = 0;
      if (done) return done;
    } catch (e) {
      // A dropped connection is retried; an answer from the server is final.
      const transient =
        e instanceof LookupError &&
        e.kind === "failed" &&
        (!/^HTTP \d+/.test(e.detail) || /^HTTP 5/.test(e.detail));
      if (!transient || ++errors >= MAX_CHECK_ERRORS) throw e;
    }
    if (signal.aborted) return null;
    delay = nextDelay(delay);
  }
}

// The pending task of each song (by address), kept so a reload resumes it.
interface Pending {
  taskId: string;
  startedAt: number;
}
type PendingMap = Record<string, Pending>;
const validPending = (v: unknown): v is PendingMap =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.values(v).every((p) => {
    const q = p as Partial<Pending> | null;
    return typeof q?.taskId === "string" && typeof q.startedAt === "number";
  });
const readPending = (): PendingMap => {
  const r = getPreference("chordbook", "lookups", validPending);
  return r.ok && r.value ? r.value : {};
};

export const pendingKey = (song: Song) => songSlug(song);
export const getPending = (key: string): Pending | undefined => readPending()[key];
export function setPending(key: string, pending: Pending | null) {
  const { [key]: _gone, ...rest } = readPending();
  const next = pending ? { ...rest, [key]: pending } : rest;
  if (Object.keys(next).length)
    setPreference("chordbook", "lookups", next, validPending);
  else removePreference("chordbook", "lookups");
}

// The song a successful lookup produces, from the song it was asked for. The
// song keeps its identity (title, artist, id, labels); the fetched sheet is the
// user's own editable copy, with the source pages in the note.
export function applyLookup(song: Song, found: Lookup): Song {
  const { key, body } = found.song;
  return {
    ...song,
    key: key ?? song.key,
    body,
    kind: "original",
    note: found.sources.length
      ? `Fetched by your agent from: ${found.sources.join(" ")}`
      : "Fetched by your agent from the web.",
  };
}

export type ConnectResult = "connected" | "denied" | "error";

// ProAgentStore sends the user back with ?fas_connect=...; read it and take it
// out of the address so a reload does not repeat it.
export function takeConnectResult(): ConnectResult | null {
  const params = new URLSearchParams(location.search);
  if (params.get("fas_connect") !== PROVIDER) return null;
  const result = params.get("fas_connect_result");
  params.delete("fas_connect");
  params.delete("fas_connect_result");
  const search = params.toString();
  history.replaceState(
    history.state,
    "",
    location.pathname + (search ? `?${search}` : "") + location.hash,
  );
  return result === "connected" || result === "denied" ? result : "error";
}
