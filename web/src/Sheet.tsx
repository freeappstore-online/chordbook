import { VOICINGS, parseLine, transpose } from "./music";
export function ChordDiagram({
  chord,
  active = false,
}: {
  chord: string;
  active?: boolean;
}) {
  const frets = VOICINGS[chord];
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
export const BEATS_PER_CHORD = 4;
const URL_RE = /(https?:\/\/[^\s<>]*[^\s<>.,;:!?)'"])/;
export function Sheet({
  body,
  shift = 0,
  flats = false,
  active = -1,
  beat = -1,
}: {
  body: string;
  shift?: number;
  flats?: boolean;
  // Index of the chord being played, counted in sheet order.
  active?: number;
  beat?: number;
}) {
  let index = -1;
  return (
    <div className="sheet-lines">
      {body.split("\n").map((line, i) => {
        const section = line.match(
          /^\{(?:section|comment|c|start_of_chorus|soc|start_of_verse|sov):?\s*(.*?)\}$/i,
        );
        if (section)
          return (
            <h3 className="sheet-section" key={i}>
              {section[1] || "Chorus"}
            </h3>
          );
        if (/^\{(?:end_of_chorus|eoc|end_of_verse|eov)\}$/.test(line))
          return null;
        if (!line.trim()) return <div className="sheet-space" key={i} />;
        return (
          <div className="lyric-line" key={i}>
            {parseLine(line).map((p, j) => {
              const on = p.chord !== "" && ++index === active;
              return (
                <span className="lyric-piece" key={j}>
                  {p.chord && (
                    <span
                      // Remounted on each beat so the pulse animation replays.
                      key={on ? beat : "chord"}
                      className={`chord-name ${on ? "active" : ""} ${on && beat % BEATS_PER_CHORD === 0 ? "downbeat" : ""}`}
                    >
                      {transpose(p.chord, shift, flats)}
                    </span>
                  )}
                  <span className="lyric-text">
                    {p.text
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
