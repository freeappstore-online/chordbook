import { useEffect, useRef, useState } from "react";
import { Bot, Loader2 } from "lucide-react";
import { SignInPrompt } from "@freeappstore/sdk/ui";
import { fas } from "./fas";
import {
  LOOKUP_MESSAGES,
  LookupError,
  lookupDiagnosticFields,
  PROVIDER,
  awaitLookup,
  buildChordTask,
  ensureConnected,
  getPending,
  pendingKey,
  setPending,
  startLookup,
  type Lookup,
  type Pending,
} from "./agent";
import type { ChartContext } from "./ai-chart";
import type { Song } from "./song";
import type { LookupApplyResult, LookupActivity } from "./lookup-state";
import { findKey } from "./find-song";
import { CHORD_LOOKUP_PROMPT_REVISION, createDiagnosticAttempt, recordDiagnostic, validDiagnosticAttempt, type LookupDiagnostics, type LookupViewContext } from "./ai-diagnostics";

// One tap: the user's ProAgentStore agent looks the song up on the web and the
// result opens for review. Saving is a separate, explicit action.
export default function LookupPanel({
  song,
  onResult,
  onActivity,
  chart,
  diagnosticView,
  active = true,
  find = false,
  onBusyChange,
}: {
  song: Song;
  onResult: (found: Lookup) => LookupApplyResult;
  onActivity?: (activity: LookupActivity) => void;
  chart?: ChartContext;
  diagnosticView?: LookupViewContext;
  active?: boolean;
  // Look for a new song's chords and lyrics, not for this song's lyrics (#112).
  find?: boolean;
  onBusyChange?: (busy: boolean) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<LookupError | null>(null);
  const [connected, setConnected] = useState<boolean | null>(null);
  const [user, setUser] = useState(fas.auth.user);
  const abort = useRef<AbortController | null>(null);
  const revision = useRef(0), starting = useRef(false);
  const principal = useRef(user?.id);
  const cancelled = useRef(new Map<string, number>());
  const memory = useRef(new Map<string, Pending>());
  const latest = useRef({ song, onResult, chart, diagnosticView, active, onActivity });
  latest.current = { song, onResult, chart, diagnosticView, active, onActivity };
  const inFlightDiagnostic = useRef<{ key: string; diagnostics: LookupDiagnostics } | null>(null);
  useEffect(() => onBusyChange?.(busy), [busy, onBusyChange]);
  const key = find ? findKey(song, user?.id) : pendingKey(song, user?.id);
  const currentKey = useRef(key);
  currentKey.current = key;
  useEffect(() => fas.auth.onChange((next) => {
    if (principal.current !== next?.id) {
      principal.current = next?.id;
      revision.current += 1; abort.current?.abort(); starting.current = false;
      setBusy(false); setFailure(null); setConnected(null);
    }
    setUser(next);
  }), []);

  useEffect(() => {
    if (!user) return setConnected(null);
    let current = true;
    void fas.keys.has(PROVIDER).then((has) => current && setConnected(has))
      .catch(() => current && setConnected(null));
    return () => { current = false; };
  }, [user]);

  // Each request keeps its source and account even if the view changes later.
  const follow = async (request: Pending, requestKey = key, generation = revision.current, resumed = true) => {
    if (!user?.id || fas.auth.user?.id !== user.id) return;
    if (!validDiagnosticAttempt(request.diagnostic)) request.diagnostic = createDiagnosticAttempt(song, undefined, undefined, true);
    request.diagnostic.taskId = request.taskId;
    const diagnostics = { attempt: request.diagnostic, owner: user.id, canRecord: () => revision.current === generation && currentKey.current === requestKey };
    inFlightDiagnostic.current = { key: requestKey, diagnostics };
    if (resumed) recordDiagnostic(diagnostics, "resumed", {}, true);
    const control = new AbortController();
    abort.current?.abort();
    abort.current = control;
    setBusy(true); setFailure(null);
    latest.current.onActivity?.("working");
    memory.current.set(requestKey, request); setPending(requestKey, request);
    try {
      const found = await awaitLookup(request.taskId, request.startedAt, control.signal,
        undefined, undefined, request.chart, diagnostics);
      if (!found || control.signal.aborted || revision.current !== generation || currentKey.current !== requestKey) return;
      if (!latest.current.active) return;
      if (request.targetBody !== undefined && latest.current.song.body !== request.targetBody ||
          request.targetKey !== undefined && latest.current.song.key !== request.targetKey ||
          request.targetBpm !== undefined && latest.current.song.bpm !== request.targetBpm)
        throw new LookupError("changed");
      const applied = latest.current.onResult(found);
      if (applied === "changed") throw new LookupError("changed");
      if (applied === false) throw new LookupError("review_failed");
      memory.current.delete(requestKey);
      setPending(requestKey, null);
    } catch (e) {
      if (control.signal.aborted || revision.current !== generation || currentKey.current !== requestKey) return;
      const error = e instanceof LookupError ? e : new LookupError("failed", String(e));
      recordDiagnostic(diagnostics, error.kind === "review_failed" ? "review_failed" : "lookup_failed", lookupDiagnosticFields(error));
      if (!["review_failed", "signed_out", "not_connected", "no_grant", "timeout", "check_failed"].includes(error.kind)) {
        memory.current.delete(requestKey); setPending(requestKey, null);
      }
      setFailure(error);
      latest.current.onActivity?.("failed");
    } finally {
      if (memory.current.get(requestKey) === request && getPending(requestKey)?.taskId === request.taskId) setPending(requestKey, request);
      if (!control.signal.aborted && revision.current === generation && currentKey.current === requestKey) setBusy(false);
    }
  };

  useEffect(() => {
    starting.current = false; setBusy(false); setFailure(null);
    if (!active || !user?.id || !fas.auth.token) return;
    const pending = memory.current.get(key) ?? getPending(key);
    if (pending) void follow(pending);
    else if (!find && getPending(pendingKey(song))) setFailure(new LookupError("legacy_pending"));
    return () => abort.current?.abort();
    // A source switch must not restart a request with a different chart.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, user?.id, active]);

  const newAttempt = (from: typeof latest.current) => {
    const attempt = createDiagnosticAttempt(from.song, from.chart, from.diagnosticView);
    if (find) attempt.context.prompt = CHORD_LOOKUP_PROMPT_REVISION;
    return attempt;
  };
  const start = async () => {
    if (starting.current) return;
    setFailure(null);
    if (!user?.id) return setFailure(new LookupError("signed_out"));
    if (!active) return;
    const requestKey = key, generation = revision.current;
    const snapshot = latest.current;
    starting.current = true; setBusy(true);
    latest.current.onActivity?.("working");
    let diagnostics: LookupDiagnostics | undefined;
    if (!memory.current.get(requestKey) && !getPending(requestKey)) {
      diagnostics = { attempt: newAttempt(snapshot), owner: user.id,
        canRecord: () => revision.current === generation && currentKey.current === requestKey };
      inFlightDiagnostic.current = { key: requestKey, diagnostics };
      recordDiagnostic(diagnostics, "request_started", {}, true);
    }
    try {
      if (!(await ensureConnected())) return;
      if (revision.current !== generation || currentKey.current !== requestKey || !latest.current.active) return;
      const pending = memory.current.get(requestKey) ?? getPending(requestKey);
      if (pending) { await follow(pending, requestKey, generation); return; }
      diagnostics ??= { attempt: newAttempt(snapshot), owner: user.id, canRecord: () => revision.current === generation && currentKey.current === requestKey };
      inFlightDiagnostic.current = { key: requestKey, diagnostics };
      recordDiagnostic(diagnostics, "request_started", {}, true);
      const { title, artist } = snapshot.song;
      const taskId = await startLookup({ title, artist }, diagnostics, find ? buildChordTask({ title, artist }) : undefined);
      diagnostics.attempt.taskId = taskId;
      recordDiagnostic(diagnostics, "task_created", {}, true);
      if ((cancelled.current.get(requestKey) ?? -1) >= generation) return;
      const request = { taskId, diagnostic: diagnostics.attempt, startedAt: Date.now(), targetBody: snapshot.song.body,
        targetKey: snapshot.song.key, targetBpm: snapshot.song.bpm, ...(snapshot.chart ? { chart: snapshot.chart } : {}) };
      // Retain a created task for its original account, even if sign-in changed
      // while POST was in flight. Never deliver its result to the new account.
      memory.current.set(requestKey, request); setPending(requestKey, request);
      if (revision.current !== generation || currentKey.current !== requestKey || !latest.current.active) return;
      await follow(request, requestKey, generation, false);
    } catch (e) {
      if (revision.current === generation && currentKey.current === requestKey) {
        recordDiagnostic(diagnostics, "request_failed", lookupDiagnosticFields(e));
        setFailure(e instanceof LookupError ? e : new LookupError("failed", String(e)));
        latest.current.onActivity?.("failed");
      }
    } finally {
      if (revision.current === generation && currentKey.current === requestKey) {
        starting.current = false; setBusy(false);
      }
    }
  };

  const cancel = () => {
    if (inFlightDiagnostic.current?.key === key) recordDiagnostic(inFlightDiagnostic.current.diagnostics, "local_wait_stopped", { code: "local_cancel" });
    cancelled.current.set(key, revision.current); revision.current += 1; starting.current = false;
    abort.current?.abort(); memory.current.delete(key); setPending(key, null);
    setBusy(false); setFailure(null);
  };

  const reconnect = async () => {
    const generation = revision.current;
    setFailure(null); setBusy(true);
    try { await fas.keys.connect(PROVIDER); }
    catch (e) {
      if (revision.current === generation) setFailure(new LookupError("failed", String(e)));
    } finally { if (revision.current === generation) setBusy(false); }
  };

  const connect = connected === false;
  return (
    <div className="flex flex-col gap-2 text-xs">
      <SignInPrompt app={fas} action={find ? "let your agent find songs" : "ask your agent for lyrics"} />
      {busy ? (
        <div className="flex flex-wrap items-center gap-3" role="status">
          <span className="inline-flex items-center gap-1.5">
            <Loader2 size={15} className="animate-spin" /> {find ? "Your agent is looking for the chords… This can take a minute or two." : "Your agent is fetching…"}
          </span>
          <button type="button" className="secondary" onClick={cancel}>
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            className={`${find ? "primary" : "secondary"} inline-flex items-center gap-1.5`}
            disabled={!user || !active || failure?.kind === "provider_content_filter"}
            onClick={start}
          >
            <Bot size={15} />
            {failure?.kind === "review_failed" ? "Retry opening fetched result" : failure?.kind === "timeout" || failure?.kind === "check_failed" ? "Check existing lookup" : connect ? "Connect ProAgentStore" : find ? "Find and add" : "Get lyrics from my agent"}
          </button>
        </div>
      )}
      <p className="text-[0.625rem] text-[var(--cb-muted)]">
        {find ? "Your own ProAgentStore agent copies the page as it is. No AI writes lyrics or chords."
          : "Your own ProAgentStore agent finds the song on the web and copies its lyrics into the box below."}
      </p>
      <div role="status" aria-live="polite">
        {failure && (
          <p className="field-error">
            {find ? "The song was not added." : "No lyrics were imported."} {LOOKUP_MESSAGES[failure.kind]}
            {failure.detail && <> ({failure.detail})</>}{" "}
            {(failure.kind === "not_connected" || failure.kind === "no_grant") && (
              <button
                type="button"
                className="underline"
                onClick={() => void reconnect()}
              >
                Connect ProAgentStore
              </button>
            )}
            {failure.kind !== "provider_content_filter" && (find ? "You can paste the song below instead." : "You can paste the lyrics below instead.")}
          </p>
        )}
      </div>
    </div>
  );
}
