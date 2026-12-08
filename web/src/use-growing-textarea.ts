import { useCallback, useLayoutEffect, type RefObject } from "react";

// The surrounding dialog owns scrolling. Resize the input to its content so
// typing, pasting and programmatic edits never create a second scroll area.
export function useGrowingTextarea(
  ref: RefObject<HTMLTextAreaElement | null>,
  value: string,
  enabled = true,
) {
  const fit = useCallback(() => {
    const input = ref.current;
    if (!input) return;
    const style = getComputedStyle(input);
    const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight + border}px`;
    input.scrollTop = 0;
  }, [ref]);

  useLayoutEffect(() => {
    if (enabled) fit();
  }, [enabled, fit, value]);

  useLayoutEffect(() => {
    const input = ref.current;
    if (!enabled || !input) return;
    let alive = true;
    let width = input.getBoundingClientRect().width;
    const resize = () => { if (alive) fit(); };
    // Height changes are our own work; only a width change requires reflow.
    // Observing both dimensions without this guard would resize in a loop.
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(entries => {
      const next = entries[0]?.contentRect.width;
      if (next !== undefined && next !== width) { width = next; resize(); }
    });
    observer?.observe(input);
    window.addEventListener("resize", resize);
    const fonts = document.fonts;
    fonts?.addEventListener("loadingdone", resize);
    void fonts?.ready.then(resize);
    return () => {
      alive = false;
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      fonts?.removeEventListener("loadingdone", resize);
    };
  }, [enabled, fit, ref]);
}
