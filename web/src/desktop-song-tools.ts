import type { AppTool } from "@freeappstore/sdk/bridge";
import { RUNTIME_LIMITS, type RuntimeTool } from "@freeappstore/sdk";
import { beatLesson } from "./beat-lessons";
import { legacyStarterChart } from "./catalog-source";
import { songSlug } from "./catalog";
import { chordTimeline, ticksPerPulse } from "./timeline";
import type { Song } from "./song";
import { songPlayback, type SongPlayback } from "./playback";

export interface DesktopSongSnapshot { songs: readonly Song[]; selected?: Song; playback: SongPlayback }
const normalize = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const int = (value: unknown, fallback: number, minimum: number, maximum: number) => {
  if (value === undefined) return fallback;
  if (!Number.isInteger(value) || (value as number) < minimum || (value as number) > maximum)
    throw new Error(`Use a whole number from ${minimum} to ${maximum}.`);
  return value as number;
};
const identity = (song: Song) => ({ id: song.id.length <= 300 ? song.id : null, title: song.title.slice(0, 160), artist: song.artist.slice(0, 160) });
const summary = (song: Song) => ({ ...identity(song), key: song.key,
  bpm: song.bpm, capo: song.capo, kind: song.kind, inSetlist: song.favorite, characters: song.body.length });

// Strict projections keep auth state, arbitrary app state and storage keys out
// of the bridge. Every read runs against the latest local snapshot.
// bodyChars/noteChars bound one read_song reply; the remote relay caps a reply at 12 KiB.
export function desktopSongTools(snapshot: () => DesktopSongSnapshot, { bodyChars = 40000, noteChars = 4000 } = {}): AppTool[] {
  return [{
    name: "list_songs",
    description: "Search this open Chordbook window/tab's local saved library. Returns bounded song identities and metadata, never lyrics. The same account in another browser or device has a separate library. Use read_song with an exact returned id to inspect one copy.",
    inputSchema: { type: "object", properties: { query: { type: "string", maxLength: 160 }, offset: { type: "integer", minimum: 0 }, limit: { type: "integer", minimum: 1, maximum: 50 } }, additionalProperties: false },
    handler(args) {
      const { songs, selected } = snapshot();
      if (args.query !== undefined && (typeof args.query !== "string" || args.query.length > 160)) throw new Error("Use a search query of at most 160 characters.");
      const offset = int(args.offset, 0, 0, 100000), limit = int(args.limit, 20, 1, 50);
      const query = normalize(args.query ?? "");
      const matches = songs.filter(song => normalize(`${song.title} ${song.artist}`).includes(query));
      return { scope: "This window/tab's local saved library", selected: selected ? { ...identity(selected), saved: songs.some(song => song.id === selected.id) } : null,
        total: matches.length, offset, songs: matches.slice(offset, offset + limit).map(summary), nextOffset: offset + limit < matches.length ? offset + limit : null };
    },
  }, {
    name: "read_song",
    description: "Read one saved song returned by list_songs from this window/tab only. Default view=saved reads the user's actual personal text. view=displayed reads the standard chart when that song's source preference selects it. Includes exact source/version, timing, and playback diagnostics. Lyrics are returned only for this explicitly named song and bounded line range; nothing is changed.",
    inputSchema: { type: "object", properties: { id: { type: "string", minLength: 1, maxLength: 300 }, view: { type: "string", enum: ["saved", "displayed"] }, startLine: { type: "integer", minimum: 0 }, lineCount: { type: "integer", minimum: 1, maximum: 200 } }, required: ["id"], additionalProperties: false },
    handler(args) {
      if (typeof args.id !== "string" || !args.id || args.id.length > 300) throw new Error("Pass an exact song id returned by list_songs.");
      if (args.view !== undefined && args.view !== "saved" && args.view !== "displayed") throw new Error('Use view "saved" or "displayed".');
      const { songs, selected, playback } = snapshot();
      const saved = songs.find(song => song.id === args.id);
      if (!saved) throw new Error("That saved song is not in this window/tab. Use list_songs here, or enable AI access in the browser/device holding the copy.");
      const preferences = songPlayback(playback, songSlug(saved), saved);
      const standard = beatLesson(saved, songSlug(saved)) ?? legacyStarterChart(saved, songSlug(saved));
      const standardSelected = !!standard && preferences.source !== "saved";
      const displayed = args.view === "displayed" && standardSelected;
      const song = displayed ? standard!.song : saved;
      const source = displayed ? standard!.source : "My saved lyrics";
      const lines = song.body.split("\n"), start = int(args.startLine, 0, 0, 200000), count = int(args.lineCount, 200, 1, 200);
      if (start > lines.length) throw new Error(`This song has ${lines.length} lines. Choose startLine from 0 to ${lines.length}.`);
      const excerpt: string[] = []; let characters = 0;
      for (const line of lines.slice(start, start + count)) {
        const available = bodyChars - characters;
        if (line.length + 1 > available) break;
        excerpt.push(line); characters += line.length + 1;
      }
      if (start < lines.length && !excerpt.length) throw new Error(`This lyric line is too long for the read-only bridge's ${bodyChars.toLocaleString("en")}-character response limit. Use ChordPro export on this device to inspect it.`);
      const timeline = chordTimeline(song.body), pulse = ticksPerPulse(song.body, timeline);
      const playbackDetails = { shift: preferences.shift, rate: preferences.rate, source: preferences.source ?? "default", pulse: preferences.pulse ?? null };
      return { scope: "This window/tab's local saved library", song: summary(saved), selected: selected?.id === saved.id,
        view: displayed ? "standard" : "saved", source, lessonVersion: displayed ? standard!.version : null,
        currentlyDisplayedSource: standardSelected ? standard!.source : "My saved lyrics",
        standardVersion: standard?.version ?? null, standardAvailable: !!standard,
        note: (song.note ?? "").slice(0, noteChars), playback: playbackDetails,
        arrangement: { key: song.key, bpm: song.bpm, capo: song.capo, pulse, occurrences: timeline.length, ticks: timeline.reduce((total, event) => total + event.beats, 0),
          sections: song.body.split("\n").flatMap(line => { const match = line.match(/^\s*\{section:\s*([^}]+)\}\s*$/i); return match ? [match[1].slice(0, 160)] : []; }).slice(0, 200) },
        body: { startLine: start, endLine: start + excerpt.length, totalLines: lines.length, text: excerpt.join("\n"), nextLine: start + excerpt.length < lines.length ? start + excerpt.length : null } };
    },
  }];
}

// The same read-only tools for remote AI access (fas.runtime). The relay passes a
// thrown error on only as tool_failed, so errors come back as { error }.
export function remoteSongTools(snapshot: () => DesktopSongSnapshot): RuntimeTool[] {
  return desktopSongTools(snapshot, { bodyChars: 6000, noteChars: 1500 }).map(tool => ({
    name: tool.name, description: tool.description, inputSchema: tool.inputSchema as RuntimeTool["inputSchema"],
    readOnly: true, destructive: false,
    handler(args) {
      try {
        const result = tool.handler(args);
        return new TextEncoder().encode(JSON.stringify(result)).length < RUNTIME_LIMITS.maxResultBytes - 512 ? result
          : { error: "This reply is too large for remote access. Ask for fewer lines with lineCount." };
      } catch (error) { return { error: error instanceof Error ? error.message : "This request failed." }; }
    },
  }));
}
