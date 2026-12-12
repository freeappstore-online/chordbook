import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, CornerDownLeft, Link2, Pencil, Redo2, Undo2, X } from "lucide-react";
import CleanupPanel from "./CleanupPanel";
import { chartContext, type ChartContext } from "./chart-context";
import { Sheet } from "./Sheet";
import { joinReviewLine, moveReviewBoundary, readLyricReview, splitReviewLine, writeLyricReview } from "./lyric-review";
import { useGrowingTextarea } from "./use-growing-textarea";
import type { Song } from "./song";
import { fas } from "./fas";
import type { AIImportSaveResult } from "./ai-diagnostic-state";
import { recordDiagnostic, type LookupDiagnostics } from "./ai-diagnostics";
import LookupPanel from "./LookupPanel";
import FindSongPanel from "./FindSongPanel";
import { bodyChords, keepPageChords, pageCapo, pageChords, sameName, shapeKey, type SongName } from "./find-song";
import { lookupNote, type LookupActivity } from "./lookup-state";

type History = { past: Song[]; current: Song | null; future: Song[] };
const unchanged = (a: Song, b: Song) => a.body === b.body && a.key === b.key && a.bpm === b.bpm;

// The one AI pop-up (#100): agent lookup, site links, paste, and review of the
// result. Manual song creation remains in Editor; AI never saves until review is done.
export default function AIPasteDialog({ song, chart, initialResult, initialOwner, initialText, note: initialNote, diagnostics: initialDiagnostics, find, onOwner, onLookupActivity, onSave, onClose }: {
  song: Song;
  chart?: ChartContext;
  initialResult?: Song;
  initialOwner?: string | null;
  // Lyrics your agent copied from a web page, parsed here like pasted text.
  initialText?: string;
  // Where the text came from, kept on the saved song.
  note?: string;
  diagnostics?: LookupDiagnostics;
  // Adding a new song: the one picked in search, what is here already, and how to open it.
  find?: { songs: Song[]; name?: SongName; open: (song: Song) => void };
  onOwner?: (owner: string | null) => void;
  onLookupActivity?: (activity: LookupActivity) => void;
  onSave: (song: Song, owner: string | null, replace?: boolean, notice?: string) => AIImportSaveResult;
  onClose: () => void;
}) {
  const arrangement = chart ?? chartContext(song);
  // Text your agent copied replaces the paste box and is populated straight away.
  const [fetched, setFetched] = useState<{ run: number; text?: string; note?: string; source?: string; diagnostics?: LookupDiagnostics }>(
    { run: 0, text: initialText, note: initialNote, diagnostics: initialDiagnostics });
  const { note, diagnostics } = fetched;
  // The song the user named, with the page their agent copied; saved by itself
  // once parsed with chords, unless they edit that text first.
  const [named, setNamed] = useState<{ name: SongName; page: string } | null>(null);
  const [autoSave, setAutoSave] = useState(false);
  const reviewOpened = useRef(Boolean(initialResult));
  useEffect(() => { if (initialResult) recordDiagnostic(diagnostics, "review_opened", {}, true); }, [diagnostics, initialResult]);
  const [history, setHistory] = useState<History>({ past: [], current: initialResult ?? null, future: [] });
  const [selected, setSelected] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [failure, setFailure] = useState("");
  // The library copy changed while this was open: saving needs a choice (#98).
  const [conflict, setConflict] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [pane, setPane] = useState<"original" | "result">(initialResult ? "result" : "original");
  const [check, setCheck] = useState<number[]>([]);
  const [details, setDetails] = useState(false);
  const [sourceRevision, setSourceRevision] = useState(0);
  const [resultRevision, setResultRevision] = useState(initialResult ? 0 : -1);
  const [requestFailed, setRequestFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [account, setAccount] = useState(fas.auth.user?.id ?? null);
  const [owner, setOwner] = useState<string | null | undefined>(initialResult ? initialOwner === undefined ? fas.auth.user?.id ?? null : initialOwner : undefined);
  const requestOwner = useRef<string | null | undefined>(undefined);
  const accountChanged = owner !== undefined && owner !== account;
  useEffect(() => fas.auth.onChange(user => setAccount(user?.id ?? null)), []);
  const dirty = useRef(false);
  const dialog = useRef<HTMLDivElement>(null);
  const selectedArea = useRef<HTMLTextAreaElement>(null);
  const plainArea = useRef<HTMLTextAreaElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const latest = useRef({ song, current: history.current });
  latest.current = { song, current: history.current };
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const save = (replace: boolean, notice?: string) => {
    if (owner === undefined || owner !== (fas.auth.user?.id ?? null)) {
      setFailure("Your sign-in changed. The result was not saved; your original text and result were kept.");
      return;
    }
    if (!history.current) return;
    const saveAttempt = diagnostics ? (diagnostics.attempt.saveAttempt ?? 0) + 1 : undefined;
    if (diagnostics) diagnostics.attempt.saveAttempt = saveAttempt;
    recordDiagnostic(diagnostics, "save_attempted", { saveAttempt });
    const result = notice ? onSave(history.current, owner, replace, notice) : onSave(history.current, owner, replace);
    setConflict(false); setFailure("");
    if (result === true) recordDiagnostic(diagnostics, "saved", { saveAttempt });
    else {
      const code = result && typeof result === "object" ? result.failed : "save_failed";
      recordDiagnostic(diagnostics, "save_failed", { saveAttempt, code });
      if (code === "changed") setConflict(true);
      else setFailure("The result could not be saved. Your original text and result are still here.");
    }
  };
  useEffect(() => {
    if (!autoSave || !history.current) return;
    setAutoSave(false);
    const chords = bodyChords(history.current.body).size;
    const site = fetched.source && new URL(fetched.source).hostname.replace(/^www\./, "");
    save(false, `Added “${history.current.title}” with ${chords} chord${chords === 1 ? "" : "s"}${site ? ` from ${site}` : ""}. Play it through to check it.`);
  }, [autoSave]); // After the result and its owner are in place.
  let model: ReturnType<typeof readLyricReview> | null = null;
  try { if (history.current) model = readLyricReview(history.current.body); }
  catch { /* An uncharted result remains editable as plain song text. */ }
  const texts = model?.occurrences.map(item => item.text) ?? [];
  useGrowingTextarea(selectedArea, editText);
  useGrowingTextarea(plainArea, history.current?.body ?? "", Boolean(history.current && !model?.occurrences.length));
  const close = () => {
    if ((!dirty.current && !history.current) || window.confirm("Discard this unsaved AI import?")) {
      if (history.current) recordDiagnostic(diagnostics, "discarded", {}, true);
      closeRef.current();
    }
  };
  const closeCurrent = useRef(close);
  closeCurrent.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLElement>(find ? ".find-song input" : "textarea")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeCurrent.current(); }
      if (event.key !== "Tab") return;
      const items = [...dialog.current?.querySelectorAll<HTMLElement>("button:not(:disabled),input:not(:disabled),textarea:not(:disabled),a[href]") ?? []]
        .filter(element => !element.closest("[hidden]") && (!element.checkVisibility || element.checkVisibility()));
      const first = items[0], last = items[items.length - 1];
      if (!dialog.current?.contains(document.activeElement)) { event.preventDefault(); first?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", keydown);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", keydown); document.body.style.overflow = old; previous?.focus(); };
  }, []);
  useEffect(() => {
    if (selected !== null && model?.occurrences[selected]) setEditText(model.occurrences[selected].text);
  }, [history.current, selected]); // Keep undo/redo and a new result in sync.
  useEffect(() => { if (selected !== null) selectedArea.current?.focus(); }, [selected]);
  useEffect(() => { if (pane === "result") resultHeading.current?.focus(); }, [pane]);
  const commit = (next: Song) => {
    setFailure("");
    setInvalid(false);
    setHistory(old => ({ past: old.current ? [...old.past, old.current].slice(-50) : old.past, current: next, future: [] }));
  };
  const editLyrics = (nextTexts: readonly string[]) => {
    if (!model || !history.current) return;
    try { commit({ ...history.current, body: writeLyricReview(model, nextTexts) }); }
    catch (error) { setInvalid(true); setFailure(error instanceof Error ? error.message : "The lyrics could not be adjusted safely."); }
  };
  const select = (id: number) => {
    if (!model?.occurrences[id]) return;
    setFailure(""); setInvalid(false); setSelected(id); setEditText(model.occurrences[id].text);
  };
  const historyStep = (direction: "undo" | "redo") => {
    setFailure("");
    setInvalid(false);
    setHistory(old => direction === "undo" && old.past.length ? {
      past: old.past.slice(0, -1), current: old.past[old.past.length - 1], future: old.current ? [old.current, ...old.future] : old.future,
    } : direction === "redo" && old.future.length ? {
      past: old.current ? [...old.past, old.current] : old.past, current: old.future[0], future: old.future.slice(1),
    } : old);
  };
  const icon = (label: string, content: ReactNode, action: () => void, disabled = false) =>
    <button type="button" className="header-icon" aria-label={label} title={label} disabled={disabled} onPointerDown={event => event.preventDefault()} onClick={action}>{content}</button>;
  return <div className="modal-backdrop ai-import-backdrop">
    <div ref={dialog} className="editor-dialog ai-import-dialog" role="dialog" aria-modal="true" aria-labelledby="ai-import-title">
      <header className="editor-header">
        <h2 id="ai-import-title">{find ? "Add a song with AI" : "Import with AI"}</h2>
        <button type="button" className="icon-button" aria-label="Close AI import" onClick={close}><X size={22} /></button>
      </header>
      <div className="ai-import-tabs" role="tablist" aria-label="AI import view">
        <button type="button" role="tab" aria-selected={pane === "original"} onClick={() => setPane("original")}>Original</button>
        <button type="button" role="tab" aria-selected={pane === "result"} onClick={() => setPane("result")}>Result</button>
      </div>
      <div className="ai-import-scroll">
        <section className={`ai-import-pane ai-import-original ${pane === "original" ? "is-current" : ""}`} aria-label="Original text">
          <h3>Original</h3>
          {song.title.trim() && <p className="ai-import-song">{song.title}{song.artist.trim() && <span> · {song.artist}</span>}</p>}
          {note && <p className="ai-alignment-hint">{note}</p>}
          {song.title.trim() && <LookupPanel song={song} chart={chart} onActivity={onLookupActivity}
            onResult={found => {
              setFetched(old => ({ run: old.run + 1, text: found.text, note: lookupNote(found),
                diagnostics: found.diagnostics ? { attempt: found.diagnostics.attempt, owner: found.diagnostics.owner } : undefined }));
              setSourceRevision(value => value + 1); setPane("original");
              return true;
            }} />}
          {find && <>
            <FindSongPanel songs={find.songs} initial={find.name} open={find.open} disabled={busy || accountChanged} onActivity={onLookupActivity}
              onDirtyChange={value => { dirty.current = value; setNamed(null); }}
              onFound={(found, name) => {
                setNamed({ name, page: found.text });
                setFetched(old => ({ run: old.run + 1, text: found.text, source: found.sources[0],
                  note: lookupNote(found, pageChords(found.text).size ? "Chords and lyrics" : "Lyrics"),
                  diagnostics: found.diagnostics ? { attempt: found.diagnostics.attempt, owner: found.diagnostics.owner } : undefined }));
                setSourceRevision(value => value + 1);
              }} />
            <h4 className="mt-4">Or paste a song you copied</h4>
          </>}
          <CleanupPanel key={fetched.run} standalone open initialText={fetched.text} songIdentity={named?.name ?? { title: song.title, artist: song.artist }}
            disabled={accountChanged} beforeRun={() => {
              if (owner === undefined || owner === (fas.auth.user?.id ?? null)) return true;
              setFailure("Your sign-in changed. This import belongs to the previous account; start another import separately.");
              return false;
            }}
            chart={arrangement?.body} wordCues={arrangement?.wordCues}
            cueOnly={arrangement?.cueOnly} onsetAnchors={arrangement?.onsetAnchors}
            chartFirst={Boolean(chart) || song.kind === "chart"} onDirtyChange={(value) => { dirty.current = value; }}
            onRequestChange={() => { setNamed(null); setSourceRevision(value => value + 1); setRequestFailed(false); }}
            onBusyChange={(working) => { if (working) requestOwner.current = fas.auth.user?.id ?? null; setBusy(working); }} onFailure={() => setRequestFailed(true)}
            onResult={(result, usedChart) => {
              const currentAccount = fas.auth.user?.id ?? null;
              if (owner !== undefined && owner !== currentAccount) return false;
              if (requestOwner.current !== undefined && requestOwner.current !== currentAccount) {
                setFailure("Your sign-in changed while AI was working. The reply was discarded; your text was kept.");
                return false;
              }
              if (!unchanged(latest.current.song, song) || latest.current.current !== history.current) return false;
              // Chords the copied page does not show are not kept.
              const capo = named ? pageCapo(named.page) : 0;
              const body = named ? keepPageChords(result.body, named.page) : result.body;
              commit({ ...latest.current.song, kind: "original", body, ...(note ? { note } : {}),
                ...(usedChart ? { key: arrangement!.key, bpm: arrangement!.bpm } : {
                  title: song.title.trim() || result.title, artist: song.artist.trim() || result.artist || "", key: result.key ?? song.key,
                }),
                // The page's spelling of the name, if it is the same song.
                ...(named && !sameName({ title: result.title, artist: result.artist ?? "" }, named.name) ? named.name : {}),
                ...(named ? { capo, key: shapeKey(result.key ?? song.key, capo, bodyChords(body)) } : {}),
              });
              setCheck(result.check ?? []);
              setSelected(null); setPane("result"); setDetails(!song.title.trim() && !result.title.trim());
              setAutoSave(Boolean(named && bodyChords(body).size));
              setResultRevision(sourceRevision); setRequestFailed(false);
              setOwner(currentAccount); onOwner?.(currentAccount);
              if (!reviewOpened.current) { reviewOpened.current = true; recordDiagnostic(diagnostics, "review_opened", {}, true); }
              return true;
            }} />
        </section>
        <section className={`ai-import-pane ai-import-result ${pane === "result" ? "is-current" : ""}`} aria-label="AI result">
          <div className="ai-import-result-heading"><h3 ref={resultHeading} tabIndex={-1}>Result</h3><div>
            {icon("Undo correction", <Undo2 size={17} />, () => historyStep("undo"), !history.past.length)}
            {icon("Redo correction", <Redo2 size={17} />, () => historyStep("redo"), !history.future.length)}
            {icon("Edit song details", <Pencil size={17} />, () => setDetails(value => !value), !history.current)}
          </div></div>
          {history.current ? <>
            {accountChanged && <p className="field-error" role="alert">Your sign-in changed. This result belongs to the previous account and cannot be saved here. Your text and result were kept.</p>}
            {(requestFailed || resultRevision !== sourceRevision) && <p className="ai-alignment-hint" role="status">
              {requestFailed ? "The latest request failed. Showing the previous result; nothing was saved." : "Original text changed. This preview is from the earlier text."}
            </p>}
            <p className="ai-import-song">{history.current.title || "Untitled song"}{history.current.artist && <span> · {history.current.artist}</span>}</p>
            {details && <div className="ai-import-details">
              <label>Song title<input maxLength={160} value={history.current.title} onChange={event => commit({ ...history.current!, title: event.target.value })} /></label>
              <label>Artist<input maxLength={160} value={history.current.artist} onChange={event => commit({ ...history.current!, artist: event.target.value })} /></label>
            </div>}
            {named && !model?.occurrences.length && <p className="field-error" role="alert">
              Only lyrics were found, without chords, so the song was not added. Save it as it is, or paste a page with chords under Original.
            </p>}
            {model?.occurrences.length ? <>
              {check.length > 0 && <p className="ai-alignment-hint" role="status">
                These lyrics differ from the chart's phrases here. Check the words at{" "}
                {check.map((id, i) => <span key={id}>{i > 0 && ", "}<button type="button" className="underline" onClick={() => select(id)}>chord {id + 1}</button></span>)}.
              </p>}
              <div className="ai-alignment-tools" aria-label="Lyric alignment controls">
                {icon("Move first word to previous chord", <ArrowLeft size={17} />, () => editLyrics(moveReviewBoundary(texts, selected!, -1)), selected === null || selected === 0)}
                {icon("Move last word to next chord", <ArrowRight size={17} />, () => editLyrics(moveReviewBoundary(texts, selected!, 1)), selected === null || selected >= texts.length - 1)}
                {icon("Move first line to previous chord", <><ArrowLeft size={14} /><span aria-hidden="true">¶</span></>, () => editLyrics(moveReviewBoundary(texts, selected!, -1, "line")), selected === null || selected === 0)}
                {icon("Move last line to next chord", <><span aria-hidden="true">¶</span><ArrowRight size={14} /></>, () => editLyrics(moveReviewBoundary(texts, selected!, 1, "line")), selected === null || selected >= texts.length - 1)}
                {icon("Split lyric line at cursor", <CornerDownLeft size={17} />, () => editLyrics(splitReviewLine(texts, selected!, selectedArea.current?.selectionStart ?? 0)), selected === null)}
                {icon("Join lyric line at cursor", <Link2 size={17} />, () => editLyrics(joinReviewLine(texts, selected!, selectedArea.current?.selectionStart ?? 0)), selected === null)}
              </div>
              <p className="ai-alignment-hint">{selected === null ? "Select a chord to adjust its words." : `Editing chord ${selected + 1}: ${model.occurrences[selected]?.chord}. Chords and timing stay fixed.`}</p>
              <div className="ai-result-sheet">
                <Sheet body={history.current.body} active={selected ?? -1} hideComments selectionMode onSeek={select}
                  lyricEditor={selected === null ? undefined : { occurrence: selected, content: <textarea ref={selectedArea} aria-label={`Lyrics at chord ${selected + 1}`}
                    rows={1} value={editText} onChange={event => { setEditText(event.target.value); const next = [...texts]; next[selected] = event.target.value; editLyrics(next); }} /> }} />
              </div>
            </> : <label className="ai-plain-result">Song text<textarea ref={plainArea} value={history.current.body} onChange={event => commit({ ...history.current!, body: event.target.value })} /></label>}
          </> : <p className="ai-import-empty">Populate the result to review and adjust it here.</p>}
          {failure && <p className="field-error" role="alert">{failure}</p>}
          {conflict && <p className="field-error" role="alert">
            Your saved copy of this song changed while this was open, maybe in another tab. Nothing was saved yet.{" "}
            <button type="button" className="underline" onClick={() => save(true)}>Replace my saved copy with this result</button>
          </p>}
        </section>
      </div>
      <footer className="editor-footer ai-import-footer">
        <span className="draft-note">Nothing is saved until you save this result.</span>
        <div><button type="button" className="secondary" onClick={close}>Cancel</button>
          <button type="button" className="primary" disabled={!history.current || invalid || busy || accountChanged} onClick={() => save(false)}><Check size={17} />{history.current && (requestFailed || resultRevision !== sourceRevision) ? "Save previous result" : "Save result"}</button></div>
      </footer>
    </div>
  </div>;
}
