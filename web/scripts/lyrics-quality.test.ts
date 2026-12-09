import { expect, it, vi } from 'vitest';
vi.mock('../src/App', () => ({ fas: {} }));
import { buildTask } from '../src/agent';
import { catalogBySlug, catalogSong } from '../src/catalog';
import { beatLesson } from '../src/beat-lessons';
import { chartContext } from '../src/chart-context';
import { freezeManifest } from './quality-evaluator';
import { runQualityCommand } from './quality-command';

const slugs = ['the-beatles-let-it-be', 'leonard-cohen-hallelujah', 'the-beatles-hey-jude'];
const currentManifest = () => freezeManifest(slugs.map(slug => {
  const saved = catalogSong(catalogBySlug(slug)!);
  const lesson = beatLesson(saved, slug);
  const selected = lesson?.song ?? saved;
  const chart = chartContext(selected, Boolean(lesson), lesson?.wordCues, lesson ? lesson.cueOnly : selected.kind === 'chart', lesson?.onsetAnchors)!;
  if (process.env.CHORDBOOK_QUALITY_LEGACY === '1') delete chart.lyricFormat;
  return { caseId: slug, revision: lesson?.version ?? 'catalog-v1', protocol: chart.lyricFormat ?? 'chordpro-v1',
    expected: 'success' as const, provenance: 'external_unreviewed' as const, saved, chart,
    task: buildTask(saved, chart.body, chart.lyricFormat, chart.cueOnly) };
}));
it.skipIf(!process.env.CHORDBOOK_QUALITY_REQUESTS && !process.env.CHORDBOOK_QUALITY_RESULTS)(
  'exports frozen production requests and evaluates external results without contacting AI', () => {
    const { passed } = runQualityCommand(process.env, currentManifest());
    // Boolean only: failed test output must not echo imported text or a provider refusal.
    expect(passed).toBe(true);
  }, 60000);
