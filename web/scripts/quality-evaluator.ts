import { createHash } from 'node:crypto';
import { validChartContext, type ChartContext } from '../src/chart-context';
import { chordTimeline, KEY_RE, type Song } from '../src/music';
import { evaluateMusic, stage, type GoldReview, type Stage } from './quality-music';

export const QUALITY_LIMITS = { bytes: 2 * 1024 * 1024, cases: 16, occurrences: 512, ticks: 2048, text: 60000 } as const;
const object = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const id = (v: unknown): v is string => typeof v === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,95}$/.test(v);
const hashId = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const text = (v: unknown): v is string => typeof v === 'string' && v.length <= QUALITY_LIMITS.text;
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const canonical = (v: any): string => Array.isArray(v) ? `[${v.map(canonical).join(',')}]` : object(v)
  ? `{${Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => `${JSON.stringify(k)}:${canonical(v[k])}`).join(',')}}` : JSON.stringify(v);
export const digest = (v: unknown) => createHash('sha256').update(canonical(v)).digest('hex');
export class QualityInputError extends Error {
  constructor(readonly code: 'invalid_json' | 'input_limit' | 'invalid_manifest' | 'invalid_results' | 'duplicate_observation' | 'manifest_mismatch' | 'case_mismatch') { super(code); }
}
export function parseQualityJson(raw: string): unknown {
  if (Buffer.byteLength(raw, 'utf8') > QUALITY_LIMITS.bytes) throw new QualityInputError('input_limit');
  try { return JSON.parse(raw); } catch { throw new QualityInputError('invalid_json'); }
}

const outcomes = ['success', 'provider_content_filter', 'budget_time', 'invalid_result', 'arrangement_rejected', 'reviewed_onset_mismatch', 'save_rejected'] as const;
export type ExpectedOutcome = typeof outcomes[number];
export interface QualityCase {
  caseId: string; revision: string; chartId: string; protocol: string; expected: ExpectedOutcome;
  provenance: 'synthetic' | 'public_domain' | 'external_unreviewed';
  saved: Song; chart: ChartContext; gold?: GoldReview;
  task: { type: string; input: { instruction: string; formatRules?: string; schema: Record<string, unknown> } };
}
export interface Manifest { version: 1; manifestId: string; cases: QualityCase[] }
export function freezeManifest(cases: Omit<QualityCase, 'chartId'>[]): Manifest {
  const content = { version: 1 as const, cases: cases.map(c => ({ ...c, chartId: digest(c.chart) })) };
  const manifest = { ...content, manifestId: digest(content) };
  return readManifest(manifest);
}
export function readManifest(value: unknown): Manifest {
  if (!object(value) || value.version !== 1 || !hashId(value.manifestId) || !Array.isArray(value.cases) ||
      !value.cases.length || value.cases.length > QUALITY_LIMITS.cases) throw new QualityInputError('invalid_manifest');
  const seen = new Set<string>();
  for (const c of value.cases) {
    if (!object(c) || !id(c.caseId) || seen.has(c.caseId) || !id(c.revision) || !hashId(c.chartId) || !id(c.protocol) ||
        !outcomes.includes(c.expected) || !['synthetic', 'public_domain', 'external_unreviewed'].includes(c.provenance) ||
        !validChartContext(c.chart) || c.protocol !== (c.chart.lyricFormat ?? 'chordpro-v1') ||
        c.chart.body.length > QUALITY_LIMITS.text || digest(c.chart) !== c.chartId ||
        !object(c.saved) || !text(c.saved.body) || !text(c.saved.title) || !text(c.saved.artist) || !text(c.saved.id) ||
        typeof c.saved.key !== 'string' || !KEY_RE.test(c.saved.key) || !finite(c.saved.bpm) || !Number.isInteger(c.saved.capo) ||
        c.saved.capo < 0 || c.saved.capo > 24 || !object(c.task) || c.task.type !== 'web.extract' || !object(c.task.input) ||
        !text(c.task.input.instruction) || c.task.input.instruction.length === 0 ||
        (c.task.input.formatRules !== undefined && !text(c.task.input.formatRules)) || !object(c.task.input.schema)) throw new QualityInputError('invalid_manifest');
    const events = chordTimeline(c.chart.body);
    if (events.length > QUALITY_LIMITS.occurrences || events.reduce((s, e) => s + e.beats, 0) > QUALITY_LIMITS.ticks) throw new QualityInputError('input_limit');
    if (c.gold !== undefined && (!object(c.gold) || !id(c.gold.revision) || !Array.isArray(c.gold.onsets) || !c.gold.onsets.length ||
        c.gold.onsets.length > events.length || c.gold.onsets.some((a: any, i: number, all: any[]) => !object(a) || !Number.isInteger(a.id) ||
          a.id < 0 || a.id >= events.length || (i > 0 && a.id <= all[i - 1].id) || !text(a.text) || !a.text.trim()))) throw new QualityInputError('invalid_manifest');
    seen.add(c.caseId);
  }
  if (digest({ version: 1, cases: value.cases }) !== value.manifestId) throw new QualityInputError('manifest_mismatch');
  return value as Manifest;
}

export interface Observation {
  caseId: string; revision: string; chartId: string; protocol: string;
  task: { status?: string; result?: unknown; error?: string; reason?: string };
  app?: { review?: 'opened' | 'rejected'; save?: 'saved' | 'rejected' };
  durationMs?: number; costMicros?: number;
}
export interface Results {
  version: 1; manifestId: string;
  run: { id: string; kind: 'generation' | 'rescore'; appRevision?: string; model?: string; runtimeRevision?: string };
  observations: Observation[];
}
export function readResults(value: unknown, manifest: Manifest): Results {
  if (!object(value) || value.version !== 1 || value.manifestId !== manifest.manifestId || !object(value.run) ||
      !id(value.run.id) || !['generation', 'rescore'].includes(value.run.kind) ||
      ['appRevision', 'model', 'runtimeRevision'].some(k => value.run[k] !== undefined && !id(value.run[k])) ||
      !Array.isArray(value.observations) || value.observations.length > QUALITY_LIMITS.cases) throw new QualityInputError('invalid_results');
  const seen = new Set<string>();
  for (const o of value.observations) {
    if (!object(o) || !id(o.caseId) || !object(o.task) ||
        !['queued', 'running', 'completed', 'failed', 'cancelled'].includes(o.task.status) ||
        (o.task.error !== undefined && !text(o.task.error)) || (o.task.reason !== undefined && !text(o.task.reason)) ||
        (o.durationMs !== undefined && !finite(o.durationMs)) || (o.costMicros !== undefined && !finite(o.costMicros)) ||
        (o.app !== undefined && (!object(o.app) || (o.app.review !== undefined && !['opened', 'rejected'].includes(o.app.review)) ||
          (o.app.save !== undefined && !['saved', 'rejected'].includes(o.app.save))))) throw new QualityInputError('invalid_results');
    if (seen.has(o.caseId)) throw new QualityInputError('duplicate_observation');
    const c = manifest.cases.find(c => c.caseId === o.caseId);
    if (!c || c.revision !== o.revision || c.chartId !== o.chartId || c.protocol !== o.protocol) throw new QualityInputError('case_mismatch');
    seen.add(o.caseId);
  }
  return value as Results;
}

const TASK_ERRORS = new Set(['provider_content_filter', 'budget_time', 'budget_steps', 'budget_tokens', 'budget_spend', 'budget_pool', 'runner_offline', 'cancelled', 'blocked']);
export function evaluateObservation(c: QualityCase, o?: Observation) {
  const taskState = !o ? stage('not_observed', 'missing_result') : o.task.status === 'completed' ? stage('pass')
    : o.task.status === 'running' || o.task.status === 'queued' ? stage('not_observed', 'task_pending')
    : stage('fail', TASK_ERRORS.has(o.task.error ?? '') ? o.task.error : 'task_failed');
  const music = taskState.state === 'pass' ? evaluateMusic(o!.task.result, c) : null;
  const stages = { task: taskState,
    arrangement: music?.stages.arrangement ?? stage('not_observed'), timing: music?.stages.timing ?? stage('not_observed'),
    dots: music?.stages.dots ?? stage('not_observed'), transformation: music?.stages.transformation ?? stage('not_observed'),
    roundTrip: music?.stages.roundTrip ?? stage('not_observed'), alignment: music?.stages.alignment ?? stage('not_reviewed'),
    sourceFidelity: stage('not_reviewed'),
    review: o?.app?.review === 'opened' ? stage('pass') : o?.app?.review === 'rejected' ? stage('fail', 'review_rejected') : stage('not_observed'),
    reportedSave: o?.app?.save === 'saved' ? stage('pass') : o?.app?.save === 'rejected' ? stage('fail', 'save_rejected') : stage('not_observed'),
    verifiedPersistence: stage('not_observed'),
  };
  const failure = Object.values(stages).find(s => s.state === 'fail')?.reason;
  const outcome = failure ?? (music?.musicAccepted ? 'success' : 'not_observed');
  return { caseId: c.caseId, revision: c.revision, chartId: c.chartId, protocol: c.protocol,
    promptDigest: digest(c.task.input), reviewRevision: c.gold?.revision ?? null, stages,
    outcome, expected: c.expected, expectedOutcomeMatched: outcome === c.expected,
    musicAccepted: music?.musicAccepted ?? false,
    // This qualified count is not a claim of full source fidelity or verified storage.
    reportedAlignedSavedImport: !!music?.musicAccepted && stages.alignment.state === 'pass' && stages.review.state === 'pass' && stages.reportedSave.state === 'pass',
    ...(music ? { music } : {}), durationMs: o?.durationMs ?? null, costMicros: o?.costMicros ?? null };
}
type CaseReport = ReturnType<typeof evaluateObservation>;
function summarize(cases: CaseReport[]) {
  const stages = Object.keys(cases[0]?.stages ?? {}) as (keyof CaseReport['stages'])[];
  return { total: cases.length, observed: cases.filter(c => c.stages.task.reason !== 'missing_result').length,
    musicAccepted: { count: cases.filter(c => c.musicAccepted).length, denominator: cases.length },
    reportedAlignedSavedImports: { count: cases.filter(c => c.reportedAlignedSavedImport).length, denominator: cases.length },
    stages: Object.fromEntries(stages.map(name => [name, { pass: cases.filter(c => c.stages[name].state === 'pass').length,
      fail: cases.filter(c => c.stages[name].state === 'fail').length, notObserved: cases.filter(c => c.stages[name].state === 'not_observed').length,
      notReviewed: cases.filter(c => c.stages[name].state === 'not_reviewed').length, denominator: cases.length }])) };
}
export function inspectResults(manifest: Manifest, results: Results, bound = true) {
  const cases = manifest.cases.map(c => evaluateObservation(c, results.observations.find(o => o.caseId === c.caseId)));
  const summary = summarize(cases), complete = summary.observed === summary.total && cases.every(c => c.stages.task.reason !== 'task_pending');
  return { version: 1, mode: 'incremental', binding: bound ? 'frozen_manifest' : 'unbound_legacy',
    status: !summary.observed || !complete || !bound ? 'incomplete' : 'evaluated',
    manifestId: manifest.manifestId, run: { id: results.run.id, kind: results.run.kind,
      appRevision: results.run.appRevision ?? null, model: results.run.model ?? null, runtimeRevision: results.run.runtimeRevision ?? null }, summary, cases,
    // Correctly classified expected failures pass the evaluator; never count them as imports.
    passed: summary.observed > 0 && cases.filter(c => c.stages.task.reason !== 'missing_result').every(c => c.expectedOutcomeMatched) };
}
const lostEvidence = (before: Stage, after: Stage) =>
  before.state === 'pass' && after.state !== 'pass' || before.state === 'fail' && (after.state === 'not_observed' || after.state === 'not_reviewed');
export function compareResults(baselineManifest: Manifest, baseline: Results, candidateManifest: Manifest, candidate: Results) {
  const compatible = baselineManifest.cases.length === candidateManifest.cases.length && baselineManifest.cases.every(a => {
    const b = candidateManifest.cases.find(b => a.caseId === b.caseId);
    return !!b && a.revision === b.revision && a.chartId === b.chartId && a.protocol === b.protocol &&
      digest(a.saved) === digest(b.saved) && a.provenance === b.provenance &&
      digest(a.gold ?? null) === digest(b.gold ?? null) && a.expected === b.expected;
  });
  if (!compatible) throw new QualityInputError('case_mismatch');
  if (baseline.run.id === candidate.run.id) throw new QualityInputError('invalid_results');
  const before = inspectResults(baselineManifest, baseline), after = inspectResults(candidateManifest, candidate);
  const changes = after.cases.map(c => {
    const b = before.cases.find(b => b.caseId === c.caseId)!;
    const names = Object.keys(c.stages) as (keyof typeof c.stages)[];
    return { caseId: c.caseId, regressions: names.filter(n => lostEvidence(b.stages[n], c.stages[n])),
      improvements: names.filter(n => b.stages[n].state !== 'pass' && c.stages[n].state === 'pass') };
  });
  const complete = before.status === 'evaluated' && after.status === 'evaluated';
  const noRegressions = changes.every(c => !c.regressions.length);
  const passed = complete && noRegressions && after.passed;
  const comparableExecution = baseline.run.kind === 'generation' && candidate.run.kind === 'generation';
  const total = (cases: CaseReport[], field: 'durationMs' | 'costMicros') => cases.every(c => c[field] !== null) ? cases.reduce((s, c) => s + c[field]!, 0) : null;
  return { version: 1, mode: 'comparison', status: !complete ? 'incomplete' : !noRegressions ? 'regression' : !after.passed ? 'expected_outcome_failed' : 'comparison_passed', passed,
    sampleSize: candidateManifest.cases.length, baseline: before, candidate: after, changes,
    execution: comparableExecution ? { baselineDurationMs: total(before.cases, 'durationMs'), candidateDurationMs: total(after.cases, 'durationMs'),
      baselineCostMicros: total(before.cases, 'costMicros'), candidateCostMicros: total(after.cases, 'costMicros') } : null };
}
