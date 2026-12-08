import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import {
  CLEANUP_MESSAGES,
  CleanupError,
  MAX_PASTE,
  cleanUpSong,
  manageKey,
  type CleanSong,
} from "./ai";
import { SignInPrompt } from "@freeappstore/sdk/ui";
import { fas } from "./App";
import type { LyricFormat } from "./lyric-placement";

export default function CleanupPanel({
  onResult,
  chart,
  chartFirst,
  lyricFormat,
  wordCues,
  cueOnly,
  onsetAnchors,
  open,
}: {
  onResult: (s: CleanSong, usedChart: boolean) => boolean | void;
  // The song's practice chart: with it, the pasted text is the song's lyrics and
  // AI places the chart's chords on them.
  chart?: string;
  lyricFormat?: LyricFormat;
  wordCues?: boolean;
  cueOnly?: boolean;
  onsetAnchors?: readonly number[];
  // Start in chart mode (the song is still a chart).
  chartFirst?: boolean;
  open?: boolean;
}) {
  const [text, setText] = useState("");
  const [useChart, setUseChart] = useState(Boolean(chart && chartFirst));
  const withChart = Boolean(chart && useChart);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<CleanupError | null>(null);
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
      const result = await cleanUpSong(text, withChart ? chart : undefined, withChart ? lyricFormat : undefined, withChart && wordCues, withChart && cueOnly, withChart ? onsetAnchors : undefined);
      if (alive.current && onResult(result, withChart) === false) throw new CleanupError("changed");
    } catch (e) {
      if (alive.current)
        setFailure(
          e instanceof CleanupError ? e : new CleanupError("failed", String(e)),
        );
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
        <SignInPrompt app={fas} action="use your saved Anthropic key" />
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
              {CLEANUP_MESSAGES[failure.kind]}
              {failure.detail && <> ({failure.detail})</>}
              {fas.auth.user &&
                (failure.kind === "no_key" || failure.kind === "bad_key") && (
                  <> Signed in as {fas.auth.user.login}.</>
                )}{" "}
              {(failure.kind === "no_key" || failure.kind === "bad_key") && (
                <button type="button" className="underline" onClick={manageKey}>
                  {failure.kind === "no_key" ? "Add a key" : "Manage keys"}
                </button>
              )}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}
