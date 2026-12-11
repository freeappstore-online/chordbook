import { sourceWords } from "../source-positions";

// Test helper: turns occurrence-text placements into the reply the AI now
// gives (#96): a source text and, per occurrence, positions into it.
export function positional(placements: readonly { id: number; text: string }[]) {
  const source = placements.map(item => item.text).join("");
  const words = sourceWords(source);
  const position = (at: number) => {
    const index = words.findIndex(word => word.end > at);
    if (index < 0) return words.length;
    return at > words[index].start ? `${index}+${at - words[index].start}` : index;
  };
  let at = 0;
  return {
    source,
    placements: placements.map(({ id, text }) => {
      const start = at;
      at += text.length;
      return /\S/.test(text) ? { id, from: position(start), to: position(at) } : { id };
    }),
  };
}

export const aiReply = (data: unknown) => ({ stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(data) }] });

// What Save in the AI import keeps for a chart result: the personal copy with
// the parsed body on the selected arrangement's key and tempo.
export const savedImport = <T extends object>(song: T, body: string, chart: { key: string; bpm: number }) =>
  ({ ...song, kind: "original" as const, body, key: chart.key, bpm: chart.bpm });
