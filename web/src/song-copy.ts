import { initialMeter, ticksPerPulse, toChordPro, transpose, type Song } from "./music";
import type { PlaybackPrefs } from "./playback";

// Copy and export both use the current view, not the catalog or saved shift.
export function displayedSong(song: Song, playback: PlaybackPrefs, flats: boolean): Song {
  return {
    ...song,
    key: transpose(song.key, playback.shift, flats),
    bpm: Math.round(song.bpm * playback.rate / 100),
    body: song.body.replace(/\[([^\]]+)\]/g, (_, chord: string) => `[${transpose(chord, playback.shift, flats)}]`),
  };
}

export function songCopyText(
  song: Song,
  playback: PlaybackPrefs,
  flats: boolean,
  context: { url: string; bundle?: string; meter?: string; source?: string; lessonVersion?: string },
): string {
  const url = new URL(context.url);
  const bundle = context.bundle ? new URL(context.bundle, url).pathname : "unavailable";
  const view = displayedSong(song, playback, flats);
  const pulse = ticksPerPulse(song.body);
  const details = [
    `Song ID: ${song.id}`,
    `View source: ${context.source ?? "My saved lyrics"}${context.lessonVersion ? `; lesson version: ${context.lessonVersion}` : ""}`,
    `Base key: ${song.key}; transpose: ${playback.shift > 0 ? "+" : ""}${playback.shift} semitones; tempo: ${playback.rate}% of ${Math.round(song.bpm / pulse)}${pulse === 3 ? " dotted-quarter" : ""} BPM; displayed time: ${context.meter ?? initialMeter(song.body).label}`,
    ...(pulse === 3 ? [`Displayed tempo: ${Math.round(view.bpm / pulse)} dotted-quarter BPM; ChordPro tempo: ${view.bpm} eighth-note ticks/min; one dot and metronome click = three eighth notes`] : []),
    `Page: ${url.origin}${url.pathname}`,
    `App bundle: ${bundle}`,
  ].map((line) => `{comment: ${line}}`).join("\n");
  return toChordPro({ ...view, body: `${details}\n\n${view.body}` });
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Older browsers and denied clipboard access can still allow a copy command.
  }
  const previous = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.setAttribute("aria-label", "Song to copy");
  field.style.cssText = "position:fixed;left:-10000px;top:0";
  document.body.append(field);
  field.focus();
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    // Leave the user an honest failure message rather than claiming success.
  } finally {
    field.remove();
    if (previous instanceof HTMLElement) previous.focus();
  }
  return copied;
}
