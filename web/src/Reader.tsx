import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import {
  Download,
  Edit3,
  ExternalLink,
  Maximize,
  Minus,
  Pause,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  bassPitch,
  chordTimeline,
  chordsIn,
  isEmptyBody,
  initialMeter,
  transpose,
  toChordPro,
  type Song,
} from "./music";
import { ChordDiagram, Sheet } from "./Sheet";
import type { ReaderPrefs } from "./Settings";
import { playbackDefaults, type PlaybackPrefs } from "./playback";
import type { Lookup } from "./agent";
const LookupPanel = lazy(() => import("./LookupPanel"));
// Song search on the popular chord and tab sites.
const CHORD_SITES: [string, (q: string) => string][] = [
  [
    "Ultimate Guitar",
    (q) =>
      `https://www.ultimate-guitar.com/search.php?search_type=title&value=${encodeURIComponent(q)}`,
  ],
  [
    "Songsterr",
    (q) => `https://www.songsterr.com/?pattern=${encodeURIComponent(q)}`,
  ],
  ["Chordify", (q) => `https://chordify.net/search/${encodeURIComponent(q)}`],
  [
    "E-Chords",
    (q) => `https://www.e-chords.com/search-all/${encodeURIComponent(q)}`,
  ],
  [
    "Chordie",
    (q) => `https://www.chordie.com/results.php?q=${encodeURIComponent(q)}`,
  ],
  [
    "Google",
    (q) =>
      `https://www.google.com/search?q=${encodeURIComponent(q + " chords")}`,
  ],
];
export default function Reader({
  song,
  playback,
  setPlayback,
  prefs,
  memory,
  active,
  playing,
  setPlaying,
  edit,
  lookedUp,
  restore,
  actionsSlot,
  notify,
  next,
}: {
  song: Song;
  playback: PlaybackPrefs;
  setPlayback: (value: PlaybackPrefs) => void;
  prefs: ReaderPrefs;
  // Scroll position per song id.
  memory: Map<string, number>;
  active: boolean;
  playing: boolean;
  setPlaying: (v: boolean) => void;
  // paste: open the editor with the AI paste box open.
  edit: (paste?: boolean) => void;
  // The song's agent lookup finished: save it.
  lookedUp: (song: Song, found: Lookup) => void;
  // Explicitly replace a personal Amazing Grace arrangement with the standard.
  restore?: () => void;
  // Top-bar element that holds this song's actions.
  actionsSlot: HTMLElement | null;
  notify: (s: string) => void;
  next: () => void;
}) {
  const { shift, rate } = playback,
    { size, flats, wake, bass, metronome } = prefs;
  const setRate = (rate: number) => setPlayback({ ...playback, rate: Math.max(50, Math.min(150, rate)) });
  const [controls, setControls] = useState(false);
  const controlsTrigger = useRef<HTMLButtonElement>(null);
  // The chord whose shapes pop-up is open.
  const [shape, setShape] = useState<string | null>(null);
  // Bumped by a tap on a word or bar, so playback restarts from there.
  const [seek, setSeek] = useState(0);
  // Beats played since the start.
  const [beat, setBeat] = useState(-1);
  const bpm = Math.round((song.bpm * rate) / 100);
  const timeline = chordTimeline(song.body);
  const sequence = timeline.map((t) => transpose(t.chord, shift, flats));
  // The chord playing on this beat, and the beat it started on.
  let current = -1,
    start = 0;
  if (beat >= 0) {
    current = timeline.findIndex((t) => beat < (start += t.beats));
    if (current < 0) current = timeline.length;
  }
  const meter = timeline[Math.max(current, 0)]?.meter ?? initialMeter(song.body).label;
  const beatRef = useRef(beat);
  beatRef.current = beat;
  const scroll = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLElement>(null);
  // Each song reopens where it was last scrolled to.
  useEffect(() => {
    const el = scroll.current!;
    el.scrollTop = memory.get(song.id) ?? 0;
    const record = () => memory.set(song.id, el.scrollTop);
    el.addEventListener("scroll", record);
    return () => el.removeEventListener("scroll", record);
  }, [memory, song.id]);
  useEffect(() => {
    if (!active) setPlaying(false);
  }, [active, setPlaying]);
  useEffect(() => {
    if (current >= sequence.length) {
      setPlaying(false);
      setBeat(-1);
    }
  }, [current, sequence.length, setPlaying]);
  useEffect(() => {
    if (current < 0) return;
    const box = scroll.current,
      el = box?.querySelector(".chord-name.active");
    if (!box || !el) return;
    const top =
      el.getBoundingClientRect().top -
      box.getBoundingClientRect().top +
      box.scrollTop -
      box.clientHeight / 3;
    if (Math.abs(top - box.scrollTop) > 4)
      box.scrollTo({ top, behavior: "smooth" });
  }, [current]);
  useEffect(() => {
    if (!active || (!playing && !wake)) return;
    let lock: WakeLockSentinel | undefined;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== "visible" || !("wakeLock" in navigator))
        return;
      try {
        const acquired = await navigator.wakeLock.request("screen");
        if (cancelled) void acquired.release();
        else lock = acquired;
      } catch {
        notify("Keep-awake is unavailable. Your device may still dim.");
      }
    };
    void acquire();
    const visibility = () => {
      if (document.hidden) setPlaying(false);
      else void acquire();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelled = true;
      void lock?.release();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing, wake, active, notify, setPlaying]);
  // The beat each chord starts on, for the bass note.
  const chordAt = useRef(new Map<number, { chord: string; beats: number }>());
  chordAt.current = new Map();
  // The beats a bar starts on, for the metronome's accent.
  const downbeats = useRef(new Set<number>());
  downbeats.current = new Set();
  // Beats in the whole song: the tick past the last one only ends playback.
  const total = useRef(0);
  total.current = timeline.reduce((at, t, i) => {
    chordAt.current.set(at, { chord: sequence[i], beats: t.beats });
    if (t.barBeat === undefined) {
      if (t.first) downbeats.current.add(at);
    } else {
      const bar = Number(t.meter.split("/")[0]);
      for (let b = (bar - t.barBeat) % bar; b < t.beats; b += bar)
        downbeats.current.add(at + b);
    }
    return at + t.beats;
  }, 0);
  const lastSeek = useRef(seek);
  useEffect(() => {
    if (!active || !playing) return;
    const audio = bass || metronome ? new AudioContext() : undefined;
    void audio?.resume().catch(() => notify("Audio could not start."));
    const sound = (
      frequency: number,
      type: OscillatorType,
      volume: number,
      seconds: number,
    ) => {
      if (!audio) return;
      const o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime;
      o.type = type;
      o.frequency.value = frequency;
      g.gain.setValueAtTime(volume, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + seconds);
      o.connect(g);
      g.connect(audio.destination);
      o.start();
      o.stop(t + seconds + 0.01);
    };
    let n = beatRef.current;
    const tick = () => {
      n += 1;
      if (n >= total.current) return setBeat(n);
      if (metronome)
        sound(downbeats.current.has(n) ? 1300 : 900, "sine", 0.12, 0.06);
      const next = bass ? chordAt.current.get(n) : undefined;
      const pitch = next && bassPitch(next.chord);
      // Sounding pitch (capo raises it) between E2 and D#3.
      if (pitch !== undefined)
        sound(
          440 * 2 ** ((40 + ((pitch + song.capo + 8) % 12) - 69) / 12),
          "triangle",
          0.35,
          Math.min(2.5, (next!.beats * 60) / bpm),
        );
      setBeat(n);
    };
    // Starting, or jumping to a tapped word, plays that beat at once; a tempo
    // change keeps time.
    if (n < 0 || seek !== lastSeek.current) tick();
    lastSeek.current = seek;
    const timer = setInterval(tick, 60000 / bpm);
    return () => {
      clearInterval(timer);
      void audio?.close();
    };
  }, [playing, bpm, active, notify, bass, metronome, seek, song.capo]);
  // Play from a chord (index in sheet order): its first beat comes next.
  const playFrom = (index: number) => {
    setBeat(timeline.slice(0, index).reduce((b, t) => b + t.beats, 0) - 1);
    setSeek((s) => s + 1);
    setPlaying(true);
  };
  const chordList = chordsIn(song.body).map((c) => transpose(c, shift, flats));
  const exportSong = () => {
    const transposed = {
      ...song,
      key: transpose(song.key, shift, flats),
      body: song.body.replace(
        /\[([^\]]+)\]/g,
        (_, c: string) => `[${transpose(c, shift, flats)}]`,
      ),
    };
    const url = URL.createObjectURL(
      new Blob([toChordPro(transposed)], { type: "text/plain" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = `${song.title.replace(/[^a-z0-9]/gi, "-")}.cho`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify("ChordPro file exported with your current transpose and capo.");
  };
  return (
    <article ref={reader} className="song-reader">
      {actionsSlot &&
        createPortal(
          <>
            <button
              className="header-icon"
              aria-label="Edit song"
              title="Edit song"
              onClick={() => edit()}
            >
              <Edit3 size={19} />
            </button>
            <button
              className="header-icon"
              aria-label="Export song"
              title="Export ChordPro"
              onClick={exportSong}
            >
              <Download size={19} />
            </button>
            <button
              className="header-icon header-fullscreen"
              aria-label="Fullscreen song"
              title="Fullscreen"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else if (reader.current?.requestFullscreen)
                  void reader.current
                    .requestFullscreen()
                    .catch(() =>
                      notify("Fullscreen is unavailable in this browser."),
                    );
                else
                  notify(
                    "Fullscreen is unavailable. Use the play view as your music stand.",
                  );
              }}
            >
              <Maximize size={19} />
            </button>
          </>,
          actionsSlot,
        )}
      <h2 className="visually-hidden">{song.title}</h2>
      {controls && (
        <PlaybackControls
          song={song}
          playback={playback}
          meter={meter}
          restore={restore && (() => { restore(); setBeat(-1); })}
          flats={flats}
          change={setPlayback}
          close={() => {
            setControls(false);
            controlsTrigger.current?.focus();
          }}
        />
      )}
      {shape && (
        <ChordShapes
          // A tapped chord without a known name (Dm7b5) still gets a slot.
          chords={chordList.includes(shape) ? chordList : [...chordList, shape]}
          selected={shape}
          select={setShape}
          close={() => setShape(null)}
        />
      )}
      <div
        ref={scroll}
        className="sheet-scroll"
        style={{ "--sheet-size": `${size / 16}rem` } as CSSProperties}
        tabIndex={0}
        aria-label="Scrollable chord sheet"
      >
        <Sheet
          body={song.body}
          shift={shift}
          flats={flats}
          active={current}
          beat={beat}
          downbeat={downbeats.current.has(beat)}
          onChord={setShape}
          onSeek={playFrom}
        />
        {song.kind === "chart" && (
          <div className="starter-note">
            <Edit3 size={20} />
            <strong>Know the words?</strong>
            <p>
              Paste the lyrics and AI places this chart's chords on them. The
              lyrics stay on your device.
            </p>
            <button onClick={() => edit()}>
              Add lyrics <Plus size={15} />
            </button>
            <Suspense fallback={<p role="status">Loading song tools…</p>}><LookupPanel
              song={song}
              onResult={(found) => lookedUp(song, found)}
              onPaste={() => edit(true)}
            /></Suspense>
          </div>
        )}
        {(song.kind === "starter" || isEmptyBody(song.body)) && (
          <section className="find-chords" aria-labelledby="find-chords">
            <h3 id="find-chords">Find the chords</h3>
            <p>
              {song.kind === "starter"
                ? "This song only has a chord palette so far."
                : "This song has no chords yet."}{" "}
              Look it up on a chord site, then bring it into Chordbook.
            </p>
            <ul className="chord-sites">
              {CHORD_SITES.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url(`${song.title} ${song.artist}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {name} <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
            <ol className="import-ways">
              <li>
                <strong>Ask your agent, one tap.</strong>
                <Suspense fallback={<p role="status">Loading song tools…</p>}><LookupPanel
                  song={song}
                  onResult={(found) => lookedUp(song, found)}
                  onPaste={() => edit(true)}
                /></Suspense>
              </li>
              <li>
                <strong>Paste the whole page, AI imports it.</strong>
                <p>
                  On the chord page, select everything (Ctrl+A or ⌘A) and copy
                  it. Paste it here and AI removes the ads and menus and brings
                  in the lyrics, chords and sections. Needs your own Anthropic
                  API key.
                </p>
                <button onClick={() => edit(true)}>
                  <Sparkles size={15} /> Paste with AI
                </button>
              </li>
              <li>
                <strong>Copy it in yourself.</strong>
                <p>
                  Copy just the song and paste it: chords written above the
                  lyrics are converted for you. Or type it line by line, placing
                  the cursor and tapping a chord, as{" "}
                  <code>[G]Amazing [C]grace</code>.
                </p>
                <button onClick={() => edit()}>
                  <Edit3 size={15} /> Write it yourself
                </button>
              </li>
            </ol>
          </section>
        )}
        <div className="end-mark">◇</div>
        {song.id === "amazing-grace" && song.body.includes("]—") &&
          <p className="arrangement-note">— Hold the previous word while counting the beats.</p>}
        {song.note && <p className="arrangement-note">{song.note}</p>}
      </div>
      <div className="transport">
        <button
          className={`play-button ${playing ? "running" : ""}`}
          disabled={!sequence.length}
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause playback" : "Play along"}
        >
          {playing ? (
            <Pause size={19} fill="currentColor" />
          ) : (
            <Play size={19} fill="currentColor" />
          )}
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
        <button
          ref={controlsTrigger}
          className="playback-summary"
          title="Transpose and tempo"
          aria-label={`Transpose and tempo: key ${transpose(song.key, shift, flats)}, ${shift > 0 ? "+" : ""}${shift} semitones, ${bpm} BPM, ${meter} time signature`}
          aria-haspopup="dialog"
          aria-expanded={controls}
          onClick={() => setControls(true)}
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
            disabled={rate <= 50}
            onClick={() => setRate(rate - 5)}
          >
            <Minus size={16} />
          </button>
          <button
            className="tempo-readout"
            aria-label={`${bpm} BPM, ${rate === 100 ? "original tempo" : `${Math.abs(rate - 100)}% ${rate < 100 ? "slower" : "faster"} than the original ${song.bpm}`}. Reset to original`}
            onClick={() => setRate(100)}
          >
            <strong>{bpm}</strong>
            <small className={rate === 100 ? "" : "changed"}>
              {rate === 100
                ? "BPM"
                : `${rate > 100 ? "+" : "−"}${Math.abs(rate - 100)}%`}
            </small>
          </button>
          <button
            aria-label="Faster"
            disabled={rate >= 150}
            onClick={() => setRate(rate + 5)}
          >
            <Plus size={16} />
          </button>
        </div>
        <button
          className="next-song"
          onClick={() => {
            setPlaying(false);
            setBeat(-1);
            next();
          }}
          aria-label="Next song"
        >
          Next →
        </button>
      </div>
    </article>
  );
}
// Native modal provides focus trapping, Escape and focus return to its trigger.
function PlaybackControls({ song, playback, meter, restore, flats, change, close }: {
  song: Song;
  playback: PlaybackPrefs;
  meter: string;
  restore?: () => void;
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
          <button type="button" aria-label="Slower tempo" disabled={rate <= 50} onClick={() => change({ ...playback, rate: Math.max(50, rate - 5) })}>
            <Minus size={18} />
          </button>
          <output aria-live="polite">
            <strong>{Math.round(song.bpm * rate / 100)} BPM</strong>
            <small>{rate}% of {song.bpm} BPM</small>
          </output>
          <button type="button" aria-label="Faster tempo" disabled={rate >= 150} onClick={() => change({ ...playback, rate: Math.min(150, rate + 5) })}>
            <Plus size={18} />
          </button>
        </div>
        <button type="button" className="playback-reset" onClick={() => change(playbackDefaults(song))}>
          Reset to song defaults
        </button>
        {restore && <>
          <p>Replace this song’s lyrics and chords with the corrected standard arrangement in G.</p>
          <button type="button" className="playback-reset" onClick={() => { dismiss(); restore(); }}>
            Use corrected standard arrangement in G
          </button>
        </>}
      </div>
    </dialog>
  );
}
// The song's chord shapes, the tapped one selected. A native modal <dialog>
// traps focus and closes on Escape.
function ChordShapes({
  chords,
  selected,
  select,
  close,
}: {
  chords: string[];
  selected: string;
  select: (chord: string) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    d.querySelector(".diagram-choice.active")?.scrollIntoView({
      block: "nearest",
      inline: "center",
    });
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="chord-shapes"
      aria-label="Chord shapes"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // A click on the backdrop lands on the dialog itself.
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <header>
        <strong>Chord shapes</strong>
        <button type="button" aria-label="Close chord shapes" onClick={close}>
          <X size={20} />
        </button>
      </header>
      <div className="chord-shapes-list">
        {chords.map((c) => (
          <button
            type="button"
            key={c}
            className={`diagram-choice ${c === selected ? "active" : ""}`}
            aria-pressed={c === selected}
            onClick={() => select(c)}
          >
            <ChordDiagram chord={c} active={c === selected} />
          </button>
        ))}
      </div>
    </dialog>
  );
}
