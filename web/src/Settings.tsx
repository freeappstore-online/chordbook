import { useState, type ReactNode } from "react";
import { ArrowLeft, Minus, Plus, X } from "lucide-react";
import { transpose, type Song } from "./music";

export interface ReaderPrefs {
  size: number;
  flats: boolean;
  wake: boolean;
  // Sound each chord's bass note, and a click on every beat, while playing.
  bass: boolean;
  metronome: boolean;
}
export const DEFAULT_PREFS: ReaderPrefs = {
  size: 19,
  flats: false,
  wake: false,
  bass: false,
  metronome: false,
};
// Settings saved before an option existed lack it; App fills in the default.
export function validPrefs(value: unknown): value is Partial<ReaderPrefs> {
  const p = value as Partial<ReaderPrefs> | null;
  const flag = (v: unknown) => v === undefined || typeof v === "boolean";
  return (
    !!p &&
    Number.isInteger(p.size) &&
    p.size! >= 14 &&
    p.size! <= 34 &&
    flag(p.flats) &&
    flag(p.wake) &&
    flag(p.bass) &&
    flag(p.metronome)
  );
}

// Song text size presets in px, smallest to largest.
const TEXT_SIZES = [
  [14, "XS"],
  [16, "S"],
  [19, "M"],
  [22, "L"],
  [26, "XL"],
  [30, "2XL"],
  [34, "3XL"],
] as const;

const STEP =
  "flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm border border-line bg-transparent font-semibold text-ink disabled:opacity-40";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4 rounded border border-line bg-panel p-5">
      <div className="mb-3 text-[0.9rem] font-bold text-ink [overflow-wrap:anywhere]">
        {title}
      </div>
      {children}
    </div>
  );
}
function Label({ children }: { children: ReactNode }) {
  return (
    <div className="mb-[0.35rem] text-[0.75rem] font-semibold text-muted">
      {children}
    </div>
  );
}

// Song and display controls, shown above the account sections on /settings.
export default function Settings({
  song,
  shift,
  setShift,
  update,
  labels,
  prefs,
  setPrefs,
  back,
  desktopAccessRef,
}: {
  song?: Song;
  shift: number;
  setShift: (shift: number) => void;
  update: (s: Song) => boolean;
  labels: string[];
  prefs: ReaderPrefs;
  setPrefs: (p: ReaderPrefs) => void;
  back: () => void;
  desktopAccessRef?: (element: HTMLDivElement | null) => void;
}) {
  // Older saved sizes may sit between presets: select the closest one.
  const nearestSize = TEXT_SIZES.reduce(
    (a, [px]) =>
      Math.abs(px - prefs.size) < Math.abs(a - prefs.size) ? px : a,
    TEXT_SIZES[0][0] as number,
  );
  const [newLabel, setNewLabel] = useState("");
  const songLabels = song?.labels ?? [];
  const addLabel = () => {
    const l = newLabel.trim().slice(0, 40);
    if (!song || !l || songLabels.length >= 20) return;
    if (!songLabels.some((x) => x.toLowerCase() === l.toLowerCase()))
      update({ ...song, labels: [...songLabels, l] });
    setNewLabel("");
  };
  return (
    <div className="m-[0_auto] w-full max-w-120 p-[1rem_1rem_0]">
      <button
        type="button"
        onClick={back}
        className="mb-4 flex min-h-[44px] cursor-pointer items-center gap-2 border-0 bg-transparent font-semibold text-accent"
      >
        <ArrowLeft size={18} /> Back to songs
      </button>
      {song && (
        <Section title={song.title}>
          <Label>Transpose</Label>
          <div className="mb-4 flex items-center gap-2">
            <button
              type="button"
              className={STEP}
              aria-label="Transpose down"
              onClick={() => setShift((shift - 1) % 12)}
            >
              <Minus size={16} />
            </button>
            <strong
              className="min-w-[3rem] text-center text-ink"
              data-testid="song-key"
            >
              {transpose(song.key, shift, prefs.flats)}
            </strong>
            <button
              type="button"
              className={STEP}
              aria-label="Transpose up"
              onClick={() => setShift((shift + 1) % 12)}
            >
              <Plus size={16} />
            </button>
          </div>
          <label
            className="mb-[0.35rem] block text-[0.75rem] font-semibold text-muted"
            htmlFor="capo"
          >
            Capo
          </label>
          <select
            id="capo"
            className="min-h-[44px] rounded-sm border border-line bg-transparent px-3 text-ink"
            value={song.capo}
            onChange={(e) => update({ ...song, capo: +e.target.value })}
          >
            {Array.from({ length: 13 }, (_, i) => (
              <option key={i} value={i}>
                {i === 0 ? "No capo" : `Fret ${i}`}
              </option>
            ))}
          </select>
          <div className="mt-4">
            <Label>Labels</Label>
          </div>
          <div className="mb-2 flex flex-wrap gap-2">
            {songLabels.map((l) => (
              <span
                key={l}
                className="flex items-center gap-1 rounded-sm border border-line pl-2 text-[0.85rem] text-ink"
              >
                {l}
                <button
                  type="button"
                  aria-label={`Remove label ${l}`}
                  className="flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center border-0 bg-transparent text-muted"
                  onClick={() =>
                    update({
                      ...song,
                      labels: songLabels.filter((x) => x !== l),
                    })
                  }
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {!songLabels.length && (
              <span className="text-[0.85rem] text-muted">No labels yet</span>
            )}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              addLabel();
            }}
          >
            <label className="sr-only" htmlFor="new-label">
              New label
            </label>
            <input
              id="new-label"
              list="label-suggestions"
              maxLength={40}
              placeholder="Add a label, e.g. Campfire"
              className="min-h-[44px] min-w-0 flex-1 rounded-sm border border-line bg-transparent px-3 text-ink"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
            />
            <datalist id="label-suggestions">
              {labels
                .filter((l) => !songLabels.includes(l))
                .map((l) => (
                  <option key={l} value={l} />
                ))}
            </datalist>
            <button
              type="submit"
              className={STEP}
              aria-label="Add label"
              disabled={!newLabel.trim() || songLabels.length >= 20}
            >
              <Plus size={16} />
            </button>
          </form>
        </Section>
      )}
      <div ref={desktopAccessRef} />
      <Section title="Song view">
        <fieldset className="mb-4">
          <legend className="mb-[0.35rem] text-[0.75rem] font-semibold text-muted">
            Song text size
          </legend>
          <div className="grid grid-cols-7 gap-1">
            {TEXT_SIZES.map(([px, label]) => (
              <label
                key={px}
                className="flex min-h-[52px] min-w-0 cursor-pointer flex-col items-center justify-end rounded-sm border border-line pb-1 text-ink has-[:checked]:border-[var(--cb-orange)] has-[:checked]:bg-[var(--cb-orange)] has-[:checked]:text-[var(--paper)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--cb-orange)]"
              >
                <input
                  type="radio"
                  name="song-text-size"
                  className="sr-only"
                  aria-label={`${label}, ${px} pixels`}
                  checked={px === nearestSize}
                  onChange={() => setPrefs({ ...prefs, size: px })}
                />
                <span
                  aria-hidden="true"
                  className="font-serif leading-none"
                  style={{ fontSize: `${Math.round(px * 0.85)}px` }}
                >
                  A
                </span>
                <span className="text-[0.65rem] font-semibold">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {(
          [
            ["bass", "Play the bass note of each chord"],
            ["metronome", "Metronome click on every beat"],
            ["flats", "Prefer flats (♭)"],
            ["wake", "Keep screen awake"],
          ] as const
        ).map(([key, label]) => (
          <label
            key={key}
            className="flex min-h-[44px] items-center gap-2 text-[0.9rem] text-ink"
          >
            <input
              type="checkbox"
              className="accent-accent"
              checked={prefs[key]}
              onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
      </Section>
    </div>
  );
}
