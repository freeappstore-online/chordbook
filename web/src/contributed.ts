import type { Chart } from "./charts";

// Chord charts people contributed (docs/chord-chart.md), one file per song,
// written by the "Contributed chord charts" workflow once an admin approves.
export interface ContributedChart extends Chart { genre: string }
export const CONTRIBUTED: ContributedChart[] = Object.values(
  import.meta.glob<ContributedChart>("./contributed/*.json", { eager: true, import: "default" }),
);
