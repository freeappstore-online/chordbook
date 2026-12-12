import { useEffect, useRef } from "react";
import { Minus, Plus, X } from "lucide-react";
import { bassPitch, chordSymbol, transpose } from "./chords";
import { chordTimeline, countingPulse, countUnit, safePulseGroups } from "./timeline";
import type { Song } from "./song";
import { playbackDefaults, shownBpm, stepTempo, type PlaybackPrefs } from "./playback";
import { ChordDiagram } from "./Sheet";

// Native modal provides focus trapping, Escape and focus return to its trigger.
export default function PlaybackControls({ song, playback, meter, restore, retime, flats, change, close }: {
  song: Song;
  playback: PlaybackPrefs;
  meter: string;
  restore?: () => void;
  retime?: () => void;
  flats: boolean;
  change: (value: PlaybackPrefs) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, []);
  const { shift, rate } = playback;
  const pulse = countingPulse(song.body, playback.pulse);
  const slower = stepTempo(song, rate, pulse, -1), faster = stepTempo(song, rate, pulse, 1);
  const groups = safePulseGroups(song.body);
  const groupIndex = groups.indexOf(pulse);
  const unit = countUnit(song.body, pulse);
  const originalUnit = countUnit(song.body, 1).replace(/-/g, " ");
  // Keep first-occurrence spelling while merging repeated/enharmonic shapes.
  // Use the displayed body, including custom chord names the importer accepts.
  const seen = new Set<string>();
  const chords = chordTimeline(song.body).map(({ chord }) => chordSymbol(transpose(chord, shift, flats)).name).filter((chord) => {
    const identity = chord.replace(/(^|\/)([A-G][#b]?)/g, (_, prefix: string, root: string) => `${prefix}${bassPitch(root) ?? root}`);
    if (seen.has(identity)) return false;
    seen.add(identity);
    return true;
  });
  const dismiss = () => {
    dialog.current?.close();
    close();
  };
  return (
    <dialog
      ref={dialog}
      className="chord-shapes playback-controls"
      aria-label="Transpose and tempo"
      onCancel={(e) => { e.preventDefault(); dismiss(); }}
      onClick={(e) => e.target === e.currentTarget && dismiss()}
    >
      <header>
        <strong>Transpose and tempo</strong>
        <button type="button" aria-label="Close transpose and tempo" onClick={dismiss}>
          <X size={20} />
        </button>
      </header>
      <div className="playback-options">
        <p className="playback-meter">Time signature <strong>{meter}</strong></p>
        <div className="playback-option" role="group" aria-label="Transpose">
          <span>Transpose</span>
          <button type="button" aria-label="Transpose down" onClick={() => change({ ...playback, shift: (shift - 1) % 12 })}>
            <Minus size={18} />
          </button>
          <output aria-live="polite">
            <strong>{transpose(song.key, shift, flats)}</strong>
            <small>{shift > 0 ? "+" : ""}{shift} semitones</small>
          </output>
          <button type="button" aria-label="Transpose up" onClick={() => change({ ...playback, shift: (shift + 1) % 12 })}>
            <Plus size={18} />
          </button>
        </div>
        <div className="playback-option" role="group" aria-label="Tempo">
          <span>Tempo</span>
          <button type="button" aria-label="Slower tempo" disabled={slower === null} onClick={() => change({ ...playback, rate: slower! })}>
            <Minus size={18} />
          </button>
          <output aria-live="polite">
            <strong>{shownBpm(song, rate, pulse)} BPM</strong>
            <small>Original {shownBpm(song, 100, pulse)} BPM{pulse > 1 ? ` · ${unit} beats` : ""}</small>
          </output>
          <button type="button" aria-label="Faster tempo" disabled={faster === null} onClick={() => change({ ...playback, rate: faster! })}>
            <Plus size={18} />
          </button>
        </div>
        <div className="playback-option" role="group" aria-label="Count grouping">
          <span>Count by</span>
          <button type="button" aria-label="More count dots" disabled={groupIndex <= 0}
            onClick={() => change({ ...playback, pulse: groups[groupIndex - 1] })}>
            <Minus size={18} />
          </button>
          <output aria-live="polite">
            <strong>{unit.replace(/-/g, " ")}</strong>
            <small>{pulse} {originalUnit}{pulse === 1 ? "" : "s"} per dot</small>
          </output>
          <button type="button" aria-label="Fewer count dots" disabled={groupIndex >= groups.length - 1}
            title={groupIndex >= groups.length - 1 ? "A larger group would split a chord or pickup." : undefined}
            onClick={() => change({ ...playback, pulse: groups[groupIndex + 1] })}>
            <Plus size={18} />
          </button>
        </div>
        <button type="button" className="playback-reset" onClick={() => {
          const { pulse: _pulse, ...rest } = playback;
          change({ ...rest, ...playbackDefaults(song) });
        }}>
          Reset to song defaults
        </button>
        {restore && <>
          <p>Replace this song’s lyrics and chords with the corrected standard arrangement in G.</p>
          <button type="button" className="playback-reset" onClick={() => { dismiss(); restore(); }}>
            Use corrected standard arrangement in G
          </button>
        </>}
        {retime && <>
          <p>Some chords in this saved copy last longer or shorter than in the checked chart. Fix the timing and return to the original tempo; your words and chords stay the same.</p>
          <button type="button" className="playback-reset" onClick={() => { dismiss(); retime(); }}>
            Use checked timing
          </button>
        </>}
        <section className="playback-chord-section" aria-labelledby="playback-chords-title">
          <h3 id="playback-chords-title">Chord shapes</h3>
          <p>Fingerings for the chords currently shown in this song.</p>
          {chords.length ? <ul className="playback-chords" aria-label="Song chord shapes">
            {chords.map((chord) => <li key={chord}><ChordDiagram chord={chord} /></li>)}
          </ul> : <p>No chords in this song yet.</p>}
        </section>
      </div>
    </dialog>
  );
}
