import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Maximize, Sparkles } from "lucide-react";
import { transpose } from "./chords";
import { chordTimeline, initialMeter, countingPulse } from "./timeline";
import { toChordPro } from "./chordpro";
import type { Song } from "./song";
import { Sheet } from "./Sheet";
import type { ReaderPrefs } from "./reader-preferences";
import type { PlaybackPrefs } from "./playback";
import type { BeatLesson } from "./beat-lessons";
import { copyText, displayedSong, songCopyText } from "./song-copy";
import SongInfo from "./SongInfo";
import SongMenu from "./SongMenu";
import { chartContext, type ChartContext } from "./chart-context";
import { checkedTiming } from "./ai-chart";
import Transport from "./Transport";
import { usePlaybackClock } from "./use-playback-clock";
import { useWakeLock } from "./use-wake-lock";
const PlaybackControls = lazy(() => import("./PlaybackControls"));
export default function Reader({
  song: savedSong,
  beatChart,
  playback,
  setPlayback,
  prefs,
  memory,
  active,
  playing,
  setPlaying,
  edit,
  restore,
  retime,
  actionsSlot,
  collectionActions,
  notify,
  next,
}: {
  song: Song;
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
  // Explicitly replace a personal Amazing Grace arrangement with the standard.
  restore?: () => void;
  // Save this copy with the checked timing; false when it could not be saved.
  retime?: (body: string) => boolean;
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
  const checkedBody = beatChart?.song.body;
  const retimed = useMemo(() => savedView && checkedBody ? checkedTiming(savedSong.body, checkedBody) : undefined,
    [savedView, savedSong.body, checkedBody]);
  const readingId = beatChart ? `${song.id}:${standardView ? "beats" : "saved"}` : song.id;
  const { shift } = playback,
    { size, flats, wake, bass, metronome } = prefs;
  const [controls, setControls] = useState(false);
  const [information, setInformation] = useState(false);
  const controlsTrigger = useRef<HTMLButtonElement>(null);
  const openControls = (trigger: HTMLButtonElement) => {
    controlsTrigger.current = trigger;
    setControls(true);
  };
  const timeline = chordTimeline(song.body);
  const pulse = countingPulse(song.body, playback.pulse, timeline);
  const sequence = timeline.map((t) => transpose(t.chord, shift, flats));
  const { beat, current, downbeat, rewind, playFrom } = usePlaybackClock({
    readingId, body: song.body, timeline, sequence, bpm: Math.round((song.bpm * playback.rate) / 100), pulse,
    shift, capo: song.capo, active, playing, setPlaying, bass, metronome, notify,
  });
  useWakeLock(active && (playing || wake), notify, () => setPlaying(false));
  const chooseSource = (saved: boolean) => {
    if (saved === savedView) return;
    setPlayback({ ...playback, source: saved ? "saved" : "beats" });
    setPlaying(false);
    rewind();
  };
  const meter = timeline[Math.max(current, 0)]?.meter ?? initialMeter(song.body).label;
  const scroll = useRef<HTMLDivElement>(null);
  const reader = useRef<HTMLElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenSlot, setFullscreenSlot] = useState<HTMLDivElement | null>(null);
  const toolbarSlot = fullscreen ? fullscreenSlot : actionsSlot;
  useEffect(() => {
    const changed = () => {
      setInformation(false);
      setFullscreen(document.fullscreenElement === reader.current);
    };
    document.addEventListener("fullscreenchange", changed);
    return () => document.removeEventListener("fullscreenchange", changed);
  }, []);
  // Each song reopens where it was last scrolled to.
  useEffect(() => {
    const el = scroll.current!;
    el.scrollTop = memory.get(readingId) ?? 0;
    const record = () => memory.set(readingId, el.scrollTop);
    el.addEventListener("scroll", record);
    return () => el.removeEventListener("scroll", record);
  }, [memory, readingId]);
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
    a.download = `${song.title.replace(/[^\p{L}\p{M}\p{N}]/gu, "-")}.cho`;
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
            <button type="button" className="header-icon" aria-label="Import with AI" title="Import with AI"
              aria-haspopup="dialog" onClick={() => edit(true, selectedChart)}>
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
            restore={!standardView && restore ? (() => { restore(); rewind(); }) : undefined}
            retime={retimed && retime ? () => {
              setPlaying(false);
              if (!retime(retimed)) return;
              // The old tempo change made up for the wrong durations.
              setPlayback({ ...playback, rate: 100 });
              rewind();
              notify("Checked timing applied. Your words and chords are unchanged.");
            } : undefined}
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
          downbeat={downbeat}
          onSeek={playFrom}
        />
        <div className="end-mark">◇</div>
      </div>
      <Transport
        song={song}
        playback={playback}
        setPlayback={setPlayback}
        flats={flats}
        meter={meter}
        pulse={pulse}
        playable={sequence.length > 0}
        playing={playing}
        togglePlaying={() => setPlaying(!playing)}
        controlsOpen={controls}
        openControls={openControls}
        next={() => {
          setPlaying(false);
          rewind();
          next();
        }}
      />
    </article>
  );
}
