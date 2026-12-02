import { useEffect, useId, useRef, useState } from "react";
import { Heart, Search, X } from "lucide-react";
import {
  catalogSong,
  filterCatalog,
  identity,
  normalizeSearch,
  type CatalogEntry,
} from "./catalog";
import type { Song } from "./music";
const LIMIT = 8;
// One search over the library and the catalog, in the top bar (#55).
export default function SearchBar({
  songs,
  choose,
  open,
}: {
  songs: Song[];
  // Open a library song.
  choose: (s: Song) => void;
  // Open a catalog song that isn't in the library yet.
  open: (s: Song) => void;
}) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const id = useId();
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const inLibrary = new Set(songs.map((s) => identity(s.title, s.artist)));
  const library = terms.length
    ? songs
        .filter((s) =>
          terms.every((t) =>
            normalizeSearch(
              `${s.title} ${s.artist} ${s.labels?.join(" ") ?? ""}`,
            ).includes(t),
          ),
        )
        .slice(0, LIMIT)
    : [];
  const catalogAll: CatalogEntry[] = terms.length
    ? filterCatalog(query, "all", "all", "featured").filter(
        (e) => !inLibrary.has(identity(e.title, e.artist)),
      )
    : [];
  const catalog = catalogAll.slice(0, LIMIT);
  const results = [
    ...library.map((s) => ({ key: `l-${s.id}`, pick: () => choose(s) })),
    ...catalog.map((e) => ({
      key: `c-${e.id}`,
      pick: () => open(catalogSong(e)),
    })),
  ];
  const showing = expanded && terms.length > 0;
  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (!expanded) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setExpanded(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [expanded]);
  const close = () => {
    setExpanded(false);
    setQuery("");
  };
  const pick = (i: number) => {
    results[i]?.pick();
    close();
  };
  const option = (i: number) => `${id}-${i}`;
  return (
    <div
      ref={box}
      className={`toolbar-search ${expanded ? "open" : ""}`}
      role="search"
    >
      <button
        className="header-icon toolbar-search-toggle"
        aria-label="Search songs"
        title="Search songs"
        onClick={() => {
          setExpanded(true);
          setTimeout(() => field.current?.focus());
        }}
      >
        <Search size={20} />
      </button>
      <div
        className="toolbar-search-field"
        onClick={() => field.current?.focus()}
      >
        <Search size={17} aria-hidden="true" />
        <input
          ref={field}
          role="combobox"
          aria-label="Search all songs"
          aria-expanded={showing}
          aria-controls={`${id}-list`}
          aria-activedescendant={
            showing && results.length ? option(active) : undefined
          }
          aria-autocomplete="list"
          placeholder="Search your songs and the catalog"
          value={query}
          onFocus={() => setExpanded(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setExpanded(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              close();
              field.current?.blur();
            } else if (e.key === "ArrowDown" && results.length) {
              e.preventDefault();
              setActive((active + 1) % results.length);
            } else if (e.key === "ArrowUp" && results.length) {
              e.preventDefault();
              setActive((active - 1 + results.length) % results.length);
            } else if (e.key === "Enter" && showing) {
              e.preventDefault();
              pick(active);
            }
          }}
        />
        <button
          className="toolbar-search-clear"
          aria-label="Close search"
          onClick={() => {
            close();
          }}
        >
          <X size={16} />
        </button>
      </div>
      {showing && (
        <div className="search-results" id={`${id}-list`} role="listbox">
          {library.length > 0 && (
            <div role="group" aria-labelledby={`${id}-lib`}>
              <p className="search-group" id={`${id}-lib`} role="presentation">
                Your library
              </p>
              {library.map((s, i) => (
                <div
                  key={s.id}
                  id={option(i)}
                  role="option"
                  aria-selected={active === i}
                  className={`search-result ${active === i ? "active" : ""}`}
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => pick(i)}
                  onPointerEnter={() => setActive(i)}
                >
                  <span>
                    <strong>{s.title}</strong>
                    <small>{s.artist || "Your original"}</small>
                  </span>
                  {s.favorite && (
                    <Heart
                      size={14}
                      fill="currentColor"
                      aria-label="In your setlist"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          {catalog.length > 0 && (
            <div role="group" aria-labelledby={`${id}-cat`}>
              <p className="search-group" id={`${id}-cat`} role="presentation">
                Discover
                {catalogAll.length > LIMIT &&
                  ` · ${LIMIT} of ${catalogAll.length}, type more to narrow`}
              </p>
              {catalog.map((e, j) => {
                const i = library.length + j;
                return (
                  <div
                    key={e.id}
                    id={option(i)}
                    role="option"
                    aria-selected={active === i}
                    className={`search-result ${active === i ? "active" : ""}`}
                    onPointerDown={(ev) => ev.preventDefault()}
                    onClick={() => pick(i)}
                    onPointerEnter={() => setActive(i)}
                  >
                    <span>
                      <strong>{e.title}</strong>
                      <small>
                        {e.artist} · {e.genre}
                      </small>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          {!results.length && (
            <p className="search-empty">No songs match “{query.trim()}”.</p>
          )}
        </div>
      )}
    </div>
  );
}
