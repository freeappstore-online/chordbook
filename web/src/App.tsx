import SearchBar from "./SearchBar";
import { recentSongs, useRecentlyViewed } from "./recently-viewed";
import SongCollections, { CollectionAction } from "./SongCollections";
import type { ChartContext } from "./ai-chart";
import type { AIImportSaveResult, LookupDiagnostics } from "./ai-diagnostic-state";
import { collectionChange, collectionMember } from "./collections";
import {
  CATALOG,
  GENRES,
  catalogBySlug,
  catalogSong,
  identity,
  songSlug,
  withDefaultLabels,
} from "./catalog";
import { songPlayback, validPlayback, type PlaybackPrefs, type SongPlayback } from "./playback";
import { lookupNote, takeConnectResult, type Lookup, type LookupActivity, type LookupApplyResult } from "./lookup-state";
import { DEFAULT_PREFS, validPrefs, type ReaderPrefs } from "./reader-preferences";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { initApp } from "@freeappstore/sdk";
import { ProfilePage, Shell } from "@freeappstore/sdk/ui";
import {
  getPreference,
  preferenceKey,
  setPreference,
  watchPreference,
} from "@freeappstore/sdk/persist";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Guitar,
  Music2,
  Plus,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  chordsIn,
  fromChordPro,
  newSong,
  validSongs,
  type Song,
} from "./music";
import { AMAZING_GRACE_BODY, correctedAmazingGrace, LIBRARY } from "./library";
import { beatLesson } from "./beat-lessons";
import { legacyStarterChart } from "./catalog-source";
import { pwa } from "./pwa";
import { PWA_ERROR } from "./fas-capabilities/pwa";
// Opened on demand: keeps the first load small.
const Settings = lazy(() => import("./Settings"));
const Editor = lazy(() => import("./Editor"));
const AIPasteDialog = lazy(() => import("./AIPasteDialog"));
const DesktopSongBridge = lazy(() => import("./DesktopSongBridge"));
const Discover = lazy(() => import("./Discover"));
const Reader = lazy(() => import("./Reader"));
export const fas = initApp({ appId: "chordbook" });

const INITIAL = getPreference("chordbook", "songs", validSongs);
// An unreadable library is replaced by the next save: keep a copy of it first.
if (!INITIAL.ok) {
  try {
    const key = preferenceKey("chordbook", "songs");
    const raw = key.ok ? localStorage.getItem(key.value) : null;
    if (key.ok && raw)
      localStorage.setItem(`${key.value}.unreadable-${Date.now()}`, raw);
  } catch {
    // Storage is unavailable: there is nothing to keep.
  }
}
const TITLE = "Chordbook — Your guitar songbook";
const AI_SAVED_NOTICE = "AI result saved to My library on this device.";
const PREFS = getPreference("chordbook", "reader", validPrefs);
const PLAYBACK = getPreference("chordbook", "playback", validPlayback);

const KIND_LABELS: Record<Song["kind"], string> = {
  chart: "Song chart",
  starter: "Chord starter",
  traditional: "Traditional",
  original: "Your song",
};
// Each song has its own address, so a reload or a home-screen link opens it.
const songRoute = (path: string) => {
  const m = path.match(/^\/song\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : null;
};
// The library song or catalog preview a song address points at.
function resolveSong(path: string, songs: Song[]) {
  const slug = songRoute(path);
  if (!slug) return null;
  const entry = catalogBySlug(slug);
  const saved = songs.find((s) => songSlug(s) === slug)
    ?? (entry && songs.find((s) => identity(s.title, s.artist) === identity(entry.title, entry.artist)));
  if (saved) return { saved, preview: null };
  return entry ? { saved: null, preview: catalogSong(entry) } : null;
}
// The SDK's Settings page lives at /settings; /profile is the old address.
const isSettings = (href: string) =>
  /^\/(settings|profile)(?:[?#]|$)/.test(href);

export default function App() {
  const [path, setPath] = useState(location.pathname);
  const [songs, setSongs] = useState<Song[]>(
    (INITIAL.ok && INITIAL.value ? INITIAL.value : LIBRARY).map(
      withDefaultLabels,
    ),
  );
  // The song the address points at when the app opens.
  const [opened] = useState(() => resolveSong(location.pathname, songs));
  const [selected, setSelected] = useState(
    opened?.saved?.id ?? "amazing-grace",
  );
  const [tab, setTab] = useState<"library" | "discover" | "setlist" | "recent">("library");
  const recent = useRecentlyViewed(fas.auth);
  const recentRef = useRef(recent);
  recentRef.current = recent;
  useEffect(() => {
    const initial = opened?.saved ?? opened?.preview;
    if (initial) recentRef.current.enter(initial);
  }, [opened]);
  const [label, setLabel] = useState("all");
  const [prefs, setPrefs] = useState<ReaderPrefs>(
    PREFS.ok && PREFS.value
      ? { ...DEFAULT_PREFS, ...PREFS.value }
      : DEFAULT_PREFS,
  );
  const [playback, setPlayback] = useState<SongPlayback>(
    PLAYBACK.ok && PLAYBACK.value ? PLAYBACK.value : {},
  );
  const playbackFor = (s: Song) => songPlayback(playback, songSlug(s), s);
  const [draft, setDraft] = useState<Song | null>(null);
  const [aiImport, setAIImport] = useState<{ song: Song; chart?: ChartContext; baseline?: Song; initialText?: string; note?: string; owner?: string | null; diagnostics?: LookupDiagnostics } | null>(null);
  // A Discover song opened before it is added to the library.
  const [preview, setPreview] = useState<Song | null>(opened?.preview ?? null);
  const [notice, setNotice] = useState(
    INITIAL.ok
      ? ""
      : "Saved library could not be read. A copy of it was kept on this device; the built-in songs are shown.",
  );
  const membershipNotice = useRef("");
  const lookupActivity = (activity: LookupActivity) => {
    // A fresh storage error is useful; an older collection/import success must
    // not remain beside a failed lyric request and imply that it succeeded.
    setNotice(current => activity === "working" || current === membershipNotice.current || current === AI_SAVED_NOTICE ? "" : current);
  };
  const [playing, setPlaying] = useState(false);
  const [mobileSheet, setMobileSheet] = useState(Boolean(opened));
  // Top-bar spot where the reader puts its song actions.
  const [readerSlot, setReaderSlot] = useState<HTMLElement | null>(null);
  const [desktopAccessSlot, setDesktopAccessSlot] = useState<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const readerMemory = useRef(new Map<string, number>());
  const songsRef = useRef(songs);
  songsRef.current = songs;
  const saved = songs.find((s) => s.id === selected) ?? songs[0];
  const song = preview ?? saved;
  const membership = song ? collectionMember(songs, song) : undefined;
  // Another tab or the installed app saved the library: use its copy, so this
  // tab's next save doesn't overwrite it.
  useEffect(
    () =>
      watchPreference("chordbook", "songs", () => {
        const next = getPreference("chordbook", "songs", validSongs);
        if (next.ok && next.value) setSongs(next.value.map(withDefaultLabels));
      }),
    [],
  );
  useEffect(() => watchPreference("chordbook", "playback", () => {
    const next = getPreference("chordbook", "playback", validPlayback);
    if (next.ok) setPlayback(next.value ?? {});
  }), []);
  useEffect(() => {
    const sync = () => {
      setPath(location.pathname);
      setPlaying(false);
      const found = resolveSong(location.pathname, songsRef.current);
      if (found) {
        recentRef.current.enter(found.saved ?? found.preview!);
        setPreview(found.preview);
        if (found.saved) setSelected(found.saved.id);
        setMobileSheet(true);
      } else if (location.pathname === "/") {
        recentRef.current.leave();
        setMobileSheet(false);
      }
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const onSettings = isSettings(path);
  // A song's address names it, also for a home-screen shortcut.
  const songTitle = songRoute(path) && song?.title;
  useEffect(() => {
    document.title = songTitle ? `${songTitle} · Chordbook` : TITLE;
  }, [songTitle]);
  // Put an address in the bar without adding a history entry for the same one.
  const go = (href: string) => {
    if (location.pathname === href) return;
    history.pushState(null, "", href);
    setPath(href);
  };
  const navigate = (href: string) => {
    // Profile's song settings apply to a library song, not a Discover preview.
    if (isSettings(href)) setPreview(null);
    go(href);
    setPlaying(false);
  };
  useEffect(
    () => pwa.addBusyGuard(() => Boolean(draft) || Boolean(aiImport) || playing),
    [draft, aiImport, playing],
  );
  useEffect(() => {
    const failed = (e: Event) => {
      const error = (e as CustomEvent).detail;
      setNotice(
        `Update failed: ${error instanceof Error ? error.message : String(error)}. Close every Chordbook tab or window, then open it again.`,
      );
    };
    window.addEventListener(PWA_ERROR, failed);
    return () => window.removeEventListener(PWA_ERROR, failed);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 6500);
    return () => clearTimeout(t);
  }, [notice]);
  const persist = (next: Song[]) => {
    const result = setPreference("chordbook", "songs", next, validSongs);
    if (!result.ok) {
      setNotice(
        `Could not save (${result.reason}). Please export your song and try again.`,
      );
      return false;
    }
    songsRef.current = next;
    setSongs(next);
    return true;
  };
  const update = (next: Song) =>
    persist(songs.map((s) => (s.id === next.id ? next : s)));
  const changePlayback = (s: Song, value: PlaybackPrefs) => {
    const latest = getPreference("chordbook", "playback", validPlayback);
    const next = { ...(latest.ok ? latest.value : playback), [songSlug(s)]: value };
    const result = setPreference("chordbook", "playback", next, validPlayback);
    // Keep the controls useful even when this browser cannot save preferences.
    setPlayback(next);
    if (!result.ok)
      setNotice(`Your playback settings apply now but could not be remembered (${result.reason}).`);
  };
  // Swap two songs' places in the library (setlist reordering).
  const swap = (a: Song, b: Song) => {
    const next = [...songs];
    const i = next.indexOf(a),
      j = next.indexOf(b);
    [next[i], next[j]] = [next[j], next[i]];
    persist(next);
  };
  const save = (next: Song) => {
    if (!next.title.trim()) {
      setNotice("Give your song a title before saving.");
      return;
    }
    if (!next.body.trim()) {
      setNotice("Add lyrics or at least one chord before saving.");
      return;
    }
    const cleaned = {
      ...next,
      title: next.title.trim(),
      artist: next.artist.trim(),
    };
    if (
      persist(
        songs.some((s) => s.id === next.id)
          ? songs.map((s) => (s.id === next.id ? cleaned : s))
          : [...songs, cleaned],
      )
    ) {
      choose(cleaned);
      setDraft(null);
      setNotice("Song saved on this device.");
    }
  };
  const changeCollection = (target: Song, action: "library" | "setlist" | "remove-setlist", open = false) => {
    const latest = getPreference("chordbook", "songs", validSongs);
    const current = (latest.ok && latest.value ? latest.value : songsRef.current).map(withDefaultLabels);
    const result = collectionChange(current, target, action);
    if (result.changed && !persist(result.songs)) return false;
    if (!result.changed) {
      songsRef.current = result.songs;
      setSongs(result.songs);
    }
    if (open) choose(result.song);
    else if (preview && collectionMember(result.songs, preview)) {
      setPreview(null);
      setSelected(result.song.id);
    }
    const content = result.song.kind === "chart" ? "Chord chart" : result.song.kind === "starter" ? "Chord starter" : "Song";
    const message = action === "remove-setlist"
      ? "Removed from My setlist. The song is still in My library."
      : action === "setlist"
        ? result.added ? `${content} added to My setlist and saved to My library.` : `${content} added to My setlist. Already saved in My library.`
        : result.added ? `${content} saved to My library on this device.` : `${content} is already in My library.`;
    membershipNotice.current = message;
    setNotice(message);
    return true;
  };
  const add = (next: Song) => changeCollection(next, "library", true);
  // A Discover song opened before it is added to the library.
  const openPreview = (s: Song, automatic = false) => {
    const existing = collectionMember(songsRef.current, s);
    if (existing) return choose(existing, automatic);
    recent.enter(s, automatic);
    go(`/song/${songSlug(s)}`);
    setPreview(s);
    setPlaying(false);
    setMobileSheet(true);
  };
  const choose = (s: Song, automatic = false) => {
    recent.enter(s, automatic);
    go(`/song/${songSlug(s)}`);
    setPreview(null);
    setSelected(s.id);
    setPlaying(false);
    setMobileSheet(true);
  };
  // A lookup by the user's agent: the song's own sheet, or a new library song
  // when it was still a Discover preview.
  const lookedUp = (target: Song, found: Lookup): LookupApplyResult => {
    const latest = getPreference("chordbook", "songs", validSongs);
    if (!latest.ok) {
      setNotice("Saved library could not be read. No lyrics were imported.");
      return false;
    }
    const wasSaved = songsRef.current.some(song => song.id === target.id);
    const current = (latest.value ?? songsRef.current).map(withDefaultLabels);
    const existing = collectionMember(current, target);
    if (wasSaved && !existing) {
      songsRef.current = current; setSongs(current);
      setNotice("No lyrics were imported. The song was removed from My library while the lookup was running.");
      return "changed";
    }
    if (existing && (existing.id !== target.id || existing.body !== target.body || existing.key !== target.key || existing.bpm !== target.bpm)) {
      // Do not treat catalog membership/deduplication as a saved lyric import.
      // Keep the newer personal copy, including copies created in another tab.
      songsRef.current = current; setSongs(current);
      return "changed";
    }
    // The copied page text opens in Paste with AI, which parses it for review.
    setAIImport({ song: existing ?? target, chart: found.chart, baseline: existing, initialText: found.text, note: lookupNote(found), owner: fas.auth.user?.id ?? null, diagnostics: found.diagnostics ? { attempt: found.diagnostics.attempt, owner: found.diagnostics.owner } : undefined });
    setPlaying(false);
    setNotice("");
    return true;
  };
  const openAIImport = (target: Song, chart?: ChartContext) => {
    setNotice("");
    setPlaying(false);
    setAIImport({ song: { ...target }, chart, baseline: collectionMember(songsRef.current, target) });
  };
  // replace: the user chose to save over a library copy that changed while
  // the import was open (#98).
  const saveAIImport = (next: Song, owner: string | null, replace = false): AIImportSaveResult => {
    if (!aiImport || aiImport.owner === undefined || owner !== aiImport.owner || owner !== (fas.auth.user?.id ?? null)) {
      setNotice("Your sign-in changed. The AI result was not saved.");
      return { failed: "account_changed" };
    }
    if (!aiImport || !next.title.trim() || !next.body.trim()) {
      setNotice("Give the AI result a title and song text before saving. Nothing was saved.");
      return { failed: "empty_draft" };
    }
    const latest = getPreference("chordbook", "songs", validSongs);
    if (!latest.ok) { setNotice("Your library could not be read. The AI result was not saved."); return { failed: "storage_read" }; }
    const current = (latest.value ?? songsRef.current).map(withDefaultLabels);
    const existing = collectionMember(current, aiImport.baseline ?? next);
    const baseline = aiImport.baseline;
    const changed = baseline
      ? !existing ? ["missing"] : (["id", "body", "key", "bpm"] as const).filter(field => existing[field] !== baseline[field])
      : existing ? ["added"] : [];
    if (changed.length && !replace) {
      // Field names only, never lyrics, so a report can be diagnosed.
      fas.log?.warn?.("chordbook.import_conflict", { fields: changed });
      return { failed: "changed" };
    }
    const cleaned = { ...(existing ?? next), title: next.title.trim(), artist: next.artist.trim(),
      body: next.body, key: next.key, bpm: next.bpm, kind: next.kind, note: next.note };
    if (!persist(existing ? current.map(item => item.id === existing.id ? cleaned : item) : [...current, cleaned])) return { failed: "storage_write" };
    choose(cleaned);
    changePlayback(cleaned, { ...playbackFor(cleaned), source: "saved" });
    setAIImport(null);
    setNotice(AI_SAVED_NOTICE);
    return true;
  };
  useEffect(() => {
    const result = takeConnectResult();
    if (result === "connected")
      setNotice("ProAgentStore connected. Tap Get lyrics from my agent.");
    else if (result)
      setNotice(
        result === "denied"
          ? "ProAgentStore was not connected. You can paste the song instead."
          : "Could not connect ProAgentStore. Try again, or paste the song instead.",
      );
  }, []);
  const importFile = async (file?: File) => {
    if (!file) return;
    try {
      if (file.size > 200000)
        throw new Error("Please use a file smaller than 200 KB.");
      setDraft(fromChordPro(await file.text()));
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Could not import file.");
    }
    if (input.current) input.current.value = "";
  };
  const recentlyViewed = useMemo(() => recentSongs(recent.views, songs), [recent.views, songs]);
  const tabs = [
    { id: "library", label: "My library", count: songs.length },
    {
      id: "setlist",
      label: "My setlist",
      count: songs.filter((s) => s.favorite).length,
    },
    { id: "recent", label: "Recently viewed", count: recentlyViewed.length },
    {
      id: "discover",
      label: "Discover songs",
      count: CATALOG.length,
    },
  ] as const;
  const openTab = (next: (typeof tabs)[number]["id"]) => {
    setTab(next);
    recent.leave();
    setMobileSheet(false);
  };
  const allLabels = [...new Set(songs.flatMap((s) => s.labels ?? []))].sort();
  const activeLabel = allLabels.includes(label) ? label : "all";
  const visible = (tab === "recent" ? recentlyViewed : songs).filter(
    (s) =>
      (tab !== "setlist" || s.favorite) &&
      (activeLabel === "all" || s.labels?.includes(activeLabel)),
  );
  return (
    <Shell
      app={fas}
      appName="Chordbook"
      onNavigate={navigate}
      profileHref="/settings"
      headerAppearance={false}
      headerActions={
        !onSettings && (
          <>
            <SearchBar songs={songs} choose={choose} open={openPreview} />
            {song && (
              <span className={`header-song ${mobileSheet ? "" : "list-view"}`}>
                <button
                  className="header-icon header-back"
                  aria-label="Back to songs"
                  onClick={() => {
                    go("/");
                    recent.leave();
                    setMobileSheet(false);
                    setPlaying(false);
                  }}
                >
                  <ArrowLeft size={20} />
                </button>
                <strong>{song.title}</strong>
                <span ref={setReaderSlot} className="header-slot" />
              </span>
            )}
            <span className={`header-list ${mobileSheet ? "song-view" : ""}`}>
              <button
                className="header-icon"
                aria-label="Import ChordPro or text"
                title="Import ChordPro or text"
                onClick={() => input.current?.click()}
              >
                <Upload size={19} />
              </button>
              <button
                className="header-icon"
                aria-label="Add with AI"
                title="Add with AI"
                onClick={() => openAIImport(newSong())}
              >
                <Sparkles size={19} />
              </button>
              <button
                className="header-icon primary"
                aria-label="Add song manually"
                title="Add song manually"
                onClick={() => setDraft(newSong())}
              >
                <Plus size={20} />
              </button>
            </span>
          </>
        )
      }
    >
      {onSettings && (
        <ProfilePage app={fas} signIn appName="Chordbook">
          <Suspense fallback={null}><Settings
            desktopAccessRef={setDesktopAccessSlot}
            song={saved}
            shift={saved ? playbackFor(saved).shift : 0}
            setShift={(shift) => saved && changePlayback(saved, { ...playbackFor(saved), shift })}
            update={update}
            labels={[...new Set([...GENRES, ...allLabels])].sort()}
            prefs={prefs}
            setPrefs={(next) => {
              setPrefs(next);
              setPreference("chordbook", "reader", next, validPrefs);
            }}
            back={() => navigate(`/song/${songSlug(saved)}`)}
          /></Suspense>
        </ProfilePage>
      )}
      <div
        className={`chordbook ${playing ? "is-playing" : ""}`}
        hidden={onSettings}
      >
        {notice && (
          <div className="notice" role="status">
            {notice}
            <button aria-label="Dismiss message" onClick={() => setNotice("")}>
              <X size={16} />
            </button>
          </div>
        )}
        <input
          ref={input}
          type="file"
          accept=".cho,.chordpro,.pro,.txt"
          className="visually-hidden"
          aria-label="Import ChordPro file"
          onChange={(e) => void importFile(e.target.files?.[0])}
        />
        <div className={`workspace ${mobileSheet ? "mobile-sheet" : ""}`}>
          <section className="library-pane">
            <h1 className="visually-hidden">
              {tabs.find((t) => t.id === tab)?.label}
            </h1>
            <div className="library-filters">
              <select
                aria-label="Song collection"
                value={tab}
                onChange={(e) => openTab(e.target.value as (typeof tabs)[number]["id"])}
              >
                {tabs.map(({ id, label, count }) => (
                  <option key={id} value={id}>{label} ({count})</option>
                ))}
              </select>
              {tab !== "discover" && allLabels.length > 0 && (
                <select
                  aria-label="Filter songs by label"
                  value={activeLabel}
                  onChange={(e) => setLabel(e.target.value)}
                >
                  <option value="all">All labels</option>
                  {allLabels.map((value) => <option key={value}>{value}</option>)}
                </select>
              )}
            </div>
            {tab === "discover" ? (
              <Suspense fallback={<p role="status">Loading songs…</p>}><Discover
                songs={songs}
                add={add}
                choose={choose}
                open={openPreview}
                draft={setDraft}
              /></Suspense>
            ) : (
              <>
                <div className="list-label">
                  <span>
                    {tab === "setlist"
                      ? "MY SETLIST · IN PLAY ORDER"
                      : tab === "recent" ? "RECENTLY VIEWED" : "ALL SONGS"}
                  </span>
                  <span>
                    {tab === "setlist" ? "YOUR NEXT SESSION" : tab === "recent" ? "NEWEST FIRST" : "TITLE / KEY"}
                  </span>
                </div>
                <div className="song-list">
                  {visible.map((s, i) => (
                    <div
                      key={tab === "recent" ? songSlug(s) : s.id}
                      className={`song-row ${song && (tab === "recent" ? songSlug(song) === songSlug(s) : song.id === s.id) ? "selected" : ""}`}
                    >
                      <button className="song-select" onClick={() => tab === "recent" ? openPreview(s) : choose(s)}>
                        <span className="song-info">
                          <strong>{s.title}</strong>
                          <small>{s.artist || "Your original"}</small>
                          <span className="song-detail">
                            {chordsIn(s.body).length} chords <i>·</i>{" "}
                            {KIND_LABELS[s.kind]}
                            {s.labels?.map((l) => (
                              <span key={l} className="song-label">
                                {l}
                              </span>
                            ))}
                          </span>
                        </span>
                        <span className="key-badge">{s.key}</span>
                      </button>
                      {tab === "recent" && <CollectionAction collection="library"
                        selected={Boolean(collectionMember(songs, s))} disabled={Boolean(collectionMember(songs, s))}
                        label={`${collectionMember(songs, s) ? "In My library:" : "Save to My library:"} ${s.title}`}
                        onClick={() => changeCollection(s, "library")} />}
                      <CollectionAction collection="setlist" selected={s.favorite}
                        label={`${s.favorite ? "Remove" : "Add"} ${s.title} ${s.favorite ? "from" : "to"} setlist`}
                        onClick={() => changeCollection(s, s.favorite ? "remove-setlist" : "setlist")} />
                      {tab === "setlist" && (
                        <div className="reorder">
                          <button
                            aria-label={`Move ${s.title} up`}
                            disabled={i === 0}
                            onClick={() => swap(s, visible[i - 1])}
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            aria-label={`Move ${s.title} down`}
                            disabled={i === visible.length - 1}
                            onClick={() => swap(s, visible[i + 1])}
                          >
                            <ArrowDown size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {!visible.length && (
                  <div className="empty-state">
                    <Music2 size={30} />
                    <h2>{tab === "recent" ? "Your recently viewed songs" : "Build your set"}</h2>
                    <p>{tab === "recent" ? "Open a song to find it here again." : "Use a song’s setlist icon to add it here."}</p>
                  </div>
                )}
                <button
                  className="add-song-dashed"
                  onClick={() => setDraft(newSong())}
                >
                  <Plus size={19} /> Add a song of your own
                </button>
                <div className="library-bottom">
                  <span>Something familiar?</span>
                  <button onClick={() => openTab("discover")}>
                    Explore {CATALOG.length} songs <span>↗</span>
                  </button>
                </div>
              </>
            )}
          </section>
          <div className="reader-pane">
            {song ? (
              <Suspense fallback={<p role="status">Loading song…</p>}><Reader
                memory={readerMemory.current}
                key={song.id}
                song={song}
                bodySource={preview ? "catalog" : "saved"}
                collectionActions={<SongCollections
                  inLibrary={Boolean(membership)}
                  inSetlist={Boolean(membership?.favorite)}
                  save={() => changeCollection(song, "library")}
                  setlist={() => changeCollection(song, membership?.favorite ? "remove-setlist" : "setlist")}
                />}
                beatChart={beatLesson(song, songSlug(song)) ?? legacyStarterChart(song, songSlug(song))}
                restore={song.id === "amazing-grace" && (song.body !== AMAZING_GRACE_BODY || song.key !== "G") ? () => {
                  const corrected = correctedAmazingGrace(song);
                  if (preview) setPreview(corrected);
                  else if (!update(corrected)) return;
                  setPlaying(false);
                } : undefined}
                playback={playbackFor(song)}
                setPlayback={(value) => changePlayback(song, value)}
                prefs={prefs}
                active={!onSettings && !draft && !aiImport}
                playing={playing}
                setPlaying={setPlaying}
                edit={(paste, chart) => {
                  if (paste) openAIImport(song, chart);
                  else setDraft({ ...song });
                }}
                lookedUp={lookedUp}
                onLookupActivity={lookupActivity}
                actionsSlot={readerSlot}
                notify={setNotice}
                next={() => {
                  if (tab === "recent") {
                    const next = recent.next(song, songs);
                    if (next) openPreview(next, true);
                    return;
                  }
                  const pool = tab === "setlist" ? songs.filter((s) => s.favorite) : songs;
                  const n =
                    pool[
                      (pool.findIndex((s) => s.id === song.id) + 1) %
                        pool.length
                    ];
                  if (n) choose(n);
                }}
              /></Suspense>
            ) : (
              <div className="empty-state">
                <Guitar size={40} />
                <h2>Your next song starts here.</h2>
                <p>Add lyrics and a few chords to get playing.</p>
                <button className="primary" onClick={() => setDraft(newSong())}>
                  Create a song
                </button>
              </div>
            )}
          </div>
        </div>
        {draft && (
          <Suspense fallback={null}>
          <Editor
            song={draft}
            onChange={setDraft}
            onSave={save}
            onClose={() => {
              if (
                JSON.stringify(draft) !==
                  JSON.stringify(songs.find((s) => s.id === draft.id)) &&
                !window.confirm("Discard this unsaved draft?")
              )
                return;
              setDraft(null);
            }}
            onDelete={() => {
              if (
                window.confirm(`Delete “${draft.title}” from this device?`) &&
                persist(songs.filter((s) => s.id !== draft.id))
              ) {
                setDraft(null);
                recent.leave();
                go("/");
                setMobileSheet(false);
              }
            }}
            existing={songs.some((s) => s.id === draft.id)}
          />
          </Suspense>
        )}
        {aiImport && <Suspense fallback={null}><AIPasteDialog song={aiImport.song} chart={aiImport.chart} initialOwner={aiImport.owner} initialText={aiImport.initialText} note={aiImport.note} diagnostics={aiImport.diagnostics}
          onOwner={owner => setAIImport(current => current ? { ...current, owner } : null)} onSave={saveAIImport} onClose={() => setAIImport(null)} /></Suspense>}
      </div>
      <Suspense fallback={null}><DesktopSongBridge snapshot={{ songs, selected: song, playback }} settingsSlot={desktopAccessSlot} /></Suspense>
    </Shell>
  );
}
