import { useEffect, useRef, useState, type CSSProperties } from "react";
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
} from "lucide-react";
import {
  beatsPerBar,
  chordTimeline,
  chordsIn,
  isEmptyBody,
  transpose,
  toChordPro,
  type Song,
} from "./music";
import { ChordDiagram, Sheet } from "./Sheet";
import type { ReaderPrefs } from "./Settings";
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
export interface ReaderMemory {
  position: number;
}
export default function Reader({
  song,
  prefs,
  memory,
  active,
  playing,
  setPlaying,
  edit,
  actionsSlot,
  notify,
  next,
}: {
  song: Song;
  prefs: ReaderPrefs;
  memory: Map<string, ReaderMemory>;
  active: boolean;
  playing: boolean;
  setPlaying: (v: boolean) => void;
  // paste: open the editor with the AI paste box open.
  edit: (paste?: boolean) => void;
  // Top-bar element that holds this song's actions.
  actionsSlot: HTMLElement | null;
  notify: (s: string) => void;
  next: () => void;
}) {
  const shift = song.shift ?? 0,
    capo = song.capo,
    { size, flats, diagrams, wake } = prefs;
  const [metro, setMetro] = useState(false),
    // Playback speed as a percentage of the song's own tempo.
    [rate, setRate] = useState(100),
    // Beats played since the start.
    [beat, setBeat] = useState(-1);
  const bpm = Math.round((song.bpm * rate) / 100);
  const timeline = chordTimeline(song.body);
  const perBar = beatsPerBar(song.body);
  const sequence = timeline.map((t) => transpose(t.chord, shift, flats));
  // The chord playing on this beat, and the beat it started on.
  let current = -1,
    start = 0;
  if (beat >= 0) {
    current = timeline.findIndex((t) => beat < (start += t.beats));
    if (current < 0) current = timeline.length;
    else start -= timeline[current].beats;
  }
  const beatRef = useRef(beat);
  beatRef.current = beat;
  const scroll = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLElement>(null);
  const snapshot = useRef<ReaderMemory>({
    position: memory.get(song.id)?.position ?? 0,
  });
  useEffect(() => {
    const el = scroll.current;
    if (el) el.scrollTop = snapshot.current.position;
    const record = () => {
      if (el) snapshot.current.position = el.scrollTop;
    };
    el?.addEventListener("scroll", record);
    return () => {
      memory.set(song.id, snapshot.current);
      el?.removeEventListener("scroll", record);
    };
  }, [memory, song.id]);
  useEffect(() => {
    if (!active) {
      setPlaying(false);
      setMetro(false);
    }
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
      if (document.hidden) {
        setPlaying(false);
        setMetro(false);
      } else void acquire();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelled = true;
      void lock?.release();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [playing, wake, active, notify, setPlaying]);
  useEffect(() => {
    if (!active || (!playing && !metro)) return;
    const audio = metro ? new AudioContext() : undefined;
    void audio?.resume().catch(() => {
      setMetro(false);
      notify("Audio could not start. Tap the metronome again.");
    });
    const click = (accent: boolean) => {
      if (!audio) return;
      const o = audio.createOscillator(),
        g = audio.createGain();
      o.frequency.value = accent ? 1300 : 900;
      g.gain.setValueAtTime(0.12, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.06);
      o.connect(g);
      g.connect(audio.destination);
      o.start();
      o.stop(audio.currentTime + 0.07);
    };
    let n = playing ? beatRef.current : -1;
    const tick = () => {
      n += 1;
      click(n % perBar === 0);
      if (playing) setBeat(n);
    };
    // A fresh start plays its first beat at once; a tempo change keeps time.
    if (!playing || n < 0) tick();
    const timer = setInterval(tick, 60000 / bpm);
    return () => {
      clearInterval(timer);
      void audio?.close();
    };
  }, [metro, playing, bpm, perBar, active, notify]);
  const chordList = chordsIn(song.body).map((c) => transpose(c, shift, flats));
  const exportSong = () => {
    const transposed = {
      ...song,
      key: transpose(song.key, shift, flats),
      capo,
      body: song.body.replace(
        /\[([^\]]+)\]/g,
        (_, c: string) => `[${transpose(c, shift, flats)}]`,
      ),
    };
    download(
      toChordPro(transposed),
      `${song.title.replace(/[^a-z0-9]/gi, "-")}.cho`,
      "text/plain",
    );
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
              onClick={() => {
                setPlaying(false);
                setMetro(false);
                edit();
              }}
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
      {diagrams && chordList.length > 0 && (
        <div className="chord-diagrams" aria-label="Guitar chord shapes">
          {chordList.map((c) => (
            <ChordDiagram key={c} chord={c} active={c === sequence[current]} />
          ))}
        </div>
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
          downbeat={beat === start}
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
          className={metro ? "metronome active" : "metronome"}
          aria-label={metro ? "Mute beat click" : "Click on the beat"}
          aria-pressed={metro}
          onClick={() => setMetro((v) => !v)}
        >
          <span className="metro-dot" />♩
        </button>
        <button
          className="next-song"
          onClick={() => {
            setPlaying(false);
            setMetro(false);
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
function download(text: string, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
