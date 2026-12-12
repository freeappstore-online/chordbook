import { fas } from "./fas";
import { chordTimeline, countingPulse, ticksPerPulse } from "./timeline";
import { KEY_RE, type Song } from "./song";
import type { ChartContext } from "./chart-context";
import { MAX_RATE, MIN_RATE } from "./playback";
import { PREPARED_CHARTS } from "./prepared-charts";
import { catalogBySlug } from "./catalog";
import { VALIDATION_CODES } from "./ai-validation";
import { validDiagnosticAttempt, type DiagnosticAttempt, type DiagnosticContext, type DiagnosticFields, type LookupDiagnostics, type LookupViewContext } from "./ai-diagnostic-state";
export { validDiagnosticAttempt } from "./ai-diagnostic-state";
export type { DiagnosticAttempt, DiagnosticContext, DiagnosticFields, LookupDiagnostics, LookupViewContext } from "./ai-diagnostic-state";

export const LOOKUP_PROMPT_REVISION = "lookup-2";
export const CHORD_LOOKUP_PROMPT_REVISION = "lookup-3";
export const LOOKUP_VALIDATION_REVISION = "arrangement-1";
// Account-bound @freeappstore/sdk 0.22.3 is pinned and verified (FAS #960, #504).
export const DIAGNOSTICS_CLOUD_ENABLED = true;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const observerId = crypto.randomUUID();
const TASK_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,199}$/;
const SOURCES = ["standard", "catalog", "saved", "unprepared", "unknown"] as const;
const knownLesson = (version: string) => {
  const prepared = version.match(/^([a-z0-9-]+)-bar-changes-([1-9]\d{0,4})$/);
  if (prepared && Object.prototype.hasOwnProperty.call(PREPARED_CHARTS, prepared[1])) return version;
  const catalog = version.match(/^([a-z0-9-]+)-catalog-([a-f0-9]{1,8})$/);
  return catalog && catalogBySlug(catalog[1]) ? version : version === "none" ? "none" : "unknown";
};
const CODES = new Set<string>([...VALIDATION_CODES, "none", "unknown", "legacy", "changed", "review_failed", "save_failed", "storage_read", "storage_write", "account_changed", "empty_draft", "local_cancel", "request_build", "no_task_id", "malformed_task", "transport", "poll_timeout", "signed_out", "not_connected", "no_grant", "forbidden", "daily_cap", "daily_cap_reached", "grant_revoked", "account_spend_limit", "path_not_allowed", "app_mismatch", "spend_limit", "runner_offline", "runner_outdated", "instance_paused", "busy", "invalid", "timing", "too_large", "failed", "timeout", "lookup_timeout", "search_limit", "lookup_budget", "check_failed", "blocked", "cancelled", "provider_content_filter", "budget_time", "budget_steps", "budget_tokens", "budget_spend", "budget_pool", "schema_mismatch", "no_result", "no_source", "result_too_large", "bad_ref", "no_text"]);
export const DIAGNOSTIC_EVENTS = ["request_started", "task_created", "request_failed", "task_terminal", "validation_accepted", "validation_rejected", "review_opened", "review_failed", "save_attempted", "save_failed", "saved", "discarded", "local_wait_stopped", "lookup_failed", "resumed"] as const;
export type DiagnosticEvent = typeof DIAGNOSTIC_EVENTS[number];
const number = (value: unknown, min = 0, max = 1_000_000): number | undefined => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max ? value : undefined;
const known = (value: unknown) => typeof value === "string" && CODES.has(value) ? value : "unknown";
const contextProjection = (context: DiagnosticContext): DiagnosticContext => ({
  build: /^[0-9a-f]{7,64}$/i.test(context.build) ? context.build : "unknown",
  prompt: /^lookup-[1-9]\d{0,4}$/.test(context.prompt) ? context.prompt : "unknown",
  protocol: /^(?:occurrence-text|song-body)-v[1-9]\d{0,4}$/.test(context.protocol) ? context.protocol : "unknown",
  validation: /^arrangement-[1-9]\d{0,4}$/.test(context.validation) ? context.validation : "unknown",
  source: SOURCES.includes(context.source) ? context.source : "unknown",
  lesson: knownLesson(context.lesson),
  cueOnly: typeof context.cueOnly === "boolean" ? context.cueOnly : undefined,
  wordCues: typeof context.wordCues === "boolean" ? context.wordCues : undefined, onsetAnchorCount: number(context.onsetAnchorCount),
  occurrences: number(context.occurrences), ticks: number(context.ticks), pulse: number(context.pulse, 1, 12), pickup: number(context.pickup, 0, 32),
  bpm: number(context.bpm, 30, 240), capo: number(context.capo, 0, 12), key: typeof context.key === "string" && KEY_RE.test(context.key) ? context.key : undefined,
  meters: Array.isArray(context.meters) ? context.meters.filter(meter => typeof meter === "string" && /^\d{1,2}\/\d{1,4}$/.test(meter)).slice(0, 4) : undefined,
  metersComplete: typeof context.metersComplete === "boolean" ? context.metersComplete && Array.isArray(context.meters) && context.meters.length <= 4 && context.meters.every(meter => /^\d{1,2}\/\d{1,4}$/.test(meter)) : undefined,
  shift: number(context.shift, -11, 11), rate: number(context.rate, MIN_RATE, MAX_RATE), displayedPulse: number(context.displayedPulse, 1, 12),
});
export function createDiagnosticAttempt(song: Song, chart?: ChartContext, view?: LookupViewContext, legacy = false): DiagnosticAttempt {
  const context: DiagnosticContext = { build: "unknown", prompt: "unknown", protocol: "unknown", validation: "unknown", source: "unknown", lesson: "unknown" };
  if (!legacy) {
    const events = chart ? chordTimeline(chart.body) : [];
    const meters = [...new Set(events.map(event => event.meter))];
    Object.assign(context, { build: import.meta.env.VITE_COMMIT_SHA ?? "unknown", prompt: LOOKUP_PROMPT_REVISION,
      protocol: chart?.lyricFormat ?? "song-body-v1", validation: LOOKUP_VALIDATION_REVISION,
      source: view?.source ?? "unknown", lesson: view?.lessonVersion ?? "none",
      bpm: chart?.bpm ?? song.bpm, key: chart?.key ?? song.key, capo: song.capo,
      shift: view?.shift, rate: view?.rate,
      ...(chart ? { cueOnly: chart.cueOnly === true, wordCues: chart.wordCues === true, onsetAnchorCount: chart.onsetAnchors?.length ?? 0, occurrences: events.length, ticks: events.reduce((total, event) => total + event.beats, 0), pulse: ticksPerPulse(chart.body, events),
        pickup: events[0]?.barBeat ? Number(events[0].meter.split("/")[0]) - events[0].barBeat : 0,
        meters: meters.slice(0, 4), metersComplete: meters.length <= 4,
        displayedPulse: countingPulse(chart.body, view?.pulse, events) } : {}),
    });
  }
  return { version: 1, attemptId: crypto.randomUUID(), history: legacy ? "legacy" : "new", context: contextProjection(context), sequence: 0, seen: [] };
}
export function diagnosticReceipt(attempt: DiagnosticAttempt | undefined, value: unknown, state?: unknown) {
  try {
    if (attempt && typeof value === "string" && UUID.test(value)) attempt.receiptId = value;
    if (attempt && typeof state === "string" && ["recorded", "quota_limited", "unavailable", "unattributed"].includes(state)) attempt.receiptState = state as DiagnosticAttempt["receiptState"];
  } catch { /* Optional receipt metadata cannot fail a lookup. */ }
}

// The caller supplies the ORIGINAL principal, never whichever account is current
// after an awaited request. The SDK additionally binds its buffer to enqueue-time auth.
export function recordDiagnostic(diagnostics: LookupDiagnostics | undefined, event: DiagnosticEvent, fields: DiagnosticFields = {}, once = false): void {
  try {
    if (!diagnostics || diagnostics.canRecord?.() === false || fas.auth.user?.id !== diagnostics.owner || !fas.auth.token || !validDiagnosticAttempt(diagnostics.attempt)) return;
    const attempt = diagnostics.attempt;
    const key = `${event}:${fields.saveAttempt ?? 0}`;
    if (once && attempt.seen.includes(key)) return;
    if (once && attempt.seen.length < 32) attempt.seen.push(key);
    attempt.sequence++;
    const data = { schema: 1, attemptId: attempt.attemptId, eventId: `${attempt.attemptId}:${observerId}:${attempt.sequence}`, observerId, sequence: attempt.sequence,
      history: attempt.history, event, observationKey: `${attempt.attemptId}:${event}:${fields.saveAttempt ?? 0}`, taskId: attempt.taskId && TASK_ID.test(attempt.taskId) ? attempt.taskId : undefined,
      receiptId: attempt.receiptId, receiptState: attempt.receiptState, context: contextProjection(attempt.context),
      code: fields.code === undefined ? undefined : known(fields.code), category: fields.category === undefined ? undefined : known(fields.category),
      status: ["completed", "failed", "cancelled", "unknown"].includes(fields.status ?? "") ? fields.status : undefined,
      expected: number(fields.expected), actual: number(fields.actual), occurrence: number(fields.occurrence),
      saveAttempt: number(fields.saveAttempt), httpStatus: number(fields.httpStatus, 100, 599),
    };
    if (!DIAGNOSTICS_CLOUD_ENABLED || !DIAGNOSTIC_EVENTS.includes(event) || new TextEncoder().encode(JSON.stringify(data)).length > 3 * 1024) return;
    const level = event.endsWith("failed") || event.endsWith("rejected") ? "warn" : "info";
    fas.log?.[level]?.("chordbook.ai", data);
  } catch { /* Diagnostics cannot change task, review or persistence behavior. */ }
}
