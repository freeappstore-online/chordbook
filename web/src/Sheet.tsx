import {
  BAR_LINE,
  leadIn,
  VOICINGS,
  bars,
  chordTimeline,
  chordSymbol,
  meterOf,
  parseLine,
  transpose,
  ticksPerPulse,
  countingPulse,
} from "./music";
import type { ReactNode } from "react";
export function ChordDiagram({
  chord,
  active = false,
}: {
  chord: string;
  active?: boolean;
}) {
  const frets = VOICINGS[chordSymbol(chord).name];
  return (
    <div className={`diagram ${active ? "active" : ""}`}>
      <strong>{chord}</strong>
      {frets ? (
        <svg
          viewBox="0 0 66 78"
          role="img"
          aria-label={`${chord} guitar fingering low E to high E: ${frets.map((f) => (f < 0 ? "muted" : f === 0 ? "open" : f)).join(", ")}`}
        >
          {[0, 1, 2, 3, 4].map((f) => (
            <line
              key={"f" + f}
              x1="8"
              x2="58"
              y1={20 + f * 12}
              y2={20 + f * 12}
              stroke="currentColor"
              strokeWidth={f === 0 ? 2 : 0.6}
            />
          ))}
          {frets.map((f, i) => (
            <g key={i}>
              <line
                x1={8 + i * 10}
                x2={8 + i * 10}
                y1="20"
                y2="68"
                stroke="currentColor"
                strokeWidth="0.6"
              />
              {f <= 0 ? (
                <text
                  x={8 + i * 10}
                  y="12"
                  textAnchor="middle"
                  fontSize="10"
                  fill="currentColor"
                >
                  {f < 0 ? "×" : "○"}
                </text>
              ) : (
                <circle
                  cx={8 + i * 10}
                  cy={14 + f * 12}
                  r="3.8"
                  fill="currentColor"
                />
              )}
            </g>
          ))}
        </svg>
      ) : (
        <span className="no-voicing">
          Custom
          <br />
          voicing
        </span>
      )}
    </div>
  );
}
const URL_RE = /(https?:\/\/[^\s<>]*[^\s<>.,;:!?)'"])/;
export function Sheet({
  body,
  shift = 0,
  flats = false,
  active = -1,
  beat = -1,
  downbeat = false,
  cueOnly = false,
  hideComments = false,
  onSeek,
  pulse: preferredPulse,
  selectionMode = false,
  lyricEditor,
}: {
  body: string;
  shift?: number;
  flats?: boolean;
  // Index of the chord being played, counted in sheet order.
  active?: number;
  beat?: number;
  // This beat starts a bar, so the active chord pulses harder.
  downbeat?: boolean;
  cueOnly?: boolean;
  // Reader shows explanatory ChordPro comments in Song information instead.
  hideComments?: boolean;
  // Chords, words and bars play from that chord occurrence in sheet order.
  onSeek?: (index: number) => void;
  pulse?: number;
  // AI review selects an occurrence for correction; reader taps still play.
  selectionMode?: boolean;
  lyricEditor?: { occurrence: number; content: ReactNode };
}) {
  const timeline = chordTimeline(body);
  const pulse = preferredPulse === undefined ? ticksPerPulse(body, timeline) : countingPulse(body, preferredPulse, timeline);
  let index = -1,
    elapsed = 0,
    meterLabel = "";
  const chord = (name: string, key: number, inBar = false) => {
    const at = ++index;
    const on = at === active;
    const duration = timeline[index]?.beats ?? 1;
    const dots = duration / pulse;
    const filled = Math.max(0, Math.min(dots, Math.floor((beat - elapsed) / pulse) + 1));
    elapsed += duration;
    const shown = transpose(name, shift, flats);
    const symbol = chordSymbol(shown);
    const className = `chord-name ${inBar ? "in-bar" : ""} ${on ? "active" : ""} ${on && downbeat ? "downbeat" : ""} ${symbol.optional ? "optional" : ""}`;
    // Remounted on each beat so the pulse animation replays.
    const k = on ? `b${Math.floor(beat / pulse)}` : key;
    const content = <>
      <span>{shown}</span>
      <span className="chord-beats" aria-hidden="true">
        {Array.from({ length: dots }, (_, n) => (
          <i key={n} className={n < filled ? "filled" : ""} />
        ))}
      </span>
    </>;
    return onSeek ? (
      <button
        type="button"
        key={k}
        className={className}
        aria-label={selectionMode ? `Edit lyrics at ${symbol.name} chord ${at + 1}` : `Play from ${symbol.name} chord${symbol.optional ? ", optional" : ""}`}
        title={symbol.optional ? "Optional: keep the preceding chord for these beats if you leave this change out." : undefined}
        onClick={(e) => {
          e.stopPropagation();
          onSeek(at);
        }}
      >
        {content}
      </button>
    ) : (
      <span key={k} className={className}>
        {content}
      </span>
    );
  };
  return (
    <div className="sheet-lines">
      {body.split("\n").map((line, i) => {
        if (hideComments && /^\{(?:comment|c)(?::|\s).*\}\s*$/i.test(line.trim())) return null;
        const section = line.match(
          /^\{(?:section|comment|c|start_of_chorus|soc|start_of_verse|sov):?\s*(.*?)\}$/i,
        );
        if (section) {
          // Tapping a section's name plays from its first chord.
          const from = index + 1;
          const name = section[1] || "Chorus";
          return (
            <h3 className="sheet-section" key={i}>
              {onSeek ? (
                <button
                  type="button"
                  className="section-seek"
                  aria-label={selectionMode ? `Edit lyrics in ${name}` : `Play from ${name}`}
                  onClick={() => onSeek(from)}
                >
                  {name}
                </button>
              ) : (
                name
              )}
            </h3>
          );
        }
        if (/^\{(?:end_of_chorus|eoc|end_of_verse|eov)\}$/.test(line))
          return null;
        // A change from the meter in force shows like a heading.
        const meter = meterOf(line);
        if (meter) {
          const changed = meterLabel && meter.label !== meterLabel;
          meterLabel = meter.label;
          return changed ? (
            <h3 className="sheet-section" key={i}>
              {meter.label}
            </h3>
          ) : null;
        }
        if (/^\{(?:time|beats|pickup|pulse|key|tempo|capo|title|artist)\s*:/i.test(line.trim()))
          return null;
        // A chart cue: the first words of a section, ending in "…".
        if (/…\s*$/.test(line) && !line.includes("["))
          return (
            <p className="sheet-cue" key={i}>
              {line}
            </p>
          );
        if (BAR_LINE.test(line)) {
          // Read now: `index` has moved past this row by the time of a tap.
          const first = index + 1;
          const lead = leadIn(line);
          return (
            <div className="bar-line" key={i}>
              {lead && (
                <span
                  className="bar-lead"
                  onClick={onSeek && (() => onSeek(first))}
                >
                  {lead}
                </span>
              )}
              {bars(line).map(({ chords, words }, j) => {
                const from = index + 1;
                return (
                  <span
                    className="bar"
                    key={j}
                    onClick={onSeek && (() => onSeek(from))}
                  >
                    {chords.map((c, k) => {
                      const at = index + 1;
                      return <span className="bar-beat" key={k} onClick={onSeek && ((e) => { e.stopPropagation(); onSeek(at); })}>
                        {chord(c, k, true)}
                        {lyricEditor?.occurrence === at ? lyricEditor.content : words[k] && (
                          <span className="bar-word" title={words[k] === "—" ? (cueOnly ? "Continue chord; no new word cue" : "Hold previous syllable") : undefined}>{words[k]}</span>
                        )}
                      </span>;
                    })}
                  </span>
                );
              })}
            </div>
          );
        }
        if (!line.trim()) return <div className="sheet-space" key={i} />;
        return (
          <div className="lyric-line" key={i}>
            {parseLine(line).map((p, j) => {
              const name = p.chord && chord(p.chord, -1);
              // A word plays from the chord sounding on it: the last one before.
              const from = Math.max(index, 0);
              const editing = lyricEditor?.occurrence === index;
              return (
                <span className="lyric-piece" key={j}>
                  {name}
                  <span
                    className="lyric-text"
                    title={p.text.trim() === "—" ? "Hold previous word" : undefined}
                    onClick={onSeek && (() => onSeek(from))}
                  >
                    {editing ? p.chord ? lyricEditor.content : null : p.text
                      ? p.text.split(URL_RE).map((part, k) =>
                          k % 2 ? (
                            <a
                              key={k}
                              href={part}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {part}
                            </a>
                          ) : (
                            part
                          ),
                        )
                      : " "}
                  </span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
