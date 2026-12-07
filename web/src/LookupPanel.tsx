import { useEffect, useRef, useState } from "react";
import { Bot, Loader2 } from "lucide-react";
import { SignInPrompt } from "@freeappstore/sdk/ui";
import { fas } from "./App";
import {
  LOOKUP_MESSAGES,
  LookupError,
  PROVIDER,
  awaitLookup,
  ensureConnected,
  getPending,
  pendingKey,
  setPending,
  startLookup,
  type Lookup,
} from "./agent";
import { songChart } from "./catalog";
import type { Song } from "./music";

// One tap: the user's ProAgentStore agent looks the song up on the web and the
// result is saved to the library. Paste-and-clean stays as the fallback.
export default function LookupPanel({
  song,
  onResult,
  onPaste,
}: {
  song: Song;
  onResult: (found: Lookup) => void;
  // Opens the paste-and-clean editor, offered after a failure.
  onPaste: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<LookupError | null>(null);
  const [connected, setConnected] = useState<boolean | null>(null);
  const [user, setUser] = useState(fas.auth.user);
  useEffect(() => fas.auth.onChange(setUser), []);
  const abort = useRef<AbortController | null>(null);
  const latest = useRef({ song, onResult });
  latest.current = { song, onResult };
  const key = pendingKey(song);

  useEffect(() => {
    if (!user) return setConnected(null);
    let current = true;
    void fas.keys.has(PROVIDER).then((has) => current && setConnected(has));
    return () => {
      current = false;
    };
  }, [user]);

  // Waits for a task to finish and hands over the song. Leaving the page keeps
  // the pending task, so coming back (or a reload) picks it up again.
  const follow = async (taskId: string, startedAt: number) => {
    const control = new AbortController();
    abort.current = control;
    setBusy(true);
    setFailure(null);
    try {
      const found = await awaitLookup(taskId, startedAt, control.signal);
      if (!found) return;
      setPending(key, null);
      latest.current.onResult(found);
    } catch (e) {
      if (control.signal.aborted) return;
      const error =
        e instanceof LookupError ? e : new LookupError("failed", String(e));
      if (error.kind !== "signed_out") setPending(key, null);
      setFailure(error);
    } finally {
      if (!control.signal.aborted) setBusy(false);
    }
  };

  useEffect(() => {
    const pending = getPending(key);
    if (pending && fas.auth.token) void follow(pending.taskId, pending.startedAt);
    return () => abort.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const start = async () => {
    setFailure(null);
    if (!user) return setFailure(new LookupError("signed_out"));
    setBusy(true);
    try {
      // Not connected yet: this sends the user to ProAgentStore and back.
      if (!(await ensureConnected())) return;
      const { title, artist } = latest.current.song;
      const taskId = await startLookup({ title, artist }, songChart(latest.current.song));
      const startedAt = Date.now();
      setPending(key, { taskId, startedAt });
      await follow(taskId, startedAt);
    } catch (e) {
      setFailure(
        e instanceof LookupError ? e : new LookupError("failed", String(e)),
      );
      setBusy(false);
    }
  };

  const cancel = () => {
    abort.current?.abort();
    setPending(key, null);
    setBusy(false);
  };

  const connect = connected === false;
  return (
    <div className="flex flex-col gap-2 text-xs">
      <SignInPrompt app={fas} action="ask your agent for lyrics" />
      {busy ? (
        <div className="flex flex-wrap items-center gap-3" role="status">
          <span className="inline-flex items-center gap-1.5">
            <Loader2 size={15} className="animate-spin" /> Your agent is
            fetching…
          </span>
          <button type="button" className="secondary" onClick={cancel}>
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            className="secondary inline-flex items-center gap-1.5"
            disabled={!user}
            onClick={start}
          >
            <Bot size={15} />
            {connect ? "Connect ProAgentStore" : "Get lyrics from my agent"}
          </button>
        </div>
      )}
      <p className="text-[0.625rem] text-[var(--cb-muted)]">
        Your own ProAgentStore agent looks the song up on the web. The result
        is saved on this device and you can edit it.
      </p>
      <div role="status" aria-live="polite">
        {failure && (
          <p className="field-error">
            {LOOKUP_MESSAGES[failure.kind]}
            {failure.detail && <> ({failure.detail})</>}{" "}
            {failure.kind === "not_connected" && (
              <button
                type="button"
                className="underline"
                onClick={() => void start()}
              >
                Connect ProAgentStore
              </button>
            )}
            <button type="button" className="underline" onClick={onPaste}>
              Paste with AI
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
