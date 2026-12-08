import { readFileSync, writeFileSync } from 'node:fs';
import { expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Sheet } from '../src/Sheet';
vi.mock('../src/App', () => ({ fas: {} }));
import { buildTask } from '../src/agent';
import { catalogBySlug, catalogSong } from '../src/catalog';
import { beatLesson } from '../src/beat-lessons';
import { chartContext } from '../src/chart-context';
import { inlineWordCues, startsWithWordCue } from '../src/lyric-placement';
import { parseArrangementSong } from '../src/ai';
import { applyLookup } from '../src/lookup-state';
import { chordTimeline, ticksPerPulse, toChordPro, fromChordPro, parseLine } from '../src/music';

const slugs = ['the-beatles-let-it-be', 'leonard-cohen-hallelujah', 'the-beatles-hey-jude'];
const requests = slugs.map(slug => {
  const saved = catalogSong(catalogBySlug(slug)!);
  const lesson = beatLesson(saved, slug);
  const selected = lesson?.song ?? saved;
  const chart = chartContext(selected, Boolean(lesson), lesson?.wordCues, lesson ? lesson.cueOnly : selected.kind === "chart", lesson?.onsetAnchors)!;
  return { slug, saved, selected, chart, version: lesson?.version, task: buildTask(saved, chart.body, chart.lyricFormat, chart.cueOnly) };
});
const clock = (body: string) => {
  let position = 0;
  return chordTimeline(body).map(({ chord, beats, meter, barBeat, first }) => {
    const at = barBeat ?? (first ? 0 : position);
    position = (at + beats) % Number(meter.split('/')[0]);
    return { chord, beats, meter, barBeat: at };
  });
};
const metrics = (body: string, bpm: number) => {
  const events = chordTimeline(body), pulse = ticksPerPulse(body);
  const lines = body.split('\n').filter(line => line.trim() && !line.trim().startsWith('{'));
  const lyricLines = lines.map(line => parseLine(line).map(piece => piece.text).join('').replace(/\|/g, '').trim()).filter(line => /[a-z]/i.test(line));
  let at = 0;
  const sections = body.split('\n').flatMap(line => {
    const match = line.match(/^\s*\{section:\s*([^}]+)\}\s*$/i);
    const result = match ? [{ name: match[1], at }] : [];
    if (!line.trim().startsWith('{')) at += [...line.matchAll(/\[[^\]]+\]/g)].length;
    return result;
  });
  return { sections, occurrences: events.length, ticks: events.reduce((sum, event) => sum + event.beats, 0), pulse, displayedBpm: bpm / pulse, dotCounts: events.map(event => event.beats / pulse), lyricLines: lyricLines.length, adjacentRepeatedLyricLines: lyricLines.filter((line, i) => i > 0 && line === lyricLines[i - 1]).length, leftoverCueEllipses: (body.match(/…/g) ?? []).length, placeholderDashes: (lines.join('\n').match(/—/g) ?? []).length, sungPlaceholderDashes: (lyricLines.join('\n').match(/—/g) ?? []).length, commentPlaceholderDashes: (body.split('\n').filter(line => line.trim().startsWith('{')).join('\n').match(/—/g) ?? []).length, oneWordLines: lyricLines.filter(line => line.split(/\s+/).length === 1).length, wordsPerLine: lyricLines.map(line => line.split(/\s+/).length), clock: clock(body) };
};
// Render the production sheet at every displayed beat. Keep fetched text only
// in memory; report counts, never its markup or lyric strings.
const verifyDots = (body: string) => {
  const timeline = chordTimeline(body), pulse = ticksPerPulse(body);
  let elapsed = 0, checks = 0;
  for (const [active, event] of timeline.entries()) {
    for (let offset = 0; offset < event.beats; offset += pulse) {
      const markup = renderToStaticMarkup(createElement(Sheet, { body, active, beat: elapsed + offset, hideComments: true }));
      const boxes = [...markup.matchAll(/<span class="chord-beats"[^>]*>(.*?)<\/span>/g)];
      expect(boxes.length).toBe(timeline.length);
      expect((boxes[active][1].match(/<i/g) ?? []).length).toBe(event.beats / pulse);
      expect((boxes[active][1].match(/class="filled"/g) ?? []).length).toBe(offset / pulse + 1);
      checks++;
    }
    elapsed += event.beats;
  }
  return checks;
};
// Compare phrase cues from the bundled chart without copying fetched words
// into the report. A source page may combine several of these phrases per row.
const cueAlignment = (chart: string, body: string) => {
  const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  let position = 0, pending = "";
  const anchors: { at: number; cue: string }[] = [];
  for (const line of chart.split('\n')) {
    if (line.trim().startsWith('{')) continue;
    const count = [...line.matchAll(/\[[^\]]+\]/g)].length;
    if (!count) {
      if (/…\s*$/.test(line)) pending = line.replace(/…\s*$/, '').trim();
      continue;
    }
    const prefix = line.slice(0, line.indexOf('[')).replace(/\|/g, '').trim();
    const cue = /…\s*$/.test(prefix) ? prefix.replace(/…\s*$/, '').trim() : pending;
    if (cue) anchors.push({ at: position, cue });
    pending = '';
    position += count;
  }
  const phrases = body.split('\n').filter(line => !line.trim().startsWith('{')).flatMap(line =>
    [...line.matchAll(/\[[^\]]+\]/g)].map((match, index) =>
      normalize(line.slice(index === 0 ? 0 : match.index).replace(/\[[^\]]+\]/g, ''))));
  const checked = anchors.map(({ at, cue }) => ({ at, cue, matched: phrases[at]?.startsWith(normalize(cue)) ?? false }));
  return { checked: checked.length, matched: checked.filter(item => item.matched).length, mismatches: checked.filter(item => !item.matched) };
};
const inlineCueAlignment = (chart: string, body: string, ids?: readonly number[]) => {
  const phrases = body.split('\n').filter(line => !line.trim().startsWith('{')).flatMap(line =>
    [...line.matchAll(/\[[^\]]+\]/g)].map(match => line.slice(match.index! + match[0].length).replace(/\[[^\]]+\]/g, '').replace(/\|/g, '')));
  const checked = inlineWordCues(chart).filter(({ id }) => !ids || ids.includes(id)).map(({ id, cue }) => ({ at: id, cue, matched: startsWithWordCue(phrases[id] ?? '', cue) }));
  return { checked: checked.length, matched: checked.filter(item => item.matched).length, mismatches: checked.filter(item => !item.matched) };
};
const requestPath = process.env.CHORDBOOK_QUALITY_REQUESTS;
const resultPath = process.env.CHORDBOOK_QUALITY_RESULTS;
const reportPath = process.env.CHORDBOOK_QUALITY_REPORT;
it.skipIf(!requestPath && !resultPath)('exports exact production requests and evaluates live output without logging lyrics', () => {
  if (requestPath) writeFileSync(requestPath, JSON.stringify(requests, null, 2));
  if (!resultPath) return;
  if (!reportPath) throw new Error('Set CHORDBOOK_QUALITY_REPORT to a temporary JSON path.');
  let inputs: Record<string, any>;
  try { inputs = JSON.parse(readFileSync(resultPath, 'utf8')); }
  catch { throw new Error('The temporary result file is not readable JSON.'); }
  const report = requests.map(request => {
    const input = inputs[request.slug];
    if (!input) return { slug: request.slug, missing: true };
    if (input.status && input.status !== 'completed') return {
      slug: request.slug, musicAccepted: false, taskStatus: input.status,
      taskError: input.error, taskReason: input.reason,
      source: metrics(request.chart.body, request.chart.bpm),
    };
    const result = input.result ?? input;
    try {
      const clean = parseArrangementSong(result, request.chart.body, process.env.CHORDBOOK_QUALITY_LEGACY ? undefined : request.chart.lyricFormat, request.chart.wordCues, request.chart.cueOnly, request.chart.onsetAnchors);
      const applied = applyLookup(request.saved, { song: clean, chart: request.chart, sources: input.sources ?? [] });
      const imported = fromChordPro(toChordPro(applied));
      expect(JSON.stringify(clock(clean.body)) === JSON.stringify(clock(request.chart.body))).toBe(true);
      expect(applied.key).toBe(request.chart.key);
      expect(applied.bpm).toBe(request.chart.bpm);
      expect(applied.capo).toBe(request.saved.capo);
      expect(imported.key).toBe(applied.key);
      expect(imported.bpm).toBe(applied.bpm);
      expect(imported.capo).toBe(applied.capo);
      expect(JSON.stringify(clock(imported.body)) === JSON.stringify(clock(request.chart.body))).toBe(true);
      expect(ticksPerPulse(imported.body)).toBe(ticksPerPulse(request.chart.body));
      return { slug: request.slug, musicAccepted: true, sourceReviewRequired: true, inlineCueAlignment: request.chart.wordCues || request.chart.onsetAnchors ? inlineCueAlignment(request.chart.body, applied.body, request.chart.wordCues ? undefined : request.chart.onsetAnchors) : undefined, renderedBeatChecks: verifyDots(applied.body), cueAlignment: cueAlignment(request.chart.body, applied.body), source: metrics(request.chart.body, request.chart.bpm), output: metrics(applied.body, applied.bpm), imported: metrics(imported.body, imported.bpm) };
    } catch (error) {
      const actual = typeof result?.body === 'string' ? result.body : '';
      return { slug: request.slug, musicAccepted: false, error: error instanceof Error ? error.message : String(error), source: metrics(request.chart.body, request.chart.bpm), output: metrics(actual, request.chart.bpm) };
    }
  });
  writeFileSync(reportPath, JSON.stringify(report, null, 2));
  expect(report.filter(entry => !entry.missing).every(entry => entry.musicAccepted)).toBe(true);
}, 60000);
