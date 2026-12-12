import { fas } from "./fas";
import { validationReason, type ValidationDetails, type ValidationCode } from "./ai-validation";
import { KEY_RE, MAX_BODY } from "./song";
import { inlineChords } from "./chordpro";
import { preserveChartTiming } from "./ai-chart";
import { LYRIC_FORMAT, PLACEMENT_RULES, annotateOccurrences, composePlacements, type LyricFormat } from "./lyric-placement";
import { SONG_RULES, numberedSource, placementsFromSource, songFromSource } from "./source-positions";

const AI_MODEL = "claude-sonnet-5-5";
export const MAX_PASTE = 60000;

export interface CleanupIdentity { title: string; artist?: string }

export interface CleanSong {
  title: string;
  artist?: string;
  key?: string;
  body: string;
  // Chords whose phrase could not be matched to the chart: for the reader to check.
  check?: number[];
}

export type CleanupFailure =
  | "no_key"
  | "no_grant"
  | "rate_limit"
  | "not_enabled"
  | "signed_out"
  | "account_changed"
  | "bad_key"
  | "invalid"
  | "provider_content_filter"
  | "truncated"
  | "timing"
  | "changed"
  | "failed";

export class CleanupError extends Error {
  // detail: the server's own reason, shown after the message.
  constructor(
    readonly kind: CleanupFailure,
    readonly detail = "",
    readonly validation?: { code: ValidationCode } & ValidationDetails,
  ) {
    super(detail ? `${kind}: ${detail}` : kind);
  }
}

export const CLEANUP_MESSAGES: Record<CleanupFailure, string> = {
  no_key: "Add your Anthropic API key to use AI clean-up.",
  no_grant:
    "Give Chordbook permission to use your Anthropic key in key settings, then return here and try again.",
  rate_limit: "You have reached today's AI limit. Try again tomorrow.",
  not_enabled: "AI clean-up is not enabled for this app yet.",
  signed_out:
    "Your Chordbook sign-in is no longer valid. Sign in again under Settings → Account, then come back. Your key is not lost.",
  account_changed: "Your sign-in changed while AI was working. The reply was discarded; your pasted text and saved song were kept.",
  bad_key:
    "Anthropic rejected the API key saved on this account. Replace it under Settings → Account → Manage API Keys.",
  provider_content_filter: "The AI provider declined this request. Your pasted text and saved song were kept.",
  truncated: "The AI reply was cut off before it finished. Your pasted text and saved song were kept.",
  invalid:
    "The AI reply could not be turned into a song. Your text is still here, so try again.",
  timing: "The lyrics could not be placed on this chart's chords. Your saved song was not changed; your pasted text is still here.",
  changed: "Your draft changed while AI was working and was kept. Review your current draft before trying again; your pasted text is still here.",
  failed: "AI clean-up failed. Your text is still here, so try again.",
};

// The text the AI points into: positions in its reply are resolved against it.
export const sourceText = (text: string) => pastedSongText(text.slice(0, MAX_PASTE));

// Recognize only the paired website wrappers; never edit words inside lyrics.
function pastedSongText(text: string) {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const first = lines.findIndex(line => line.trim());
  let last = lines.length - 1;
  while (last >= 0 && !lines[last].trim()) last--;
  return first >= 0 && first < last && /^lyrics$/i.test(lines[first].trim()) && /^source:\s*\S.*$/i.test(lines[last].trim())
    ? lines.slice(first + 1, last).join("\n") : text;
}

// The AI sees the source with numbered words and answers with positions only;
// it never writes lyrics (#96). With a chart it places the chart's chords.
export function buildRequest(text: string, chart?: string, cueOnly = false, songIdentity?: CleanupIdentity) {
  const title = songIdentity?.title.trim().slice(0, 160);
  const artist = songIdentity?.artist?.trim().slice(0, 160);
  const identity = title ? { title, ...(artist ? { artist } : {}) } : undefined;
  const system = chart ? PLACEMENT_RULES : SONG_RULES;
  return {
    model: AI_MODEL,
    // A chord sheet's reply lists every line and chord, so it can be long.
    max_tokens: chart ? 8000 : 16000,
    system: system + (identity ? "\nThe <selected_song> data identifies the song selected in the app. Use that title and artist when absent from the paste; it supplies no lyrics and does not authorize extra words." : ""),
    messages: [
      {
        role: "user",
        content:
          (identity ? `<selected_song>\n${JSON.stringify(identity)}\n</selected_song>\n` : "") +
          (chart ? `<chart>\n${annotateOccurrences(chart, cueOnly)}\n</chart>\n` : "") +
          `<source>\n${numberedSource(sourceText(text))}\n</source>`,
      },
    ],
  };
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Validates the Messages API response and the JSON the model returned.
// The result is plain text only: it is placed in inputs, never rendered as HTML.
export function parseCleanup(response: unknown, text: string, chart?: string, wordCues = false, cueOnly = false, onsetAnchors?: readonly number[]): CleanSong {
  const r = response as {
    stop_reason?: unknown;
    content?: { type?: unknown; text?: unknown }[];
  } | null;
  const blocks = Array.isArray(r?.content)
    ? r.content.filter((c) => c?.type === "text" && typeof c.text === "string")
    : [];
  // A successful HTTP response may still be a provider refusal or truncated.
  // Never accept a valid-looking partial JSON prefix from either response.
  if (r?.stop_reason === "refusal") throw new CleanupError("provider_content_filter");
  if (r?.stop_reason === "max_tokens" || r?.stop_reason === "model_context_window_exceeded") throw new CleanupError("truncated");
  if (r?.stop_reason !== undefined && r.stop_reason !== "end_turn" && r.stop_reason !== "stop_sequence")
    throw new CleanupError("invalid");
  if (!blocks.length) throw new CleanupError("invalid");
  let raw = blocks.map(block => block.text as string).join("").trim();
  const fenced = raw.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced) raw = fenced[1];
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new CleanupError("invalid");
  }
  const source = sourceText(text);
  try { data = chart ? placementsFromSource(data, source, chart) : songFromSource(data, source); }
  catch (error) { throw new CleanupError(chart ? "timing" : "invalid", error instanceof Error ? error.message : "", validationReason(error)); }
  return parseArrangementSong(data, chart, chart ? LYRIC_FORMAT : undefined, wordCues, cueOnly, onsetAnchors);
}

export function parseArrangementSong(data: unknown, chart?: string, format?: LyricFormat, wordCues = false, cueOnly = false, onsetAnchors?: readonly number[]): CleanSong {
  if (chart && format === LYRIC_FORMAT) {
    let placed: ReturnType<typeof composePlacements>;
    try { placed = composePlacements(data, chart, wordCues, cueOnly, onsetAnchors); }
    catch (error) { throw new CleanupError("timing", error instanceof Error ? error.message : "", validationReason(error)); }
    const song = validateChartSong(parseSong(placed), chart);
    return placed.check ? { ...song, check: placed.check } : song;
  }
  return validateChartSong(parseSong(data), chart);
}

export function validateChartSong(song: CleanSong, chart?: string): CleanSong {
  if (!chart) return song;
  try { return { ...song, body: preserveChartTiming(song.body, chart) }; }
  catch (e) { throw new CleanupError("timing", e instanceof Error ? e.message : "", validationReason(e)); }
}

// Validates a song object (the model's JSON, or an agent's schema-checked result).
export function parseSong(data: unknown): CleanSong {
  if (!data || typeof data !== "object" || Array.isArray(data))
    throw new CleanupError("invalid", "", { code: "song_shape" });
  const o = data as Record<string, unknown>;
  const title = str(o.title, 160);
  const body =
    typeof o.body === "string"
      ? inlineChords(o.body.replace(/\r\n?/g, "\n")).trim()
      : "";
  if (!title || !body) throw new CleanupError("invalid", "", { code: "song_empty" });
  if (body.length > MAX_BODY) throw new CleanupError("invalid", "", { code: "song_too_large", actual: body.length, expected: MAX_BODY });
  const artist = str(o.artist, 160);
  const key = str(o.key, 4);
  return {
    title,
    body,
    ...(artist ? { artist } : {}),
    ...(KEY_RE.test(key) ? { key } : {}),
  };
}

const PROXY =
  "https://api.freeappstore.online/v1/apps/chordbook/proxy/api.anthropic.com/v1/messages";

// The proxy passes Anthropic's status through, and the SDK's proxy.fetch turns
// any 401 into "unauthorized" and signs the user out, so a rejected API key
// looked like being signed out. Call the proxy directly and read the reply.
export async function cleanUpSong(
  text: string,
  chart?: string,
  wordCues = false,
  cueOnly = false,
  onsetAnchors?: readonly number[],
  songIdentity?: CleanupIdentity,
): Promise<CleanSong> {
  const token = fas.auth.token;
  if (!token) throw new CleanupError("signed_out");
  const accountId = fas.auth.user?.id;
  const checkSession = () => {
    if (fas.auth.token !== token || fas.auth.user?.id !== accountId)
      throw new CleanupError("account_changed");
  };
  let res: Response;
  try {
    res = await fetch(PROXY, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildRequest(text, chart, cueOnly, songIdentity)),
    });
  } catch (e) {
    checkSession();
    throw new CleanupError("failed", e instanceof Error ? e.message : "");
  }
  // Both fetch and reading its body yield: discard replies belonging to the
  // previous sign-in before exposing lyrics, errors or changing auth state.
  checkSession();
  const response = await res.json().catch(() => null);
  checkSession();
  if (res.ok) return parseCleanup(response, text, chart, wordCues, cueOnly, onsetAnchors);
  const body = response as {
    type?: unknown;
    error?: unknown;
    message?: unknown;
  } | null;
  // Anthropic's errors are {type: "error", error: {type, message}}; the
  // platform's are {error: "reason", message?}.
  const upstream =
    body?.type === "error" && body.error && typeof body.error === "object"
      ? (body.error as { type?: unknown; message?: unknown })
      : null;
  const reason = String(
    upstream?.message ?? body?.message ?? body?.error ?? res.statusText,
  );
  if (res.status === 401 && upstream) throw new CleanupError("bad_key", reason);
  if (res.status === 401) {
    // The platform rejected this session: drop it so Sign in shows.
    if (fas.auth.token === token) fas.auth.signOut();
    throw new CleanupError("signed_out", reason);
  }
  if (body?.error === "provider_content_filter") throw new CleanupError("provider_content_filter");
  if (res.status === 403 && body?.error === "no_key")
    throw new CleanupError("no_key");
  if (res.status === 403 && body?.error === "no_grant")
    throw new CleanupError("no_grant");
  if (res.status === 403) throw new CleanupError("not_enabled", reason);
  if (res.status === 429) throw new CleanupError("rate_limit", reason);
  throw new CleanupError("failed", `HTTP ${res.status}: ${reason}`);
}

// A separate key-settings tab keeps the selected arrangement, pasted text and
// unsaved review mounted here. Returning never submits another AI request.
export const manageKeyUrl = () => fas.keys.manageUrl("anthropic");
