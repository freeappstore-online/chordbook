import { Minus, Pause, Play, Plus, SkipForward } from "lucide-react";
import { transpose } from "./chords";
import { shownBpm, stepTempo, type PlaybackPrefs } from "./playback";
import type { Song } from "./song";
import { countUnit } from "./timeline";

// The bar under the sheet: play, key and meter, tempo, next song.
export default function Transport({ song, playback, setPlayback, flats, meter, pulse, playable, playing, togglePlaying, controlsOpen, openControls, next }: {
  song: Song;
  playback: PlaybackPrefs;
  setPlayback: (value: PlaybackPrefs) => void;
  flats: boolean;
  meter: string;
  // Beats per count; the shown tempo counts these.
  pulse: number;
  playable: boolean;
  playing: boolean;
  togglePlaying: () => void;
  controlsOpen: boolean;
  openControls: (trigger: HTMLButtonElement) => void;
  next: () => void;
}) {
  const { shift, rate } = playback;
  const slower = stepTempo(song, rate, pulse, -1), faster = stepTempo(song, rate, pulse, 1);
  const unit = countUnit(song.body, pulse);
  const displayBpm = shownBpm(song, rate, pulse);
  const defaultBpm = shownBpm(song, 100, pulse);
  const change = displayBpm - defaultBpm;
  return (
    <div className="transport">
      <button
        className={`play-button ${playing ? "running" : ""}`}
        disabled={!playable}
        onClick={togglePlaying}
        aria-label={playing ? "Pause playback" : "Play along"}
      >
        {playing ? (
          <Pause size={19} fill="currentColor" />
        ) : (
          <Play size={19} fill="currentColor" />
        )}
      </button>
      <button
        className="playback-summary"
        title="Transpose and tempo"
        aria-label={`Transpose and tempo: key ${transpose(song.key, shift, flats)}, ${shift > 0 ? "+" : ""}${shift} semitones, ${displayBpm} BPM${pulse > 1 ? ` in ${unit} beats` : ""}, ${meter} time signature`}
        aria-haspopup="dialog"
        aria-expanded={controlsOpen}
        onClick={(e) => openControls(e.currentTarget)}
      >
        <span className="playback-key">
          <strong>{transpose(song.key, shift, flats)}</strong>
          <small>{shift > 0 ? "+" : ""}{shift} st</small>
        </span>
        <span className="meter-readout" title="Time signature">{meter}</span>
      </button>
      <div className="tempo-rate" role="group" aria-label="Playback tempo">
        <button
          aria-label="Slower"
          disabled={slower === null}
          onClick={() => setPlayback({ ...playback, rate: slower! })}
        >
          <Minus size={16} />
        </button>
        <button
          className="tempo-readout"
          aria-label={`Transpose and tempo: ${displayBpm} BPM${pulse > 1 ? ` in ${unit} beats` : ""}, ${change === 0 ? "original tempo" : `${Math.abs(change)} BPM ${change < 0 ? "slower" : "faster"} than the original ${defaultBpm}`}`}
          aria-haspopup="dialog"
          aria-expanded={controlsOpen}
          title="Transpose, tempo and chord shapes"
          onClick={(e) => openControls(e.currentTarget)}
        >
          <strong>{displayBpm}</strong>
          <small className={change === 0 ? "" : "changed"}>
            {change === 0 ? "BPM" : `${change > 0 ? "+" : "−"}${Math.abs(change)}`}
          </small>
        </button>
        <button
          aria-label="Faster"
          disabled={faster === null}
          onClick={() => setPlayback({ ...playback, rate: faster! })}
        >
          <Plus size={16} />
        </button>
      </div>
      <button
        className="next-song"
        onClick={next}
        aria-label="Next song"
      >
        <SkipForward size={19} aria-hidden="true" />
      </button>
    </div>
  );
}
