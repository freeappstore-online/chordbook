import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getPreference, setPreference, watchPreference } from "@freeappstore/sdk/persist";
import type { BridgeStatus, ToolBridge } from "@freeappstore/sdk/bridge";
import type { RuntimeSession, RuntimeStatus } from "@freeappstore/sdk";
import { fas } from "./fas";
import { desktopSongTools, remoteSongTools, type DesktopSongSnapshot } from "./desktop-song-tools";

const consent = (value: unknown): value is boolean => typeof value === "boolean";
const readConsent = () => { const result = getPreference("chordbook", "desktop-ai-access", consent); return result.ok && result.value === true; };
const REMOTE: Record<RuntimeStatus | "off", string> = { off: "Off", connecting: "Connecting…", open: "Connected: your AI assistant can read songs in this tab", closed: "Stopped", error: "Stopped" };
const REMOTE_ERRORS: Record<string, string> = {
  session_limit_stop_another_session: "Too many devices are connected. Stop one in Console → Online apps, then try again.",
  daily_activation_limit: "Today's remote AI connections are used up. Try again tomorrow.",
  global_daily_activation_limit: "Remote AI access is busy today. Try again tomorrow.",
  session_expired_or_disabled: "The connection expired. Connect again to continue.",
  session_revoked: "The connection was stopped from Console → Online apps.",
};
const STATUS: Record<BridgeStatus, string> = { off: "Off", connecting: "Waiting for FreeAppStore Desktop", connected: "Connected to FreeAppStore Desktop", rejected: "Connection rejected by FreeAppStore Desktop" };

export default function DesktopSongBridge({ snapshot, settingsSlot }: { snapshot: DesktopSongSnapshot; settingsSlot: HTMLElement | null }) {
  const [enabled, setEnabled] = useState(readConsent);
  const [status, setStatus] = useState<BridgeStatus>("off");
  const [failure, setFailure] = useState("");
  const latest = useRef(snapshot); latest.current = snapshot;
  useEffect(() => watchPreference("chordbook", "desktop-ai-access", () => setEnabled(readConsent())), []);
  useEffect(() => {
    if (!enabled) { setStatus("off"); return; }
    let alive = true, bridge: ToolBridge | undefined;
    setStatus("connecting");
    void import("@freeappstore/sdk/bridge").then(({ exposeTools }) => {
      if (!alive) return;
      bridge = exposeTools({ appId: "chordbook", enabled: true, tools: desktopSongTools(() => latest.current),
        onStatus: next => { if (alive) setStatus(next); } });
      setStatus(bridge.status);
    }).catch(() => { if (alive) { setStatus("rejected"); setFailure("Could not connect. Open FreeAppStore Desktop on this computer, then turn AI access off and on."); } });
    return () => { alive = false; bridge?.close(); };
  }, [enabled]);
  const [user, setUser] = useState(fas.auth.user);
  const [remote, setRemote] = useState<RuntimeStatus | "off">("off");
  const [remoteError, setRemoteError] = useState("");
  const session = useRef<RuntimeSession | null>(null);
  const stopRemote = () => { session.current?.stop(); session.current = null; setRemote("off"); };
  // A different account must never inherit this tab's session.
  useEffect(() => fas.auth.onChange(next => { setUser(next); stopRemote(); }), []);
  useEffect(() => () => { session.current?.stop(); session.current = null; }, []);
  const connectRemote = () => {
    session.current?.stop(); setRemoteError("");
    const label = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "My phone" : "My browser";
    const current = fas.runtime.expose({ label, tools: remoteSongTools(() => latest.current), onStatus: next => {
      if (session.current !== current) return;
      setRemote(next);
      if (next === "error" || next === "closed") {
        const code = current.error?.code;
        if (code) setRemoteError(REMOTE_ERRORS[code] ?? "The connection stopped. Connect again to continue.");
      }
    } });
    session.current = current;
    setRemote(current.status);
  };
  const toggle = (next: boolean) => {
    const result = setPreference("chordbook", "desktop-ai-access", next, consent);
    setFailure(result.ok ? "" : "This choice could not be remembered; it applies only while this window stays open.");
    setEnabled(next);
  };
  if (!settingsSlot) return null;
  return createPortal(<section className="mb-4 rounded border border-line bg-panel p-5" aria-labelledby="desktop-ai-title">
    <h2 id="desktop-ai-title" className="mb-3 text-[0.9rem] font-bold text-ink">AI access</h2>
    <p className="mb-3 text-xs text-muted">Read-only: an AI assistant can list and read the songs saved in this browser tab or desktop window, never change them. Other devices and browsers have separate libraries. Song data goes to the AI assistant you connect.</p>
    <label className="flex min-h-[44px] items-center gap-2 text-[0.9rem] text-ink">
      <input type="checkbox" className="accent-accent" checked={enabled} onChange={event => toggle(event.target.checked)} />
      Allow AI access through FreeAppStore Desktop
    </label>
    <p className="mt-1 text-xs text-muted" role="status">Desktop: {STATUS[status]}</p>
    {failure && <p className="field-error" role="alert">{failure}</p>}
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {remote === "connecting" || remote === "open"
        ? <button type="button" className="secondary" onClick={stopRemote}>Stop remote AI</button>
        : <button type="button" className="secondary" disabled={!user} onClick={connectRemote}>Connect remote AI</button>}
    </div>
    <p className="mt-1 text-xs text-muted" role="status">Remote: {user ? REMOTE[remote] : "Sign in to connect remote AI"}</p>
    {remoteError && <p className="field-error" role="alert">{remoteError}</p>}
    <p className="mt-2 text-xs text-muted">For remote access, add FreeAppStore to your assistant once (https://mcp.freeappstore.online/mcp, allowing live app access), press Connect remote AI, then ask it to "list my open FreeAppStore apps". The connection lasts while this tab stays open. <a className="underline" href="https://freeappstore.online/connect-ai" target="_blank" rel="noreferrer">How to connect</a></p>
  </section>, settingsSlot);
}
