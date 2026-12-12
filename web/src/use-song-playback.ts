import { useEffect, useState } from "react";
import { getPreference, setPreference, watchPreference } from "@freeappstore/sdk/persist";
import { songSlug } from "./catalog";
import { songPlayback, validPlayback, type PlaybackPrefs, type SongPlayback } from "./playback";
import type { Song } from "./song";

const INITIAL = getPreference("chordbook", "playback", validPlayback);

// Each song's transpose, tempo and source, remembered by the song's address.
export function useSongPlayback(notify: (message: string) => void) {
  const [playback, setPlayback] = useState<SongPlayback>(INITIAL.ok && INITIAL.value ? INITIAL.value : {});
  useEffect(() => watchPreference("chordbook", "playback", () => {
    const next = getPreference("chordbook", "playback", validPlayback);
    if (next.ok) setPlayback(next.value ?? {});
  }), []);
  return {
    playback,
    playbackFor: (s: Song) => songPlayback(playback, songSlug(s), s),
    changePlayback: (s: Song, value: PlaybackPrefs) => {
      const latest = getPreference("chordbook", "playback", validPlayback);
      const next = { ...(latest.ok ? latest.value : playback), [songSlug(s)]: value };
      const result = setPreference("chordbook", "playback", next, validPlayback);
      // Keep the controls useful even when this browser cannot save preferences.
      setPlayback(next);
      if (!result.ok)
        notify(`Your playback settings apply now but could not be remembered (${result.reason}).`);
    },
  };
}
