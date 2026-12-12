import type { ReactNode } from "react";
import { ArrowLeft, Plus, Sparkles, Upload } from "lucide-react";

// The top bar: the open song with its actions, or the ways to add a song.
// Small screens show one of them at a time.
export default function HeaderActions({ search, title, songOpen, back, songActionsRef, importFile, addWithAI, addManually }: {
  search: ReactNode;
  // The song in the reader, if there is one.
  title?: string;
  // A small screen shows the song rather than the list.
  songOpen: boolean;
  back: () => void;
  // Where the reader puts its song actions.
  songActionsRef: (element: HTMLElement | null) => void;
  importFile: () => void;
  addWithAI: () => void;
  addManually: () => void;
}) {
  return (
    <>
      {search}
      {title !== undefined && (
        <span className={`header-song ${songOpen ? "" : "list-view"}`}>
          <button className="header-icon header-back" aria-label="Back to songs" onClick={back}>
            <ArrowLeft size={20} />
          </button>
          <strong>{title}</strong>
          <span ref={songActionsRef} className="header-slot" />
        </span>
      )}
      <span className={`header-list ${songOpen ? "song-view" : ""}`}>
        <button
          className="header-icon"
          aria-label="Import ChordPro or text"
          title="Import ChordPro or text"
          onClick={importFile}
        >
          <Upload size={19} />
        </button>
        <button className="header-icon" aria-label="Add with AI" title="Add with AI" onClick={addWithAI}>
          <Sparkles size={19} />
        </button>
        <button
          className="header-icon primary"
          aria-label="Add song manually"
          title="Add song manually"
          onClick={addManually}
        >
          <Plus size={20} />
        </button>
      </span>
    </>
  );
}
