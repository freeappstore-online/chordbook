import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ProfilePage, Shell } from "@freeappstore/sdk/ui";
import { getPreference, setPreference } from "@freeappstore/sdk/persist";
import { Guitar, X } from "lucide-react";
import type { ChartContext } from "./ai-chart";
import type { AIImportSaveResult } from "./ai-diagnostic-state";
import { beatLesson } from "./beat-lessons";
import { GENRES, songSlug } from "./catalog";
import { legacyStarterChart } from "./catalog-source";
import { fromChordPro } from "./chordpro";
import { collectionMember, collectionMessage, mergeImport, type CollectionChange } from "./collections";
import { fas } from "./fas";
import { PWA_ERROR } from "./fas-capabilities/pwa";
import HeaderActions from "./HeaderActions";
import { AMAZING_GRACE_BODY, correctedAmazingGrace } from "./library";
import LibraryPane, { type LibraryTab } from "./LibraryPane";
import { takeConnectResult, type LookupActivity } from "./lookup-state";
import { pwa } from "./pwa";
import { DEFAULT_PREFS, validPrefs, type ReaderPrefs } from "./reader-preferences";
import { recentSongs, useRecentlyViewed } from "./recently-viewed";
import SearchBar from "./SearchBar";
import { newSong, type Song } from "./song";
import { isSettings, resolveSong, songRoute } from "./song-routes";
import SongCollections from "./SongCollections";
import { wantedSong, type SongName } from "./find-song";
import { LIBRARY_UNREADABLE, useLibrary } from "./use-library";
import { useSongPlayback } from "./use-song-playback";
// Opened on demand: keeps the first load small.
const Settings = lazy(() => import("./Settings"));
const Editor = lazy(() => import("./Editor"));
const AIPasteDialog = lazy(() => import("./AIPasteDialog"));
const DesktopSongBridge = lazy(() => import("./DesktopSongBridge"));
const Reader = lazy(() => import("./Reader"));

const TITLE = "Chordbook — Your guitar songbook";
const AI_SAVED_NOTICE = "AI result saved to My library on this device.";
const PREFS = getPreference("chordbook", "reader", validPrefs);

export default function App() {
  const [path, setPath] = useState(location.pathname);
  const [notice, setNotice] = useState(
    LIBRARY_UNREADABLE
      ? "Saved library could not be read. A copy of it was kept on this device; the built-in songs are shown."
      : "",
  );
  const library = useLibrary(setNotice);
  const { songs, songsRef, persist, update } = library;
  const { playback, playbackFor, changePlayback } = useSongPlayback(setNotice);
  // The song the address points at when the app opens.
  const [opened] = useState(() => resolveSong(location.pathname, songs));
  const [selected, setSelected] = useState(
    opened?.saved?.id ?? "amazing-grace",
  );
  // A Discover song opened before it is added to the library.
  const [preview, setPreview] = useState<Song | null>(opened?.preview ?? null);
  const [tab, setTab] = useState<LibraryTab>("library");
  const recent = useRecentlyViewed(fas.auth);
  const recentRef = useRef(recent);
  recentRef.current = recent;
  useEffect(() => {
    const initial = opened?.saved ?? opened?.preview;
    if (initial) recentRef.current.enter(initial);
  }, [opened]);
  const [prefs, setPrefs] = useState<ReaderPrefs>(
    PREFS.ok && PREFS.value
      ? { ...DEFAULT_PREFS, ...PREFS.value }
      : DEFAULT_PREFS,
  );
  const [draft, setDraft] = useState<Song | null>(null);
  const [aiImport, setAIImport] = useState<{ song: Song; chart?: ChartContext; baseline?: Song; owner?: string | null; name?: SongName } | null>(null);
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
  const saved = songs.find((s) => s.id === selected) ?? songs[0];
  const song = preview ?? saved;
  const membership = song ? collectionMember(songs, song) : undefined;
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
  }, [songsRef]);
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
  // A contributed chart's link (#chart=…) plays it without saving it, so a
  // reviewer can try it. Only a chart that passes the checks is opened.
  useEffect(() => {
    const text = location.hash.match(/^#chart=(.+)$/)?.[1];
    if (!text) return;
    void import("./chart-check").then(({ checkChart }) => {
      const { song, errors } = checkChart(decodeURIComponent(text));
      if (errors.length) return setNotice(`This chord chart could not be opened. ${errors[0]}`);
      setPreview(song);
      setMobileSheet(true);
      setNotice("Contributed chord chart, not reviewed yet. It is not saved.");
    }).catch(() => setNotice("This chord chart link could not be opened."));
  }, []);
  useEffect(() => {
    const result = takeConnectResult();
    if (result === "connected")
      setNotice(wantedSong() ? "ProAgentStore connected. Open Add with AI to find your song." : "ProAgentStore connected. Tap Get lyrics from my agent.");
    else if (result)
      setNotice(
        result === "denied"
          ? "ProAgentStore was not connected. You can paste the song instead."
          : "Could not connect ProAgentStore. Try again, or paste the song instead.",
      );
  }, []);
  const choose = (s: Song, automatic = false) => {
    recent.enter(s, automatic);
    go(`/song/${songSlug(s)}`);
    setPreview(null);
    setSelected(s.id);
    setPlaying(false);
    setMobileSheet(true);
  };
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
  const backToList = () => {
    go("/");
    recent.leave();
    setMobileSheet(false);
  };
  const openTab = (next: LibraryTab) => {
    setTab(next);
    recent.leave();
    setMobileSheet(false);
  };
  const recentlyViewed = useMemo(() => recentSongs(recent.views, songs), [recent.views, songs]);
  const nextSong = () => {
    if (tab === "recent") {
      const next = recent.next(song, songs);
      if (next) openPreview(next, true);
      return;
    }
    const pool = tab === "setlist" ? songs.filter((s) => s.favorite) : songs;
    const next = pool[(pool.findIndex((s) => s.id === song.id) + 1) % pool.length];
    if (next) choose(next);
  };
  const saveDraft = (next: Song) => {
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
  const deleteSong = (target: Song) => {
    if (
      window.confirm(`Delete “${target.title}” from this device?`) &&
      persist(songs.filter((s) => s.id !== target.id))
    ) {
      setDraft(null);
      backToList();
    }
  };
  const changeCollection = (target: Song, action: CollectionChange, open = false) => {
    const result = library.changeCollection(target, action);
    if (!result) return;
    if (open) choose(result.song);
    else if (preview && collectionMember(result.songs, preview)) {
      setPreview(null);
      setSelected(result.song.id);
    }
    membershipNotice.current = collectionMessage(action, result);
    setNotice(membershipNotice.current);
  };
  const openAIImport = (target: Song, chart?: ChartContext, name?: SongName) => {
    setNotice("");
    setPlaying(false);
    setAIImport({ song: { ...target }, chart, name, baseline: collectionMember(songsRef.current, target) });
  };
  // replace: the user chose to save over a library copy that changed while
  // the import was open (#98).
  const saveAIImport = (next: Song, owner: string | null, replace = false, notice = AI_SAVED_NOTICE): AIImportSaveResult => {
    if (!aiImport || aiImport.owner === undefined || owner !== aiImport.owner || owner !== (fas.auth.user?.id ?? null)) {
      setNotice("Your sign-in changed. The AI result was not saved.");
      return { failed: "account_changed" };
    }
    if (!next.title.trim() || !next.body.trim()) {
      setNotice("Give the AI result a title and song text before saving. Nothing was saved.");
      return { failed: "empty_draft" };
    }
    const current = library.stored();
    if (!current) { setNotice("Your library could not be read. The AI result was not saved."); return { failed: "storage_read" }; }
    const merged = mergeImport(current, next, aiImport.baseline, replace);
    if (merged.changed) {
      // Field names only, never lyrics, so a report can be diagnosed.
      fas.log?.warn?.("chordbook.import_conflict", { fields: merged.changed });
      return { failed: "changed" };
    }
    if (!persist(merged.songs)) return { failed: "storage_write" };
    choose(merged.song);
    changePlayback(merged.song, { ...playbackFor(merged.song), source: "saved" });
    setAIImport(null);
    setNotice(notice);
    return true;
  };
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
  const allLabels = [...new Set(songs.flatMap((s) => s.labels ?? []))].sort();
  return (
    <Shell
      app={fas}
      appName="Chordbook"
      onNavigate={navigate}
      profileHref="/settings"
      headerAppearance={false}
      headerActions={
        !onSettings && <HeaderActions
          search={<SearchBar songs={songs} choose={choose} open={openPreview}
            find={(name) => openAIImport(newSong(), undefined, name)} />}
          title={song?.title}
          songOpen={mobileSheet}
          back={() => {
            backToList();
            setPlaying(false);
          }}
          songActionsRef={setReaderSlot}
          importFile={() => input.current?.click()}
          addWithAI={() => openAIImport(newSong())}
          addManually={() => setDraft(newSong())}
        />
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
            back={() => navigate(saved ? `/song/${songSlug(saved)}` : "/")}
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
          <LibraryPane
            tab={tab}
            openTab={openTab}
            songs={songs}
            recentlyViewed={recentlyViewed}
            labels={allLabels}
            current={song}
            choose={choose}
            openPreview={openPreview}
            changeCollection={changeCollection}
            swap={library.swap}
            edit={setDraft}
          />
          <div className="reader-pane">
            {song ? (
              <Suspense fallback={<p role="status">Loading song…</p>}><Reader
                memory={readerMemory.current}
                key={song.id}
                song={song}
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
                retime={(body) => {
                  if (preview) { setPreview({ ...song, body }); return true; }
                  return !!update({ ...song, body });
                }}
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
                actionsSlot={readerSlot}
                notify={setNotice}
                next={nextSong}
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
            onSave={saveDraft}
            onClose={() => setDraft(null)}
            onDelete={() => deleteSong(draft)}
            existing={songs.some((s) => s.id === draft.id)}
          />
          </Suspense>
        )}
        {aiImport && <Suspense fallback={null}><AIPasteDialog song={aiImport.song} chart={aiImport.chart} initialOwner={aiImport.owner}
          find={aiImport.song.title ? undefined : { songs, name: aiImport.name, open: known => { setAIImport(null); openPreview(known); } }}
          onOwner={owner => setAIImport(current => current ? { ...current, owner } : null)} onLookupActivity={lookupActivity} onSave={saveAIImport} onClose={() => setAIImport(null)} /></Suspense>}
      </div>
      <Suspense fallback={null}><DesktopSongBridge snapshot={{ songs, selected: song, playback }} settingsSlot={desktopAccessSlot} /></Suspense>
    </Shell>
  );
}
