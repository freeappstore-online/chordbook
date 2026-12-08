import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getPreference, setPreference, watchPreference } from "@freeappstore/sdk/persist";
import type { BridgeStatus, ToolBridge } from "@freeappstore/sdk/bridge";
import { desktopSongTools, type DesktopSongSnapshot } from "./desktop-song-tools";

const consent = (value: unknown): value is boolean => typeof value === "boolean";
const readConsent = () => { const result = getPreference("chordbook", "desktop-ai-access", consent); return result.ok && result.value === true; };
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
  const toggle = (next: boolean) => {
    const result = setPreference("chordbook", "desktop-ai-access", next, consent);
    setFailure(result.ok ? "" : "This choice could not be remembered; it applies only while this window stays open.");
    setEnabled(next);
  };
  if (!settingsSlot) return null;
  return createPortal(<section className="mb-4 rounded border border-line bg-panel p-5" aria-labelledby="desktop-ai-title">
    <h2 id="desktop-ai-title" className="mb-3 text-[0.9rem] font-bold text-ink">Local AI access</h2>
    <label className="flex min-h-[44px] items-center gap-2 text-[0.9rem] text-ink">
      <input type="checkbox" className="accent-accent" checked={enabled} onChange={event => toggle(event.target.checked)} />
      Allow AI access through FreeAppStore Desktop
    </label>
    <p className="mt-2 text-xs text-muted">Read-only access to songs saved in this browser or desktop window. Other devices and browsers have separate libraries. Song data goes to the AI client you connected, not a FreeAppStore server.</p>
    <p className="mt-2 text-xs text-muted" role="status">{STATUS[status]}</p>
    {failure && <p className="field-error" role="alert">{failure}</p>}
  </section>, settingsSlot);
}
