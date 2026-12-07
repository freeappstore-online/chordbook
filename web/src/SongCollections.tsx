import { BookmarkCheck, Library, ListChecks, ListMusic } from "lucide-react";

export default function SongCollections({ inLibrary, inSetlist, save, setlist }: {
  inLibrary: boolean;
  inSetlist: boolean;
  save: () => void;
  setlist: () => void;
}) {
  const libraryLabel = inLibrary ? "In My library" : "Save to My library";
  const setlistLabel = inSetlist ? "Remove from My setlist" : "Add to My setlist";
  return <span role="group" aria-label="Song collections" className="song-collections">
    <button type="button" className={`header-icon collection-action ${inLibrary ? "selected" : ""}`}
      disabled={inLibrary} aria-label={libraryLabel} title={libraryLabel} onClick={save}>
      {inLibrary ? <BookmarkCheck size={19} aria-hidden="true" /> : <Library size={19} aria-hidden="true" />}
    </button>
    <button type="button" className={`header-icon collection-action ${inSetlist ? "selected" : ""}`}
      aria-pressed={inSetlist} aria-label={setlistLabel} title={setlistLabel} onClick={setlist}>
      {inSetlist ? <ListChecks size={19} aria-hidden="true" /> : <ListMusic size={19} aria-hidden="true" />}
    </button>
  </span>;
}
