import { useState } from "react";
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

export default function CleanupPanel({
  onResult,
  chart,
  open,
}: {
  onResult: (s: CleanSong) => void;
  // The song's chart: the pasted text is then its lyrics, and AI places the chords.
  chart?: string;
  open?: boolean;
}) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<CleanupFailure | null>(null);
  const run = async () => {
    setBusy(true);
    setFailure(null);
    try {
      onResult(await cleanUpSong(text, chart));
    } catch (e) {
      setFailure(e instanceof CleanupError ? e.kind : "failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <details
      className="rounded-lg border border-[var(--cb-border)] p-3 text-xs"
      open={Boolean(chart || open)}
    >
      <summary className="cursor-pointer font-semibold">
        {chart
          ? "Paste the lyrics and let AI place this chart's chords"
          : "Paste a song from a website and clean it up with AI"}
      </summary>
      <div className="mt-3 flex flex-col gap-2">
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
        <p className="text-[10px] text-[var(--cb-muted)]">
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
              ? chart
                ? "Placing chords..."
                : "Cleaning up..."
              : chart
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
