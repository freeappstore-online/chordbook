import { Check, Library, ListMusic } from "lucide-react";

export default function SongCollections({ inLibrary, inSetlist, save, setlist }: {
  inLibrary: boolean;
  inSetlist: boolean;
  save: () => void;
  setlist: () => void;
}) {
  return <div className="song-collections">
    <div role="group" aria-label="Save song to your collections" className="collection-actions">
      <button type="button" disabled={inLibrary} onClick={save}>
        {inLibrary ? <Check size={16} aria-hidden="true" /> : <Library size={16} aria-hidden="true" />}
        <span>{inLibrary ? "In My library" : "Save to My library"}</span>
      </button>
      <button type="button" aria-pressed={inSetlist} onClick={setlist}
        aria-label={inSetlist ? "Remove from My setlist" : "Add to My setlist"}>
        <ListMusic size={16} aria-hidden="true" />
        <span>{inSetlist ? "Remove from My setlist" : "Add to My setlist"}</span>
      </button>
    </div>
    <p>{inSetlist ? "Saved in My library and My setlist." : "Setlist songs are also kept in My library."}</p>
  </div>;
}
