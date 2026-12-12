import { useEffect, useRef, useState } from "react";
import { bassPitch } from "./chords";
import type { chordTimeline } from "./timeline";

// Counts the song's beats while it plays, and sounds the bass and metronome.
export function usePlaybackClock({ readingId, body, timeline, sequence, bpm, pulse, shift, capo, active, playing, setPlaying, bass, metronome, notify }: {
  // Changes with the song or its source: playback then starts over.
  readingId: string;
  body: string;
  timeline: ReturnType<typeof chordTimeline>;
  // The timeline's chords as shown, transposed.
  sequence: string[];
  bpm: number;
  // Beats per metronome click.
  pulse: number;
  shift: number;
  capo: number;
  active: boolean;
  playing: boolean;
  setPlaying: (playing: boolean) => void;
  bass: boolean;
  metronome: boolean;
  notify: (message: string) => void;
}) {
  // Bumped by a tap on a word or bar, so playback restarts from there.
  const [seek, setSeek] = useState(0);
  // Beats played since the start.
  const [beat, setBeat] = useState(-1);
  const beatRef = useRef(beat);
  beatRef.current = beat;
  const pulseRef = useRef(pulse);
  pulseRef.current = pulse;
  // The chord playing on this beat, and the beat it started on.
  let current = -1,
    start = 0;
  if (beat >= 0) {
    current = timeline.findIndex((t) => beat < (start += t.beats));
    if (current < 0) current = timeline.length;
  }
  const previousReading = useRef(readingId);
  useEffect(() => {
    if (previousReading.current === readingId) return;
    previousReading.current = readingId;
    setPlaying(false);
    setBeat(-1);
  }, [readingId, setPlaying]);
  useEffect(() => {
    if (!active) setPlaying(false);
  }, [active, setPlaying]);
  useEffect(() => {
    if (current >= sequence.length) {
      setPlaying(false);
      setBeat(-1);
    }
  }, [current, sequence.length, setPlaying]);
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
  const bassCapo = useRef(capo);
  bassCapo.current = capo;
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
  const previousBassSettings = useRef({ shift, capo, body, readingId });
  useEffect(() => {
    const previous = previousBassSettings.current;
    previousBassSettings.current = { shift, capo, body, readingId };
    // A different song/source pauses playback above. Pitch edits in the same
    // reading replace just its bass voice, preserving timer phase and dots.
    if (previous.readingId === readingId &&
      (previous.shift !== shift || previous.capo !== capo || previous.body !== body))
      retuneBass.current?.();
  }, [shift, capo, body, readingId]);
  // Play from a chord (index in sheet order): its first beat comes next.
  const playFrom = (index: number) => {
    setBeat(timeline.slice(0, index).reduce((b, t) => b + t.beats, 0) - 1);
    setSeek((s) => s + 1);
    setPlaying(true);
  };
  return {
    beat,
    // The sounding chord's index in sheet order, -1 before the start.
    current,
    // The beat being counted starts a bar.
    downbeat: downbeats.current.has(Math.floor(beat / pulse) * pulse),
    rewind: () => setBeat(-1),
    playFrom,
  };
}
