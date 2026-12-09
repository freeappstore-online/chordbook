import { getPreference, removePreference, setPreference } from "@freeappstore/sdk/persist";
import { songSlug } from "./catalog";
import { validChartContext, type ChartContext } from "./chart-context";
import type { CleanSong } from "./ai";
import type { DiagnosticAttempt, LookupDiagnostics } from "./ai-diagnostic-state";
import { KEY_RE, type Song } from "./music";
export const PROVIDER = "proagentstore";

// A personal copy can appear or change before a completed lookup is reviewed or saved.
export type LookupApplyResult = boolean | void | "changed";
export type LookupActivity = "working" | "failed";

export interface Lookup {
  diagnostics?: LookupDiagnostics;
  song: CleanSong;
  // Pages the agent read, http(s) only.
  sources: string[];
  chart?: ChartContext;
}

// The pending task of each song (by address), kept so a reload resumes it.
export interface Pending {
  diagnostic?: DiagnosticAttempt;
  taskId: string;
  startedAt: number;
  chart?: ChartContext;
  targetBody?: string;
  targetKey?: string;
  targetBpm?: number;
}
type PendingMap = Record<string, Pending>;
const validPending = (v: unknown): v is PendingMap =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.values(v).every((p) => {
    const q = p as Partial<Pending> | null;
    return typeof q?.taskId === "string" && typeof q.startedAt === "number" &&
      (q.chart === undefined || validChartContext(q.chart)) &&
      (q.targetBody === undefined || typeof q.targetBody === "string") &&
      (q.targetKey === undefined || typeof q.targetKey === "string" && KEY_RE.test(q.targetKey)) &&
      (q.targetBpm === undefined || typeof q.targetBpm === "number" && Number.isFinite(q.targetBpm));
  });
const readPending = (): PendingMap => {
  const r = getPreference("chordbook", "lookups", validPending);
  return r.ok && r.value ? r.value : {};
};

export const pendingKey = (song: Song, accountId?: string) =>
  accountId ? `${encodeURIComponent(accountId)}:${songSlug(song)}` : songSlug(song);
export const getPending = (key: string): Pending | undefined => readPending()[key];
export function setPending(key: string, pending: Pending | null) {
  const { [key]: _gone, ...rest } = readPending();
  const next = pending ? { ...rest, [key]: pending } : rest;
  if (Object.keys(next).length)
    setPreference("chordbook", "lookups", next, validPending);
  else removePreference("chordbook", "lookups");
}

// The song a successful lookup produces, from the song it was asked for. The
// song keeps its identity (title, artist, id, labels); the fetched sheet is the
// user's own editable copy, with the source pages in the note.
export function applyLookup(song: Song, found: Lookup): Song {
  const { key, body } = found.song;
  return {
    ...song,
    key: found.chart?.key ?? key ?? song.key,
    bpm: found.chart?.bpm ?? song.bpm,
    body,
    kind: "original",
    note: (found.sources.length
      ? `Fetched by your agent from: ${found.sources.join(" ")}`
      : "Fetched by your agent from the web.") + (found.chart
        ? " Chords and timing follow the arrangement selected for this request."
        : " Timing has not been checked against a selected arrangement."),
  };
}

export type ConnectResult = "connected" | "denied" | "error";

// ProAgentStore sends the user back with ?fas_connect=...; read it and take it
// out of the address so a reload does not repeat it.
export function takeConnectResult(): ConnectResult | null {
  const params = new URLSearchParams(location.search);
  if (params.get("fas_connect") !== PROVIDER) return null;
  const result = params.get("fas_connect_result");
  params.delete("fas_connect");
  params.delete("fas_connect_result");
  const search = params.toString();
  history.replaceState(
    history.state,
    "",
    location.pathname + (search ? `?${search}` : "") + location.hash,
  );
  return result === "connected" || result === "denied" ? result : "error";
}
