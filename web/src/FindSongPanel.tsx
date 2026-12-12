import { useEffect, useMemo, useState } from "react";
import { knownSong, setWantedSong, wantedSong, type SongName } from "./find-song";
import LookupPanel from "./LookupPanel";
import type { Lookup, LookupActivity } from "./lookup-state";
import { newSong, type Song } from "./song";

// Name a song: the user's agent finds its chords and lyrics on the web.
export default function FindSongPanel({ songs, open, disabled, onFound, onActivity, onDirtyChange }: {
  songs: Song[];
  // Opens a song that is already here.
  open: (song: Song) => void;
  disabled: boolean;
  onFound: (found: Lookup, name: SongName) => void;
  onActivity?: (activity: LookupActivity) => void;
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [name, setName] = useState<SongName>(() => wantedSong() ?? { title: "", artist: "" });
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
  return (
    <div className="find-song flex flex-col gap-2 text-xs">
      <p>Type a song. Your agent finds its chords and lyrics and adds it to My library.</p>
      <div className="editor-fields">
      <label>Song name
        <input maxLength={160} value={name.title} disabled={busy || disabled} autoComplete="off"
          onChange={(e) => change({ ...name, title: e.target.value })} />
      </label>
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
