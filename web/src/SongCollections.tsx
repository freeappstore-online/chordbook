import { BookmarkCheck, Library, ListChecks, ListMusic } from "lucide-react";

// The same compact membership control is used on songs, library rows and cards.
export function CollectionAction({ collection, selected, label, disabled = false, onClick }: {
  collection: "library" | "setlist";
  selected: boolean;
  label: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  const Icon = collection === "library"
    ? selected ? BookmarkCheck : Library
    : selected ? ListChecks : ListMusic;
  return <button type="button" className={`header-icon collection-action ${selected ? "selected" : ""}`}
    disabled={disabled} aria-label={label} title={label}
    aria-pressed={collection === "setlist" ? selected : undefined} onClick={onClick}>
    <Icon size={19} aria-hidden="true" />
  </button>;
}

export default function SongCollections({ inLibrary, inSetlist, save, setlist }: {
  inLibrary: boolean;
  inSetlist: boolean;
  save: () => void;
  setlist: () => void;
}) {
  return <span role="group" aria-label="Song collections" className="song-collections">
    <CollectionAction collection="library" selected={inLibrary} disabled={inLibrary}
      label={inLibrary ? "In My library" : "Save to My library"} onClick={save} />
    <CollectionAction collection="setlist" selected={inSetlist}
      label={inSetlist ? "Remove from My setlist" : "Add to My setlist"} onClick={setlist} />
  </span>;
}
