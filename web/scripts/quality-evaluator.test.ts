import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.mock('../src/App', () => ({ fas: {} }));
import { buildTask } from '../src/agent';
import { chartContext } from '../src/chart-context';
import { newSong } from '../src/music';
import { APPROVED_LET_IT_BE_SYNTHETIC } from '../src/fixtures/let-it-be-approved.synthetic';
import { runQualityCommand } from './quality-command';
import { compareResults, digest, evaluateObservation, freezeManifest, inspectResults, parseQualityJson, QUALITY_LIMITS,
  readManifest, readResults, type ExpectedOutcome, type Manifest, type Observation, type Results } from './quality-evaluator';

const temporary: string[] = [];
afterEach(() => { for (const dir of temporary.splice(0)) rmSync(dir, { recursive: true, force: true }); });
const temp = () => { const dir = mkdtempSync(join(tmpdir(), 'chordbook-quality-')); temporary.push(dir); return dir; };
const source = () => {
  const saved = { ...newSong(), id: 'synthetic', title: 'Synthetic', artist: 'Fixture', key: 'G', capo: 2, bpm: 168,
    body: '{time: 6/8}\n{pulse: 3}\n{pickup: 3}\n{beats: 3,6,3}\n[G]alpha [(D7)]beta [G]gamma' };
  const chart = chartContext(saved)!;
  return { saved, chart };
};
const manifest = (caseIds = ['fixture'], expected: ExpectedOutcome = 'success', reviewed = true) => {
  const s = source();
  return freezeManifest(caseIds.map(caseId => ({ ...s, caseId, revision: 'fixture-v1', protocol: s.chart.lyricFormat!,
    expected, provenance: 'synthetic', ...(reviewed ? { gold: { revision: 'review-v1', onsets: [
      { id: 0, text: 'alpha' }, { id: 1, text: 'beta' }, { id: 2, text: 'gamma' },
    ] } } : {}), task: buildTask(s.saved, s.chart.body, s.chart.lyricFormat) })));
};
const good = { title: 'Synthetic', placements: ['alpha', 'beta', 'gamma'].map((text, id) => ({ id, text })) };
const wrong = { title: 'Synthetic', placements: ['beta', 'alpha', 'gamma'].map((text, id) => ({ id, text })) };
function observation(m: Manifest, caseId = m.cases[0].caseId, result: unknown = good): Observation {
  const c = m.cases.find(c => c.caseId === caseId)!;
  return { caseId, revision: c.revision, chartId: c.chartId, protocol: c.protocol, task: { status: 'completed', result } };
}
function results(m: Manifest, observations = m.cases.map(c => observation(m, c.caseId)), runId = 'run-a'): Results {
  return { version: 1, manifestId: m.manifestId, run: { id: runId, kind: 'rescore' }, observations };
}

describe('frozen offline quality cases', () => {
  it('preserves pickup, compound-meter counts, optional chord and export timing through production checks', () => {
    const m = manifest();
    const report = inspectResults(m, readResults(results(m), readManifest(JSON.parse(JSON.stringify(m)))));
    expect(report.status).toBe('evaluated');
    expect(report.passed).toBe(true);
    expect(report.cases[0].musicAccepted).toBe(true);
    expect(report.cases[0].music?.source).toMatchObject({ occurrences: 3, ticks: 12, pulse: 3, dotCounts: [1, 2, 1], displayedBpm: 56 });
    expect(report.cases[0].music?.renderedBeatChecks).toBe(4);
    expect(report.cases[0].stages).toMatchObject({ roundTrip: { state: 'pass' }, alignment: { state: 'pass' },
      sourceFidelity: { state: 'not_reviewed' }, reportedSave: { state: 'not_observed' }, verifiedPersistence: { state: 'not_observed' } });
    expect(report.summary.reportedAlignedSavedImports).toEqual({ count: 0, denominator: 1 });
  });

  it('freezes the original chart and accepts different prompt revisions for the same case', () => {
    const before = manifest();
    const c = before.cases[0];
    const after = freezeManifest([{ ...c, task: { ...c.task, input: { ...c.task.input, formatRules: `${c.task.input.formatRules}\nSynthetic alternate instructions.` } } }]);
    expect(after.manifestId).not.toBe(before.manifestId);
    expect(after.cases[0].chartId).toBe(before.cases[0].chartId);
    const report = compareResults(before, results(before), after, results(after, undefined, 'run-b'));
    expect(report.status).toBe('comparison_passed');
    expect(report.baseline.cases[0].promptDigest).not.toBe(report.candidate.cases[0].promptDigest);
    expect(report.execution).toBeNull(); // rescoring is not a fresh generation trial
  });

  it('detects reviewed phrase misplacement even when every clock check passes', () => {
    const m = manifest();
    const r = evaluateObservation(m.cases[0], observation(m, 'fixture', wrong));
    expect(r.musicAccepted).toBe(true);
    expect(r.stages.timing.state).toBe('pass');
    expect(r.outcome).toBe('reviewed_onset_mismatch');
    expect(r.music?.alignment).toEqual({ checked: 3, matched: 1, mismatchIds: [0, 1], omittedMismatches: 0 });
    expect(evaluateObservation(manifest(['fixture'], 'success', false).cases[0], observation(m)).stages.alignment.state).toBe('not_reviewed');
  });

  it.each([
    null,
    { title: 'Synthetic' },
    { title: 'Synthetic', placements: [{ id: 0, text: 'alpha' }] },
    { title: 'Synthetic', placements: [{ id: 0, text: 'alpha' }, { id: 0, text: 'beta' }, { id: 2, text: 'gamma' }] },
    { title: 'Synthetic', placements: [{ id: 1, text: 'beta' }, { id: 0, text: 'alpha' }, { id: 2, text: 'gamma' }] },
  ])('rejects malformed or incompatible occurrences without exposing the input', result => {
    const m = manifest();
    expect(evaluateObservation(m.cases[0], observation(m, 'fixture', result)).stages.arrangement.state).toBe('fail');
  });

  it.each(['provider_content_filter', 'budget_time'] as const)('classifies expected %s while counting no successful import', error => {
    const m = manifest(['fixture'], error);
    const o = observation(m); o.task = { status: 'failed', error, reason: 'PRIVATE PROVIDER TEXT' };
    const report = inspectResults(m, results(m, [o]));
    expect(report.passed).toBe(true);
    expect(report.summary.musicAccepted).toEqual({ count: 0, denominator: 1 });
    expect(report.cases[0].stages.arrangement.state).toBe('not_observed');
    expect(JSON.stringify(report)).not.toContain('PRIVATE');
  });

  it.each([
    ['invalid_result', { placements: good.placements }],
    ['arrangement_rejected', { title: 'Synthetic', placements: [{ id: 0, text: 'alpha' }] }],
  ] as const)('classifies expected parser failure %s without counting an import', (expected, result) => {
    const m = manifest(['fixture'], expected);
    const report = inspectResults(m, results(m, [observation(m, 'fixture', result)]));
    expect(report.passed).toBe(true);
    expect(report.summary.musicAccepted.count).toBe(0);
  });

  it('keeps missing, pending, unreviewed and reported save distinct', () => {
    const m = manifest(['one', 'two']);
    expect(inspectResults(m, results(m, [])).passed).toBe(false);
    const pending = observation(m, 'one'); pending.task = { status: 'running' };
    const incomplete = inspectResults(m, results(m, [pending]));
    expect(incomplete.status).toBe('incomplete');
    expect(incomplete.summary.musicAccepted).toEqual({ count: 0, denominator: 2 });
    const saved = observation(m, 'one'); saved.app = { review: 'opened', save: 'saved' };
    const reported = evaluateObservation(m.cases[0], saved);
    expect(reported.reportedAlignedSavedImport).toBe(true);
    expect(evaluateObservation(manifest(['one'], 'success', false).cases[0], saved).reportedAlignedSavedImport).toBe(false);
    expect(reported.stages.verifiedPersistence.state).toBe('not_observed');
    saved.app.save = 'rejected';
    expect(evaluateObservation(m.cases[0], saved).outcome).toBe('save_rejected');
  });

  it('does not hide one regression behind another improvement or missing evidence', () => {
    const m = manifest(['one', 'two']);
    const before = results(m, [observation(m, 'one', wrong), observation(m, 'two')]);
    const after = results(m, [observation(m, 'two', wrong), observation(m, 'one')], 'run-b');
    const report = compareResults(m, before, m, after);
    expect(report.passed).toBe(false);
    expect(report.changes).toContainEqual({ caseId: 'one', regressions: [], improvements: ['alignment'] });
    expect(report.changes).toContainEqual({ caseId: 'two', regressions: ['alignment'], improvements: [] });
    expect(compareResults(m, before, m, results(m, [], 'run-b')).status).toBe('incomplete');
    const knownFailure = observation(m, 'one'); knownFailure.app = { save: 'rejected' };
    const lost = compareResults(m, results(m, [knownFailure, observation(m, 'two')]), m,
      results(m, undefined, 'run-b'));
    expect(lost.changes[0].regressions).toContain('reportedSave');
    const failures = results(m, [observation(m, 'one', wrong), observation(m, 'two', wrong)]);
    expect(compareResults(m, failures, m, { ...failures, run: { id: 'run-b', kind: 'rescore' } }).status).toBe('expected_outcome_failed');
  });

  it('requires matching chart, case, protocol and independent review identities; rejects duplicates', () => {
    const m = manifest();
    const changed = freezeManifest([{ ...m.cases[0], revision: 'fixture-v2' }]);
    expect(() => compareResults(m, results(m), changed, results(changed, undefined, 'run-b'))).toThrow('case_mismatch');
    expect(() => readResults(results(m, [observation(m), observation(m)]), m)).toThrow('duplicate_observation');
    expect(() => readResults({ ...results(m), manifestId: digest('another') }, m)).toThrow('invalid_results');
    const broken = structuredClone(m); broken.cases[0].chart.body += ' [C]';
    expect(() => readManifest(broken)).toThrow('invalid_manifest');
  });

  it.each([{ status: 200 }, { status: 'unknown' }, { status: 'failed', error: { private: 'text' } },
    { status: 'failed', reason: ['private text'] }])('rejects malformed task envelopes with a safe code', task => {
    const m = manifest();
    const input = { ...results(m), observations: [{ ...observation(m), task }] };
    expect(() => readResults(input, m)).toThrow('invalid_results');
  });

  it('retains unknown execution metadata and only compares available generation metrics', () => {
    const m = manifest();
    const a = results(m), b = results(m, undefined, 'run-b');
    a.run.kind = 'generation'; b.run.kind = 'generation';
    a.observations[0].durationMs = 12; b.observations[0].durationMs = 15;
    const report = compareResults(m, a, m, b);
    expect(report.execution).toEqual({ baselineDurationMs: 12, candidateDurationMs: 15, baselineCostMicros: null, candidateCostMicros: null });
    expect(report.candidate.run.model).toBeNull();
  });

  it('reuses approved synthetic text fragments without claiming full-source fidelity', () => {
    const fixture = APPROVED_LET_IT_BE_SYNTHETIC;
    // The existing approved-source suite covers its complete 144-box chart and reviewed mapping.
    // Reuse safe text here on the small synthetic clock instead of repeating its expensive full render.
    const m = manifest(['approved-fragments'], 'success', false);
    const placements = fixture.placements.slice(7, 10).map(({ text }, id) => ({ id, text }));
    const report = evaluateObservation(m.cases[0], observation(m, 'approved-fragments', { title: 'Synthetic', placements }));
    expect(report.musicAccepted).toBe(true);
    expect(report.music?.source).toMatchObject({ occurrences: 3, ticks: 12 });
    expect(report.stages.sourceFidelity.state).toBe('not_reviewed');
  });
});

describe('safe opt-in command', () => {
  it('runs a bound comparison, writes its regression report, and refuses an unbound comparison', () => {
    const dir = temp(), m = manifest(), frozen = join(dir, 'manifest.json'), a = join(dir, 'a.json'), b = join(dir, 'b.json'), reportPath = join(dir, 'report.json');
    writeFileSync(frozen, JSON.stringify(m));
    writeFileSync(a, JSON.stringify(results(m)));
    writeFileSync(b, JSON.stringify(results(m, [observation(m, 'fixture', wrong)], 'run-b')));
    const env = { CHORDBOOK_QUALITY_MODE: 'comparison', CHORDBOOK_QUALITY_MANIFEST: frozen,
      CHORDBOOK_QUALITY_BASELINE_MANIFEST: frozen, CHORDBOOK_QUALITY_BASELINE: a,
      CHORDBOOK_QUALITY_RESULTS: b, CHORDBOOK_QUALITY_REPORT: reportPath };
    expect(runQualityCommand(env, m).passed).toBe(false);
    expect(JSON.parse(readFileSync(reportPath, 'utf8')).status).toBe('regression');
    expect(runQualityCommand({ ...env, CHORDBOOK_QUALITY_BASELINE: undefined }, m).report)
      .toMatchObject({ status: 'invalid_input', reason: 'quality_configuration_required' });
  });

  it('exports requests and a verified manifest, then evaluates against that frozen manifest', () => {
    const dir = temp(), m = manifest();
    const requests = join(dir, 'requests.json'), frozen = `${requests}.manifest.json`, input = join(dir, 'results.json'), report = join(dir, 'report.json');
    expect(runQualityCommand({ CHORDBOOK_QUALITY_REQUESTS: requests }, m).passed).toBe(true);
    expect(readManifest(JSON.parse(readFileSync(frozen, 'utf8'))).manifestId).toBe(m.manifestId);
    writeFileSync(input, JSON.stringify(results(m)));
    const env = { CHORDBOOK_QUALITY_MANIFEST: frozen, CHORDBOOK_QUALITY_RESULTS: input, CHORDBOOK_QUALITY_REPORT: report, CHORDBOOK_QUALITY_MODE: 'incremental' };
    expect(runQualityCommand(env, manifest(['different-current-catalog'])).passed).toBe(true);
    expect(JSON.parse(readFileSync(report, 'utf8')).cases[0].caseId).toBe('fixture');
  });

  it('marks legacy incremental results incomplete, rejects empty results and writes safe error reports', () => {
    const dir = temp(), input = join(dir, 'input.json'), reportPath = join(dir, 'report.json'), m = manifest();
    const env = { CHORDBOOK_QUALITY_RESULTS: input, CHORDBOOK_QUALITY_REPORT: reportPath, CHORDBOOK_QUALITY_MODE: 'incremental' };
    writeFileSync(input, JSON.stringify({ fixture: good }));
    const result = runQualityCommand(env, m);
    expect(result.passed).toBe(true);
    expect(result.report).toMatchObject({ status: 'incomplete', binding: 'unbound_legacy' });
    writeFileSync(input, '{}');
    expect(runQualityCommand(env, m).passed).toBe(false);
    writeFileSync(input, 'PRIVATE unparseable LYRICS');
    expect(runQualityCommand(env, m).passed).toBe(false);
    expect(JSON.parse(readFileSync(reportPath, 'utf8'))).toMatchObject({ status: 'invalid_input', reason: 'invalid_json' });
    expect(readFileSync(reportPath, 'utf8')).not.toContain('PRIVATE');
  });

  it('bounds inputs before parsing and removes prose, section names and private URLs from reports', () => {
    expect(() => parseQualityJson(' '.repeat(QUALITY_LIMITS.bytes + 1))).toThrow('input_limit');
    const m = manifest();
    const o = observation(m, 'fixture', { title: 'PRIVATE LYRICS', body: '{section: PRIVATE SECTION}\n[G]PRIVATE LYRICS' });
    o.task.reason = 'PRIVATE PROVIDER';
    Object.assign(o.task, { sources: ['https://example.com/?token=PRIVATE'] });
    const raw = results(m, [o]); Object.assign(raw.run, { secret: 'PRIVATE' });
    const safe = JSON.stringify(inspectResults(m, raw));
    expect(safe.includes('PRIVATE') || safe.includes('https://')).toBe(false);
    const dir = temp(), input = join(dir, 'large.json'), reportPath = join(dir, 'report.json');
    writeFileSync(input, ' '.repeat(QUALITY_LIMITS.bytes + 1));
    expect(runQualityCommand({ CHORDBOOK_QUALITY_RESULTS: input, CHORDBOOK_QUALITY_REPORT: reportPath, CHORDBOOK_QUALITY_MODE: 'incremental' }, m).report)
      .toMatchObject({ reason: 'input_limit', passed: false });
  });
});
