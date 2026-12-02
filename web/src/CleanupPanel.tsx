import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import {
  CLEANUP_MESSAGES,
  CleanupError,
  MAX_PASTE,
  cleanUpSong,
  manageKey,
  type CleanSong,
  type CleanupFailure,
} from "./ai";
import { fas } from "./App";

export default function CleanupPanel({
  onResult,
  chart,
  chartFirst,
  open,
}: {
  onResult: (s: CleanSong, usedChart: boolean) => void;
  // The song's practice chart: with it, the pasted text is the song's lyrics and
  // AI places the chart's chords on them.
  chart?: string;
  // Start in chart mode (the song is still a chart).
  chartFirst?: boolean;
  open?: boolean;
}) {
  const [text, setText] = useState("");
  const [useChart, setUseChart] = useState(Boolean(chart && chartFirst));
  const withChart = Boolean(chart && useChart);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<CleanupFailure | null>(null);
  // A reply that arrives after the editor closed must not reopen it.
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const run = async () => {
    setBusy(true);
    setFailure(null);
    try {
      const result = await cleanUpSong(text, withChart ? chart : undefined);
      if (alive.current) onResult(result, withChart);
    } catch (e) {
      if (alive.current)
        setFailure(e instanceof CleanupError ? e.kind : "failed");
    } finally {
      if (alive.current) setBusy(false);
    }
  };
  return (
    <details
      className="rounded-lg border border-[var(--cb-border)] p-3 text-xs"
      open={Boolean(chartFirst || open)}
    >
      <summary className="cursor-pointer font-semibold">
        {withChart
          ? "Paste the lyrics and let AI place this chart's chords"
          : "Paste a song from a website and clean it up with AI"}
      </summary>
      <div className="mt-3 flex flex-col gap-2">
        {chart && (
          <label className="flex min-h-[44px] items-center gap-2">
            <input
              type="checkbox"
              className="accent-accent"
              checked={useChart}
              disabled={busy}
              onChange={(e) => setUseChart(e.target.checked)}
            />
            Use the practice chart's chords: paste only the lyrics
          </label>
        )}
        <label htmlFor="cleanup-text">
          {chart ? "Pasted lyrics" : "Pasted song text"}
          <textarea
            id="cleanup-text"
            className="mt-1 min-h-32 w-full"
            value={text}
            maxLength={MAX_PASTE}
            spellCheck={false}
            disabled={busy}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste everything you copied. Ads and menus are removed for you."
          />
        </label>
        {!fas.auth.token && (
          <p className="text-[0.6875rem] font-semibold text-ink">
            You're signed out. Sign in from Profile (top right) to use your
            saved Anthropic key.
          </p>
        )}
        <p className="text-[0.625rem] text-[var(--cb-muted)]">
          Uses your own Anthropic key. The result opens below for you to review.
          Nothing is saved until you tap Save song.
        </p>
        <div>
          <button
            type="button"
            className="secondary inline-flex items-center gap-1.5"
            disabled={busy || !text.trim()}
            onClick={run}
          >
            {busy ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Sparkles size={15} />
            )}
            {busy
              ? withChart
                ? "Placing chords..."
                : "Cleaning up..."
              : withChart
                ? "Place chords with AI"
                : "Clean up with AI"}
          </button>
        </div>
        <div role="status" aria-live="polite">
          {failure && (
            <p className="field-error">
              {CLEANUP_MESSAGES[failure]}{" "}
              {failure === "no_key" && (
                <button type="button" className="underline" onClick={manageKey}>
                  Add a key
                </button>
              )}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}
