import { useEffect, useId, useRef, useState } from "react";
import { Info, X } from "lucide-react";
import type { Song } from "./music";

const COMMENT = /^\{(?:comment|c)(?::|\s)\s*(.*?)\}\s*$/i;
const URL = /(https?:\/\/[^\s<>]*[^\s<>.,;:!?)'\"])/;

export function songComments(body: string) {
  return [...new Set(body.split("\n").flatMap((line) => {
    const match = line.trim().match(COMMENT);
    return match?.[1].trim() ? [match[1].trim()] : [];
  }))];
}

function Note({ text }: { text: string }) {
  return <p>{text.split(URL).map((part, i) => i % 2
    ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>
    : part)}</p>;
}

// Keeping the notes out of the sheet does not change the ChordPro source.
export default function SongInfo({ song, hint, source, holdHint = false, externalOpen, onClose }: {
  song: Song;
  hint?: string;
  source?: string;
  holdHint?: boolean;
  externalOpen?: boolean;
  onClose?: () => void;
}) {
  const [localOpen, setOpen] = useState(false);
  const open = externalOpen ?? localOpen;
  const returnFocus = useRef<HTMLElement | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, [open]);
  const close = () => {
    dialog.current?.close();
    setOpen(false);
    onClose?.();
    (trigger.current ?? returnFocus.current)?.focus();
  };
  const comments = songComments(song.body);
  return <>
    {externalOpen === undefined && <button ref={trigger} type="button" className="header-icon song-info-trigger"
      aria-label="Song information" title="Song information" aria-haspopup="dialog"
      aria-expanded={open} onClick={() => setOpen(true)}>
      <Info size={18} aria-hidden="true" />
    </button>}
    {open && <dialog ref={dialog} className="chord-shapes song-info-dialog"
      aria-labelledby={title} onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === e.currentTarget && close()}>
      <header>
        <strong id={title}>Song information</strong>
        <button type="button" aria-label="Close song information" onClick={close}><X size={20} /></button>
      </header>
      <div className="song-info-content">
        <h3>{song.title}</h3>
        {source && <p className="song-info-source">{source}</p>}
        {hint && <Note text={hint} />}
        {comments.map((comment) => <Note key={comment} text={comment} />)}
        {holdHint && <Note text="— Hold the previous word while counting the beats." />}
        {song.note && <Note text={song.note} />}
        {!hint && !comments.length && !song.note && <p>Tap a chord on the song to start playback from there.</p>}
      </div>
    </dialog>}
  </>;
}
