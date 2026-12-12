import { useEffect, useRef } from "react";

// Keeps the screen on while enabled, and reports when the page is hidden.
export function useWakeLock(enabled: boolean, notify: (message: string) => void, onHidden: () => void) {
  const hidden = useRef(onHidden);
  hidden.current = onHidden;
  useEffect(() => {
    if (!enabled) return;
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
      if (document.hidden) hidden.current();
      else void acquire();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelled = true;
      void lock?.release();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [enabled, notify]);
}
