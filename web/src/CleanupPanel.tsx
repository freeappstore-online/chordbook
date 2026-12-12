import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import {
  CLEANUP_MESSAGES,
  CleanupError,
  MAX_PASTE,
  cleanUpSong,
  manageKeyUrl,
  type CleanSong,
  type CleanupIdentity,
} from "./ai";
import { SignInPrompt } from "@freeappstore/sdk/ui";
import { fas } from "./fas";
import { useGrowingTextarea } from "./use-growing-textarea";
import { lyricSearchLinks } from "./lyric-sources";

export default function CleanupPanel({
  onResult,
  chart,
  chartFirst,
  wordCues,
  cueOnly,
  onsetAnchors,
  songIdentity,
  standalone = false,
  onDirtyChange,
  onRequestChange,
  onBusyChange,
  onFailure,
  disabled = false,
  beforeRun,
  open,
  initialText = "",
}: {
  onResult: (s: CleanSong, usedChart: boolean) => boolean | void;
  // The song's practice chart: with it, the pasted text is the song's lyrics and
  // AI places the chart's chords on them.
  chart?: string;
  wordCues?: boolean;
  cueOnly?: boolean;
  onsetAnchors?: readonly number[];
  songIdentity?: CleanupIdentity;
  standalone?: boolean;
  onDirtyChange?: (dirty: boolean) => void;
  onRequestChange?: () => void;
  onBusyChange?: (busy: boolean) => void;
  onFailure?: () => void;
  disabled?: boolean;
  beforeRun?: () => boolean;
  // Start in chart mode (the song is still a chart).
  chartFirst?: boolean;
  open?: boolean;
  // Text copied from a web page by the user's agent: it is parsed straight away.
  initialText?: string;
}) {
  const [text, setText] = useState(initialText);
  const area = useRef<HTMLTextAreaElement>(null);
  useGrowingTextarea(area, text, standalone);
  const [useChart, setUseChart] = useState(Boolean(chart && chartFirst));
  const withChart = Boolean(chart && useChart);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<CleanupError | null>(null);
  const [refusedRequest, setRefusedRequest] = useState<string | null>(null);
  const [sessionRevision, setSessionRevision] = useState(0);
  useEffect(() => fas.auth.onChange(() => {
    setSessionRevision(revision => revision + 1);
    setRefusedRequest(null);
    setFailure(null);
  }), []);
  const requestSignature = JSON.stringify([text, withChart ? chart : null,
    withChart && wordCues, withChart && cueOnly, withChart ? onsetAnchors : null, songIdentity, sessionRevision]);
  const refusalBlocked = refusedRequest === requestSignature;
  const shownFailure = failure?.kind === "provider_content_filter" && !refusalBlocked ? null : failure;
  // A reply that arrives after the editor closed must not reopen it.
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const run = async () => {
    if (refusalBlocked || disabled || beforeRun?.() === false) return;
    setBusy(true);
    onBusyChange?.(true);
    setFailure(null);
    try {
      const result = await cleanUpSong(text, withChart ? chart : undefined, withChart && wordCues, withChart && cueOnly, withChart ? onsetAnchors : undefined, songIdentity);
      if (alive.current && onResult(result, withChart) === false) throw new CleanupError("changed");
    } catch (e) {
      if (alive.current) {
        const error = e instanceof CleanupError ? e : new CleanupError("failed", String(e));
        if (error.kind === "provider_content_filter") setRefusedRequest(requestSignature);
        // Kind and validation code only, never the text (#100).
        fas.log?.warn?.("chordbook.cleanup_failed", { kind: error.kind, code: error.validation?.code ?? null, chart: withChart });
        setFailure(error);
        onFailure?.();
      }
    } finally {
      if (alive.current) { setBusy(false); onBusyChange?.(false); }
    }
  };
  const searchLinks = songIdentity ? lyricSearchLinks({ title: songIdentity.title, artist: songIdentity.artist ?? "" }) : [];
  const started = useRef(false);
  useEffect(() => {
    if (!initialText || started.current) return;
    started.current = true;
    onDirtyChange?.(true);
    void run();
  }, []); // Once, for the text the agent copied.
  const content = (
      <div className="flex flex-col gap-2">
        {chart && (
          <label className="flex min-h-[44px] items-center gap-2">
            <input
              type="checkbox"
              className="accent-accent"
              checked={useChart}
              disabled={busy}
              onChange={(e) => { setUseChart(e.target.checked); onRequestChange?.(); }}
            />
            Use the practice chart's chords: paste only the lyrics
          </label>
        )}
        {searchLinks.length > 0 && (
          <p className="text-[0.625rem] text-[var(--cb-muted)]">
            Find it on:{" "}
            {searchLinks.map((link, i) => <span key={link.url}>
              {i > 0 && " · "}
              <a className="underline" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            </span>)}
            {" "}(new tab). Copy the page and paste it here.
          </p>
        )}
        <label htmlFor="cleanup-text">
          <span className={standalone ? "visually-hidden" : undefined}>{chart ? "Pasted lyrics" : "Pasted song text"}</span>
          <textarea
            ref={area}
            id="cleanup-text"
            className="mt-1 min-h-32 w-full"
            value={text}
            maxLength={MAX_PASTE}
            spellCheck={false}
            disabled={busy}
            onChange={(e) => { setText(e.target.value); onDirtyChange?.(Boolean(e.target.value)); onRequestChange?.(); }}
            placeholder="Paste everything you copied. Ads and menus are removed for you."
          />
        </label>
        <SignInPrompt app={fas} action="use your saved Anthropic key" />
        <p className="text-[0.625rem] text-[var(--cb-muted)]">
          Uses your own Anthropic key. The result opens as a draft for review.
          Nothing is saved until you tap Save song.
        </p>
        <div className="cleanup-action">
          <button
            type="button"
            className="secondary inline-flex items-center gap-1.5"
            disabled={busy || disabled || refusalBlocked || !text.trim()}
            onClick={run}
          >
            {busy ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <Sparkles size={15} />
            )}
            {standalone ? busy ? "Populating…" : "Populate result" : busy
              ? withChart
                ? "Placing chords..."
                : "Cleaning up..."
              : withChart
                ? "Place chords with AI"
                : "Clean up with AI"}
          </button>
        </div>
        <div role="status" aria-live="polite">
          {shownFailure && (
            <p className="field-error">
              No lyrics were imported.{" "}
              {CLEANUP_MESSAGES[shownFailure.kind]}
              {shownFailure.detail && <> ({shownFailure.detail})</>}
              {fas.auth.user &&
                (shownFailure.kind === "no_key" || shownFailure.kind === "bad_key" || shownFailure.kind === "no_grant") && (
                  <> Signed in as {fas.auth.user.login}.</>
                )}{" "}
              {(shownFailure.kind === "no_key" || shownFailure.kind === "bad_key" || shownFailure.kind === "no_grant") && (
                <a className="underline" href={manageKeyUrl()} target="_blank" rel="noopener noreferrer">
                  {shownFailure.kind === "no_key" ? "Add a key" : shownFailure.kind === "no_grant" ? "Review key access" : "Manage keys"} (new tab)
                </a>
              )}
            </p>
          )}
        </div>
      </div>
  );
  return standalone ? <section className="text-xs">{content}</section> : (
    <details className="rounded-lg border border-[var(--cb-border)] p-3 text-xs" open={Boolean(chartFirst || open)}>
      <summary className="cursor-pointer font-semibold">
        {withChart ? "Paste the lyrics and let AI place this chart's chords" : "Paste a song from a website and clean it up with AI"}
      </summary>
      <div className="mt-3">{content}</div>
    </details>
  );
}
