import { useEffect, useId, useMemo, useState } from "react";
import { knownSong, setWantedSong, wantedSong, type SongName } from "./find-song";
import LookupPanel from "./LookupPanel";
import type { Lookup, LookupActivity } from "./lookup-state";
import { newSong, type Song } from "./song";
import { matchTitles, useTitles } from "./song-titles";

// Name a song: the user's agent finds its chords and lyrics on the web.
export default function FindSongPanel({ songs, initial, open, disabled, onFound, onActivity, onDirtyChange }: {
  songs: Song[];
  // Picked in search.
  initial?: SongName;
  // Opens a song that is already here.
  open: (song: Song) => void;
  disabled: boolean;
  onFound: (found: Lookup, name: SongName) => void;
  onActivity?: (activity: LookupActivity) => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [name, setName] = useState<SongName>(() => initial ?? wantedSong() ?? { title: "", artist: "" });
  const [busy, setBusy] = useState(false);
  const title = name.title.trim(), artist = name.artist.trim();
  const song = useMemo(() => ({ ...newSong(), title, artist }), [title, artist]);
  const complete = Boolean(title && artist);
  const known = useMemo(() => (complete ? knownSong(songs, { title, artist }) : undefined), [complete, songs, title, artist]);
  useEffect(() => { if (busy) setWantedSong({ title, artist }); }, [busy, title, artist]);
  const change = (next: SongName) => {
    setName(next);
    setWantedSong(null);
    onDirtyChange(Boolean(next.title || next.artist));
  };
  // Suggestions while the song name is typed; any other name is fine too.
  const id = useId();
  const [typing, setTyping] = useState(false);
  const [active, setActive] = useState(-1);
  const all = useTitles(true);
  const options = typing ? matchTitles(all, name.title, 6) : [];
  const pick = (option?: SongName) => {
    if (option) change({ title: option.title, artist: option.artist });
    setTyping(false);
    setActive(-1);
  };
  return (
    <div className="find-song flex flex-col gap-2 text-xs">
      <p>Type a song. Your agent finds its chords and lyrics and adds it to My library.</p>
      <div className="editor-fields">
      <div className="find-song-name">
      <label>Song name
        <input maxLength={160} value={name.title} disabled={busy || disabled} autoComplete="off"
          role="combobox" aria-autocomplete="list" aria-expanded={options.length > 0} aria-controls={`${id}-list`}
          aria-activedescendant={options[active] ? `${id}-${active}` : undefined}
          onBlur={() => pick()}
          onChange={(e) => { change({ ...name, title: e.target.value }); setTyping(true); setActive(-1); }}
          onKeyDown={(e) => {
            if (!options.length) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive((active + (e.key === "ArrowDown" ? 1 : active < 0 ? 0 : -1) + options.length) % options.length);
            } else if (e.key === "Enter" && options[active]) {
              e.preventDefault();
              pick(options[active]);
            } else if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              pick();
            }
          }} />
      </label>
      {options.length > 0 && (
        <div className="search-results" id={`${id}-list`} role="listbox" aria-label="Suggested songs">
          {options.map((option, i) => (
            <div key={`${option.title}|${option.artist}`} id={`${id}-${i}`} role="option" aria-selected={active === i}
              className={`search-result ${active === i ? "active" : ""}`}
              onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(option)} onPointerEnter={() => setActive(i)}>
              <span><strong>{option.title}</strong><small>{option.artist} · {option.year}</small></span>
            </div>
          ))}
        </div>
      )}
      </div>
      <label>Artist
        <input maxLength={160} value={name.artist} disabled={busy || disabled} autoComplete="off"
          onChange={(e) => change({ ...name, artist: e.target.value })} />
      </label>
      </div>
      {known ? (
        <p role="status">
          {known.title} by {known.artist} is already in {songs.includes(known) ? "My library" : "Discover"}.{" "}
          <button type="button" className="underline" onClick={() => { setWantedSong(null); open(known); }}>Open it</button>
        </p>
      ) : (
        <LookupPanel find song={song} active={complete && !disabled} onBusyChange={setBusy} onActivity={onActivity}
          onResult={(found) => { setWantedSong(null); onFound(found, { title, artist }); }} />
      )}
    </div>
  );
}
