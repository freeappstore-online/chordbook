import { useEffect, useRef, useState } from "react";
import { getPreference, preferenceKey, setPreference, watchPreference } from "@freeappstore/sdk/persist";
import { withDefaultLabels } from "./catalog";
import { collectionChange, type CollectionChange } from "./collections";
import { LIBRARY } from "./library";
import { validSongs, type Song } from "./song";

const INITIAL = getPreference("chordbook", "songs", validSongs);
export const LIBRARY_UNREADABLE = !INITIAL.ok;
// An unreadable library is replaced by the next save: keep a copy of it first.
if (LIBRARY_UNREADABLE) {
  try {
    const key = preferenceKey("chordbook", "songs");
    const raw = key.ok ? localStorage.getItem(key.value) : null;
    if (key.ok && raw)
      localStorage.setItem(`${key.value}.unreadable-${Date.now()}`, raw);
  } catch {
    // Storage is unavailable: there is nothing to keep.
  }
}

// The songs saved on this device. Every change is stored before it is shown.
export function useLibrary(notify: (message: string) => void) {
  const [songs, setSongs] = useState<Song[]>(() =>
    (INITIAL.ok && INITIAL.value ? INITIAL.value : LIBRARY).map(withDefaultLabels));
  const songsRef = useRef(songs);
  songsRef.current = songs;
  const show = (next: Song[]) => {
    songsRef.current = next;
    setSongs(next);
  };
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
  // The library as last stored, also by another tab; undefined if unreadable.
  const stored = (): Song[] | undefined => {
    const latest = getPreference("chordbook", "songs", validSongs);
    return latest.ok ? (latest.value ?? songsRef.current).map(withDefaultLabels) : undefined;
  };
  const persist = (next: Song[]) => {
    const result = setPreference("chordbook", "songs", next, validSongs);
    if (!result.ok) {
      notify(`Could not save (${result.reason}). Please export your song and try again.`);
      return false;
    }
    show(next);
    return true;
  };
  return {
    songs,
    songsRef,
    stored,
    persist,
    update: (next: Song) => persist(songs.map((s) => (s.id === next.id ? next : s))),
    // Swap two songs' places in the library (setlist reordering).
    swap: (a: Song, b: Song) => {
      const next = [...songs];
      const i = next.indexOf(a),
        j = next.indexOf(b);
      [next[i], next[j]] = [next[j], next[i]];
      persist(next);
    },
    // Undefined when the change could not be stored.
    changeCollection: (target: Song, action: CollectionChange) => {
      const result = collectionChange(stored() ?? songsRef.current, target, action);
      if (!result.changed) show(result.songs);
      else if (!persist(result.songs)) return;
      return result;
    },
  };
}
