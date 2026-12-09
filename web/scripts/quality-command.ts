import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { compareResults, inspectResults, parseQualityJson, QUALITY_LIMITS, QualityInputError, readManifest, readResults, type Manifest, type Results } from './quality-evaluator';

const read = (path: string) => {
  try {
    if (statSync(path).size > QUALITY_LIMITS.bytes) throw new QualityInputError('input_limit');
    return parseQualityJson(readFileSync(path, 'utf8'));
  } catch (error) {
    if (error instanceof QualityInputError) throw error;
    throw new Error('quality_file_unavailable');
  }
};
function legacyResults(value: unknown, manifest: Manifest): Results {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new QualityInputError('invalid_results');
  const data = value as Record<string, any>;
  // Never reinterpret a broken v1 envelope as the old slug-keyed format.
  if ('version' in data || 'observations' in data || 'manifestId' in data) throw new QualityInputError('invalid_results');
  if (Object.keys(data).length > QUALITY_LIMITS.cases) throw new QualityInputError('input_limit');
  return { version: 1, manifestId: manifest.manifestId, run: { id: 'unbound-legacy', kind: 'rescore' },
    observations: manifest.cases.flatMap(c => {
      const input = data[c.caseId];
      if (input === undefined) return [];
      if (!input || typeof input !== 'object' || Array.isArray(input)) throw new QualityInputError('invalid_results');
      return [{ caseId: c.caseId, revision: c.revision, chartId: c.chartId, protocol: c.protocol,
        task: input.status ? input : { status: 'completed', result: input.result ?? input } }];
    }) };
}

/** The opt-in command never contacts a service. All exceptions become safe codes. */
export function runQualityCommand(env: Record<string, string | undefined>, current: Manifest) {
  let report: unknown;
  let passed = false;
  const reportPath = env.CHORDBOOK_QUALITY_REPORT;
  try {
    const requestPath = env.CHORDBOOK_QUALITY_REQUESTS;
    // Export and inspection are distinct steps: never overwrite a frozen input while reading it.
    if (requestPath && env.CHORDBOOK_QUALITY_RESULTS) throw new Error('quality_configuration_required');
    if (requestPath) {
      writeFileSync(requestPath, JSON.stringify(current.cases.map(c => ({ slug: c.caseId, ...c, manifestId: current.manifestId })), null, 2));
      writeFileSync(env.CHORDBOOK_QUALITY_MANIFEST ?? `${requestPath}.manifest.json`, JSON.stringify(current, null, 2));
    }
    const resultPath = env.CHORDBOOK_QUALITY_RESULTS;
    if (!resultPath) return { passed: true, report: null };
    if (!reportPath || !['incremental', 'comparison'].includes(env.CHORDBOOK_QUALITY_MODE ?? '')) throw new Error('quality_configuration_required');
    const mode = env.CHORDBOOK_QUALITY_MODE;
    const manifest = env.CHORDBOOK_QUALITY_MANIFEST ? readManifest(read(env.CHORDBOOK_QUALITY_MANIFEST)) : current;
    const input = read(resultPath);
    const bound = !!env.CHORDBOOK_QUALITY_MANIFEST;
    const results = readResults(bound ? input : legacyResults(input, manifest), manifest);
    if (mode === 'comparison') {
      if (!bound || !env.CHORDBOOK_QUALITY_BASELINE || !env.CHORDBOOK_QUALITY_BASELINE_MANIFEST) throw new Error('quality_configuration_required');
      const baselineManifest = readManifest(read(env.CHORDBOOK_QUALITY_BASELINE_MANIFEST));
      const baseline = readResults(read(env.CHORDBOOK_QUALITY_BASELINE), baselineManifest);
      report = compareResults(baselineManifest, baseline, manifest, results);
      passed = (report as { passed: boolean }).passed;
    } else {
      report = inspectResults(manifest, results, bound);
      passed = (report as { passed: boolean }).passed;
    }
  } catch (error) {
    const known = error instanceof QualityInputError ? error.code : error instanceof Error &&
      ['quality_configuration_required', 'quality_file_unavailable'].includes(error.message) ? error.message : 'quality_evaluation_failed';
    report = { version: 1, status: 'invalid_input', passed: false, reason: known };
  }
  if (reportPath) {
    try { writeFileSync(reportPath, JSON.stringify(report, null, 2)); }
    catch { return { passed: false, report: { version: 1, status: 'invalid_input', passed: false, reason: 'quality_report_unwritable' } }; }
  }
  return { passed, report };
}
