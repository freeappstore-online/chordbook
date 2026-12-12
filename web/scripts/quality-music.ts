import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Sheet } from '../src/Sheet';
import { parseArrangementSong } from '../src/ai';
import type { ChartContext } from '../src/chart-context';
import { savedImport } from '../src/fixtures/positions';
import { fromChordPro, toChordPro } from '../src/chordpro';
import type { Song } from '../src/song';
import { chordTimeline, parseLine, ticksPerPulse } from '../src/timeline';

export type CheckState = 'pass' | 'fail' | 'not_observed' | 'not_reviewed';
export interface Stage { state: CheckState; reason?: string }
export interface GoldReview {
  revision: string;
  // Reviewed text is input evidence only. Never copy it into a report.
  onsets: { id: number; text: string }[];
}
export interface MusicCase { saved: Song; chart: ChartContext; gold?: GoldReview }
export const stage = (state: CheckState, reason?: string): Stage => ({ state, ...(reason ? { reason } : {}) });
export const clock = (body: string) => {
  let position = 0;
  return chordTimeline(body).map(({ chord, beats, meter, barBeat, first }) => {
    const at = barBeat ?? (first ? 0 : position);
    position = (at + beats) % Number(meter.split('/')[0]);
    return { chord, beats, meter, barBeat: at };
  });
};
const equal = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const normalized = (text: string) => text.toLocaleLowerCase('en').replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// Numeric/structural only: section headings, chords and text never enter a report.
export function musicMetrics(body: string, bpm: number) {
  const events = chordTimeline(body), pulse = ticksPerPulse(body);
  const lines = body.split('\n').filter(line => line.trim() && !line.trim().startsWith('{'));
  const lyrics = lines.map(line => parseLine(line).map(piece => piece.text).join('').replace(/\|/g, '').trim()).filter(line => /[a-z]/i.test(line));
  return {
    occurrences: events.length, ticks: events.reduce((sum, event) => sum + event.beats, 0),
    pulse, displayedBpm: bpm / pulse, dotCounts: events.map(event => event.beats / pulse),
    lyricLines: lyrics.length, oneWordLines: lyrics.filter(line => line.split(/\s+/).length === 1).length,
    adjacentRepeatedLyricLines: lyrics.filter((line, i) => i > 0 && line === lyrics[i - 1]).length,
  };
}
export interface MusicReport {
  stages: Record<'arrangement' | 'timing' | 'dots' | 'transformation' | 'roundTrip' | 'alignment' | 'sourceFidelity', Stage>;
  source: ReturnType<typeof musicMetrics>;
  output?: ReturnType<typeof musicMetrics>;
  musicAccepted: boolean;
  renderedBeatChecks?: number;
  alignment?: { checked: number; matched: number; mismatchIds: number[]; omittedMismatches: number };
}

function verifyDots(body: string): number {
  const timeline = chordTimeline(body), pulse = ticksPerPulse(body);
  let elapsed = 0, checks = 0;
  for (const [active, event] of timeline.entries()) {
    for (let offset = 0; offset < event.beats; offset += pulse) {
      const markup = renderToStaticMarkup(createElement(Sheet, { body, active, beat: elapsed + offset, hideComments: true }));
      const boxes = [...markup.matchAll(/<span class="chord-beats"[^>]*>(.*?)<\/span>/g)];
      if (boxes.length !== timeline.length ||
          (boxes[active][1].match(/<i/g) ?? []).length !== event.beats / pulse ||
          (boxes[active][1].match(/class="filled"/g) ?? []).length !== offset / pulse + 1) throw new Error('dot_check');
      checks++;
    }
    elapsed += event.beats;
  }
  return checks;
}

export function evaluateMusic(input: unknown, source: MusicCase): MusicReport {
  const stages = {
    arrangement: stage('not_observed'), timing: stage('not_observed'), dots: stage('not_observed'),
    transformation: stage('not_observed'), roundTrip: stage('not_observed'),
    alignment: stage('not_reviewed'), sourceFidelity: stage('not_reviewed'),
  };
  let clean;
  try {
    clean = parseArrangementSong(input, source.chart.body, source.chart.lyricFormat,
      source.chart.wordCues, source.chart.cueOnly, source.chart.onsetAnchors);
    stages.arrangement = stage('pass');
  } catch (error) {
    // Never report parser prose: it may contain a provider's text or a lyric fragment.
    const kind = error && typeof error === 'object' && 'kind' in error ? error.kind : null;
    stages.arrangement = stage('fail', kind === 'timing' ? 'arrangement_rejected' : 'invalid_result');
    return { stages, source: musicMetrics(source.chart.body, source.chart.bpm), musicAccepted: false };
  }
  stages.timing = equal(clock(clean.body), clock(source.chart.body)) ? stage('pass') : stage('fail', 'clock_changed');
  const applied = savedImport(source.saved, clean.body, source.chart);
  stages.transformation = applied.key === source.chart.key && applied.bpm === source.chart.bpm && applied.capo === source.saved.capo
    ? stage('pass') : stage('fail', 'settings_changed');
  try {
    const imported = fromChordPro(toChordPro(applied));
    stages.roundTrip = equal(clock(imported.body), clock(source.chart.body)) &&
      imported.key === applied.key && imported.bpm === applied.bpm && imported.capo === applied.capo &&
      ticksPerPulse(imported.body) === ticksPerPulse(source.chart.body)
      ? stage('pass') : stage('fail', 'round_trip_changed');
  } catch { stages.roundTrip = stage('fail', 'round_trip_failed'); }
  let renderedBeatChecks = 0;
  try { renderedBeatChecks = verifyDots(applied.body); stages.dots = stage('pass'); }
  catch { stages.dots = stage('fail', 'dot_check_failed'); }
  let alignment: { checked: number; matched: number; mismatchIds: number[]; omittedMismatches: number } | undefined;
  if (source.gold) {
    const fragments = applied.body.split('\n').filter(line => !line.trim().startsWith('{')).flatMap(line =>
      [...line.matchAll(/\[[^\]]+\]([^[]*)/g)].map(match => match[1].replace(/\|/g, '')));
    const mismatches = source.gold.onsets.filter(anchor => {
      const actual = normalized(fragments[anchor.id] ?? ''), expected = normalized(anchor.text);
      return !expected || actual !== expected && !actual.startsWith(`${expected} `);
    }).map(anchor => anchor.id);
    alignment = { checked: source.gold.onsets.length, matched: source.gold.onsets.length - mismatches.length,
      mismatchIds: mismatches.slice(0, 32), omittedMismatches: Math.max(0, mismatches.length - 32) };
    stages.alignment = mismatches.length ? stage('fail', 'reviewed_onset_mismatch') : stage('pass');
  }
  const musicAccepted = [stages.arrangement, stages.timing, stages.dots, stages.transformation, stages.roundTrip].every(s => s.state === 'pass');
  return { stages, musicAccepted, renderedBeatChecks, ...(alignment ? { alignment } : {}),
    source: musicMetrics(source.chart.body, source.chart.bpm), output: musicMetrics(applied.body, applied.bpm) };
}
