import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Download, Edit3, Info, MoreHorizontal, X } from "lucide-react";

export default function SongMenu({ standardView, hasChart, chooseSource, edit, copy, exportSong, information, children }: {
  standardView: boolean;
  hasChart: boolean;
  chooseSource: (saved: boolean) => void;
  edit: () => void;
  copy: () => void;
  exportSong: () => void;
  information: () => void;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!open) return;
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, [open]);
  const close = () => {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus();
  };
  const run = (action: () => void) => {
    close();
    action();
  };
  const source = standardView ? "Chord chart" : "My saved lyrics";
  return <>
    <button ref={trigger} type="button" className={`header-icon song-menu-trigger ${hasChart && !standardView ? "personal-source" : ""}`}
      aria-label="Song actions" title={`Song actions · ${source}`} aria-description={`Viewing ${source}`}
      aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
      <MoreHorizontal size={20} aria-hidden="true" />
    </button>
    {open && <dialog ref={dialog} className="chord-shapes song-menu" aria-label="Song actions"
      onCancel={(e) => { e.preventDefault(); close(); }} onClick={(e) => e.target === e.currentTarget && close()}>
      <header>
        <strong>Song actions</strong>
        <button type="button" aria-label="Close song actions" onClick={close}><X size={20} /></button>
      </header>
      {hasChart && <div role="group" aria-label="Song source" className="source-choice">
        <button type="button" aria-pressed={standardView} onClick={() => run(() => chooseSource(false))}>
          <span>Chord chart</span>{standardView && <Check size={16} aria-hidden="true" />}
        </button>
        <button type="button" aria-pressed={!standardView} onClick={() => run(() => chooseSource(true))}>
          <span>My saved lyrics</span>{!standardView && <Check size={16} aria-hidden="true" />}
        </button>
      </div>}
      <div className="song-menu-collections">{children}</div>
      <div className="song-menu-actions">
        <button type="button" aria-label={standardView ? "Edit saved lyrics" : "Edit song"} onClick={() => run(edit)}>
          <Edit3 size={18} aria-hidden="true" /><span>{standardView ? "Edit saved lyrics" : "Edit song"}</span>
        </button>
        <button type="button" aria-label="Copy song" onClick={() => run(copy)}><Copy size={18} aria-hidden="true" /><span>Copy song</span></button>
        <button type="button" aria-label="Export song" onClick={() => run(exportSong)}><Download size={18} aria-hidden="true" /><span>Export ChordPro</span></button>
        <button type="button" aria-label="Song information" onClick={() => run(information)}><Info size={18} aria-hidden="true" /><span>Song information</span></button>
      </div>
    </dialog>}
  </>;
}
