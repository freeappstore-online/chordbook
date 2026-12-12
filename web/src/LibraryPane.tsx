import { lazy, Suspense, useState } from "react";
import { ArrowDown, ArrowUp, Music2, Plus } from "lucide-react";
import { CATALOG, songSlug } from "./catalog";
import { chordsIn } from "./chords";
import { collectionMember, type CollectionChange } from "./collections";
import { newSong, type Song } from "./song";
import { CollectionAction } from "./SongCollections";
// Opened on demand: keeps the first load small.
const Discover = lazy(() => import("./Discover"));

export type LibraryTab = "library" | "discover" | "setlist" | "recent";
const KIND_LABELS: Record<Song["kind"], string> = {
  chart: "Chord chart",
  starter: "Chord starter",
  traditional: "Traditional",
  original: "Your song",
};
const TABS = {
  library: { label: "My library", heading: "ALL SONGS", hint: "TITLE / KEY" },
  setlist: { label: "My setlist", heading: "MY SETLIST · IN PLAY ORDER", hint: "YOUR NEXT SESSION" },
  recent: { label: "Recently viewed", heading: "RECENTLY VIEWED", hint: "NEWEST FIRST" },
  discover: { label: "Discover songs", heading: "", hint: "" },
};

// The song lists: library, setlist, recently viewed and the catalog.
export default function LibraryPane({ tab, openTab, songs, recentlyViewed, labels, current, choose, openPreview, changeCollection, swap, edit }: {
  tab: LibraryTab;
  openTab: (tab: LibraryTab) => void;
  songs: Song[];
  recentlyViewed: Song[];
  // Every label used in the library.
  labels: string[];
  // The song open in the reader.
  current?: Song;
  // Open a library song.
  choose: (s: Song) => void;
  // Open a song that may not be in the library.
  openPreview: (s: Song) => void;
  changeCollection: (s: Song, action: CollectionChange, open?: boolean) => void;
  swap: (a: Song, b: Song) => void;
  // Open a new song in the editor.
  edit: (s: Song) => void;
}) {
  const [label, setLabel] = useState("all");
  const activeLabel = labels.includes(label) ? label : "all";
  const recent = tab === "recent";
  const counts = {
    library: songs.length,
    setlist: songs.filter((s) => s.favorite).length,
    recent: recentlyViewed.length,
    discover: CATALOG.length,
  };
  const visible = (recent ? recentlyViewed : songs).filter(
    (s) =>
      (tab !== "setlist" || s.favorite) &&
      (activeLabel === "all" || s.labels?.includes(activeLabel)),
  );
  const isCurrent = (s: Song) =>
    current && (recent ? songSlug(current) === songSlug(s) : current.id === s.id);
  return (
    <section className="library-pane">
      <h1 className="visually-hidden">{TABS[tab].label}</h1>
      <div className="library-filters">
        <select
          aria-label="Song collection"
          value={tab}
          onChange={(e) => openTab(e.target.value as LibraryTab)}
        >
          {(Object.keys(TABS) as LibraryTab[]).map((id) => (
            <option key={id} value={id}>{TABS[id].label} ({counts[id]})</option>
          ))}
        </select>
        {tab !== "discover" && labels.length > 0 && (
          <select
            aria-label="Filter songs by label"
            value={activeLabel}
            onChange={(e) => setLabel(e.target.value)}
          >
            <option value="all">All labels</option>
            {labels.map((value) => <option key={value}>{value}</option>)}
          </select>
        )}
      </div>
      {tab === "discover" ? (
        <Suspense fallback={<p role="status">Loading songs…</p>}><Discover
          songs={songs}
          add={(s) => changeCollection(s, "library", true)}
          choose={choose}
          open={openPreview}
          draft={edit}
        /></Suspense>
      ) : (
        <>
          <div className="list-label">
            <span>{TABS[tab].heading}</span>
            <span>{TABS[tab].hint}</span>
          </div>
          <div className="song-list">
            {visible.map((s, i) => {
              const saved = !recent || Boolean(collectionMember(songs, s));
              return (
                <div
                  key={recent ? songSlug(s) : s.id}
                  className={`song-row ${isCurrent(s) ? "selected" : ""}`}
                >
                  <button className="song-select" onClick={() => recent ? openPreview(s) : choose(s)}>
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
                  {recent && <CollectionAction collection="library" selected={saved} disabled={saved}
                    label={`${saved ? "In My library:" : "Save to My library:"} ${s.title}`}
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
              );
            })}
          </div>
          {!visible.length && (
            <div className="empty-state">
              <Music2 size={30} />
              <h2>{recent ? "Your recently viewed songs" : "Build your set"}</h2>
              <p>{recent ? "Open a song to find it here again." : "Use a song’s setlist icon to add it here."}</p>
            </div>
          )}
          <button className="add-song-dashed" onClick={() => edit(newSong())}>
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
  );
}
