import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  ExternalLink,
  Minus,
  Pause,
  Play,
  Plus,
  Sparkles,
  SkipForward,
  Maximize,
  X,
} from "lucide-react";
import {
  bassPitch,
  chordTimeline,
  initialMeter,
  transpose,
  toChordPro,
  countingPulse,
  countUnit,
  type Song,
} from "./music";
import { Sheet } from "./Sheet";
import type { ReaderPrefs } from "./Settings";
import type { PlaybackPrefs } from "./playback";
import type { Lookup } from "./agent";
import type { BeatLesson } from "./beat-lessons";
import { copyText, displayedSong, songCopyText } from "./song-copy";
import SongInfo from "./SongInfo";
import SongMenu from "./SongMenu";
import type { LookupApplyResult, LookupActivity } from "./lookup-state";
import { chartContext, type ChartContext } from "./chart-context";
const LookupPanel = lazy(() => import("./LookupPanel"));
const PlaybackControls = lazy(() => import("./PlaybackControls"));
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
  song: savedSong,
  bodySource = "unknown",
  beatChart,
  playback,
  setPlayback,
  prefs,
  memory,
  active,
  playing,
  setPlaying,
  edit,
  lookedUp,
  onLookupActivity,
  restore,
  actionsSlot,
  collectionActions,
  notify,
  next,
}: {
  song: Song;
  // The body App actually passed, independent of library membership or chords.
  bodySource?: "catalog" | "saved" | "unknown";
  beatChart?: BeatLesson;
  playback: PlaybackPrefs;
  setPlayback: (value: PlaybackPrefs) => void;
  prefs: ReaderPrefs;
  // Scroll position per song id.
  memory: Map<string, number>;
  active: boolean;
  playing: boolean;
  setPlaying: (v: boolean) => void;
  // Paste opens the separate AI import workspace; manual edit opens Editor.
  edit: (paste?: boolean, chart?: ChartContext) => void;
  // The agent lookup finished: open the unsaved result for review.
  lookedUp: (song: Song, found: Lookup) => LookupApplyResult;
  onLookupActivity?: (activity: LookupActivity) => void;
  // Explicitly replace a personal Amazing Grace arrangement with the standard.
  restore?: () => void;
  // Top-bar element that holds this song's actions.
  actionsSlot: HTMLElement | null;
  collectionActions?: ReactNode;
  notify: (s: string) => void;
  next: () => void;
}) {
  const savedView = playback.source === "saved";
  const standardView = !!beatChart && !savedView;
  const song = standardView ? beatChart!.song : savedSong;
  const selectedChart = chartContext(song, standardView, standardView && beatChart?.wordCues,
    standardView ? beatChart?.cueOnly : song.kind === "chart", standardView ? beatChart?.onsetAnchors : undefined);
  const readingId = beatChart ? `${song.id}:${standardView ? "beats" : "saved"}` : song.id;
  const { shift, rate } = playback,
    { size, flats, wake, bass, metronome } = prefs;
  const setRate = (rate: number) => setPlayback({ ...playback, rate: Math.max(50, Math.min(150, rate)) });
  const [controls, setControls] = useState(false);
  const [information, setInformation] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsDialog = useRef<HTMLDialogElement>(null);
  const toolsTrigger = useRef<HTMLButtonElement>(null);
  const closeTools = () => {
    const wasOpen = toolsDialog.current?.open;
    toolsDialog.current?.close(); setToolsOpen(false);
    if (wasOpen) toolsTrigger.current?.focus();
  };
  const pasteWithAI = () => {
    const selected = selectedChart;
    closeTools(); edit(true, selected);
  };
  const controlsTrigger = useRef<HTMLButtonElement>(null);
  const openControls = (trigger: HTMLButtonElement) => {
    controlsTrigger.current = trigger;
    setControls(true);
  };
  // Bumped by a tap on a word or bar, so playback restarts from there.
  const [seek, setSeek] = useState(0);
  // Beats played since the start.
  const [beat, setBeat] = useState(-1);
  const chooseSource = (saved: boolean) => {
    if (saved === savedView) return;
    setPlayback({ ...playback, source: saved ? "saved" : "beats" });
    setPlaying(false);
    setBeat(-1);
  };
  const bpm = Math.round((song.bpm * rate) / 100);
  const timeline = chordTimeline(song.body);
  const pulse = countingPulse(song.body, playback.pulse, timeline);
  const pulseRef = useRef(pulse);
  pulseRef.current = pulse;
  const unit = countUnit(song.body, pulse);
  const displayBpm = Math.round(bpm / pulse);
  const defaultBpm = Math.round(song.bpm / pulse);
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
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenSlot, setFullscreenSlot] = useState<HTMLDivElement | null>(null);
  const toolbarSlot = fullscreen ? fullscreenSlot : actionsSlot;
  useEffect(() => {
    const changed = () => {
      setToolsOpen(false); setInformation(false);
      setFullscreen(document.fullscreenElement === reader.current);
    };
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  const previousReading = useRef(readingId);
  useEffect(() => {
    if (previousReading.current === readingId) return;
    previousReading.current = readingId;
    setPlaying(false);
    setBeat(-1);
  }, [readingId, setPlaying]);
  // Each song reopens where it was last scrolled to.
  useEffect(() => {
    const el = scroll.current!;
    el.scrollTop = memory.get(readingId) ?? 0;
    const record = () => memory.set(readingId, el.scrollTop);
    el.addEventListener("scroll", record);
    return () => el.removeEventListener("scroll", record);
  }, [memory, readingId]);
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
  const bassCapo = useRef(song.capo);
  bassCapo.current = song.capo;
  const retuneBass = useRef<(() => void) | undefined>(undefined);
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
      return o;
    };
    let bassVoice: OscillatorNode | undefined;
    const playBass = (at: number, held = false) => {
      if (!bass || at < 0 || at >= total.current) return;
      let onset = at, next = chordAt.current.get(at);
      if (held && !next) {
        for (const [from, event] of chordAt.current) {
          if (from > at) break;
          onset = from;
          next = event;
        }
      }
      if (!next) return;
      bassVoice?.stop();
      bassVoice = undefined;
      const pitch = bassPitch(next.chord);
      // Use the same transposed chord as the sheet, then add sounding capo.
      // Replace a held voice immediately; do not wait for another chord box.
      if (pitch !== undefined)
        bassVoice = sound(
          440 * 2 ** ((40 + ((pitch + bassCapo.current + 8) % 12) - 69) / 12),
          "triangle", 0.35,
          Math.min(2.5, ((onset + next.beats - at) * 60) / bpm),
        );
    };
    retuneBass.current = () => playBass(beatRef.current, true);
    let n = beatRef.current;
    const tick = () => {
      n += 1;
      if (n >= total.current) return setBeat(n);
      if (metronome && n % pulseRef.current === 0)
        sound(downbeats.current.has(n) ? 1300 : 900, "sine", 0.12, 0.06);
      playBass(n);
      setBeat(n);
    };
    // Starting, or jumping to a tapped word, plays that beat at once; a tempo
    // change keeps time.
    if (n < 0 || seek !== lastSeek.current) tick();
    else playBass(n, true);
    lastSeek.current = seek;
    const timer = setInterval(tick, 60000 / bpm);
    return () => {
      clearInterval(timer);
      retuneBass.current = undefined;
      bassVoice?.stop();
      void audio?.close();
    };
  }, [playing, bpm, active, notify, bass, metronome, seek]);
  const previousBassSettings = useRef({ shift, capo: song.capo, body: song.body, readingId });
  useEffect(() => {
    const previous = previousBassSettings.current;
    previousBassSettings.current = { shift, capo: song.capo, body: song.body, readingId };
    // A different song/source pauses playback above. Pitch edits in the same
    // reading replace just its bass voice, preserving timer phase and dots.
    if (previous.readingId === readingId &&
      (previous.shift !== shift || previous.capo !== song.capo || previous.body !== song.body))
      retuneBass.current?.();
  }, [shift, song.capo, song.body, readingId]);
  // Play from a chord (index in sheet order): its first beat comes next.
  const playFrom = (index: number) => {
    setBeat(timeline.slice(0, index).reduce((b, t) => b + t.beats, 0) - 1);
    setSeek((s) => s + 1);
    setPlaying(true);
  };
  const copySong = async () => {
    const text = songCopyText(song, playback, flats, {
      url: location.href,
      bundle: document.head.querySelector<HTMLScriptElement>('script[type="module"][src]')?.src,
      meter,
      source: standardView ? beatChart!.source : "My saved lyrics",
      lessonVersion: standardView ? beatChart!.version : undefined,
    });
    notify(await copyText(text)
      ? "Song copied with the chords and tempo shown here. Paste it into your message."
      : "Could not copy. Try exporting the song instead.");
  };
  const exportSong = () => {
    const url = URL.createObjectURL(
      new Blob([toChordPro(displayedSong(song, playback, flats))], { type: "text/plain" }),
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
      {fullscreen && <div ref={setFullscreenSlot} className="fullscreen-toolbar" role="toolbar" aria-label="Song controls"><strong>{song.title}</strong></div>}
      {toolbarSlot &&
        createPortal(
          <>
            <button ref={toolsTrigger} type="button" className="header-icon" aria-label="AI song tools" title="AI song tools"
              aria-haspopup="dialog" aria-expanded={toolsOpen} onClick={() => { toolsDialog.current?.showModal(); setToolsOpen(true); }}>
              <Sparkles size={19} aria-hidden="true" />
            </button>
            <button type="button" className="header-icon" aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen song"} title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen();
                else if (reader.current?.requestFullscreen)
                  void reader.current.requestFullscreen().catch(() => notify("Fullscreen is unavailable in this browser."));
                else notify("Fullscreen is unavailable. Use the play view as your music stand.");
              }}><Maximize size={19} aria-hidden="true" /></button>
            <SongMenu standardView={standardView} hasChart={!!beatChart}
              chooseSource={chooseSource} information={() => setInformation(true)}
              edit={() => { if (standardView) chooseSource(true); edit(); }}
              copy={() => void copySong()} exportSong={exportSong}>{collectionActions}</SongMenu>
            <SongInfo song={song} externalOpen={information} onClose={() => setInformation(false)}
              source={beatChart ? standardView ? beatChart.source : "My saved lyrics" : undefined}
              hint={beatChart ? standardView ? beatChart.hint : "Your device’s saved arrangement. Edit changes this copy." : undefined}
              holdHint={song.id === "amazing-grace" && song.body.includes("]—")} />
            <dialog ref={toolsDialog} className="chord-shapes song-tools" aria-label="AI song tools" onClose={() => setToolsOpen(false)}
              onCancel={(e) => { e.preventDefault(); closeTools(); }} onClick={(e) => e.target === e.currentTarget && closeTools()}>
              <header><strong>AI song tools</strong><button type="button" aria-label="Close AI song tools" onClick={closeTools}><X size={20} /></button></header>
              <div className="song-tools-content">
                <Suspense fallback={<p role="status">Loading song tools…</p>}><LookupPanel song={savedSong} chart={selectedChart} active={active}
                  diagnosticView={{ source: standardView ? "standard" : bodySource, lessonVersion: standardView ? beatChart?.version : undefined, shift: playback.shift, rate: playback.rate, pulse: playback.pulse }}
                  onActivity={onLookupActivity ?? (() => notify(""))}
                  onResult={(found) => {
                    const applied = lookedUp(savedSong, found);
                    if (applied === false || applied === "changed") return applied;
                    setPlaying(false); setBeat(-1);
                    closeTools();
                    return true;
                  }} onPaste={pasteWithAI} /></Suspense>
                <button type="button" className="secondary" onClick={pasteWithAI}><Sparkles size={15} aria-hidden="true" /> Paste with AI</button>
                <ul className="chord-sites">{CHORD_SITES.map(([name, url]) => <li key={name}>
                  <a href={url(`${savedSong.title} ${savedSong.artist}`)} target="_blank" rel="noreferrer">{name} <ExternalLink size={12} /></a>
                </li>)}</ul>
              </div>
            </dialog>
          </>,
          toolbarSlot,
        )}
      <h2 className="visually-hidden">{song.title}</h2>
      {controls && (
        <Suspense fallback={<p role="status">Loading song controls…</p>}>
          <PlaybackControls
            song={song}
            playback={playback}
            meter={meter}
            restore={!standardView && restore ? (() => { restore(); setBeat(-1); }) : undefined}
            flats={flats}
            change={setPlayback}
            close={() => {
              setControls(false);
              controlsTrigger.current?.focus();
            }}
          />
        </Suspense>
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
          pulse={pulse}
          hideComments
          cueOnly={standardView ? beatChart!.cueOnly : song.kind === "chart"}
          shift={shift}
          flats={flats}
          active={current}
          beat={beat}
          downbeat={downbeats.current.has(Math.floor(beat / pulse) * pulse)}
          onSeek={playFrom}
        />
        <div className="end-mark">◇</div>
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
        </button>
        <button
          className="playback-summary"
          title="Transpose and tempo"
          aria-label={`Transpose and tempo: key ${transpose(song.key, shift, flats)}, ${shift > 0 ? "+" : ""}${shift} semitones, ${displayBpm} BPM${pulse > 1 ? ` in ${unit} beats` : ""}, ${meter} time signature`}
          aria-haspopup="dialog"
          aria-expanded={controls}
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
            disabled={rate <= 50}
            onClick={() => setRate(rate - 5)}
          >
            <Minus size={16} />
          </button>
          <button
            className="tempo-readout"
            aria-label={`Transpose and tempo: ${displayBpm} BPM${pulse > 1 ? ` in ${unit} beats` : ""}, ${rate === 100 ? "original tempo" : `${Math.abs(rate - 100)}% ${rate < 100 ? "slower" : "faster"} than the original ${defaultBpm}`}`}
            aria-haspopup="dialog"
            aria-expanded={controls}
            title="Transpose, tempo and chord shapes"
            onClick={(e) => openControls(e.currentTarget)}
          >
            <strong>{displayBpm}</strong>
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
          <SkipForward size={19} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
