import { describe, expect, it } from 'vitest';
import { ALL_FRAMEWORKS } from './frameworks';
import { normaliseOrg, orgRollup, orgStage, ORG_ITEMS, type OrgCheck, type OrgItem } from './org';
import { sampleUseCases, type UseCase } from './usecase';

const yes = (...ids: OrgItem[]): OrgCheck => Object.fromEntries(ids.map((id) => [id, { answer: 'yes', note: '' }]));

describe('readiness stage', () => {
  it('moves one step at a time', () => {
    expect(orgStage()).toBe('starting');
    expect(orgStage(yes('policy'))).toBe('principles');
    expect(orgStage(yes('policy', 'executive'))).toBe('principles');
    expect(orgStage(yes('policy', 'executive', 'committee'))).toBe('rights');
    expect(orgStage(yes('policy', 'executive', 'committee', 'register', 'literacy'))).toBe('rights');
    expect(orgStage(yes(...ORG_ITEMS))).toBe('running');
  });
  it('needs the evidence noted for every item to reach the last step', () => {
    const all = Object.fromEntries(ORG_ITEMS.map((id) => [id, { answer: 'yes', note: 'link' }])) as OrgCheck;
    expect(orgStage(all)).toBe('evidenced');
    expect(orgStage({ ...all, incident: { answer: 'yes', note: ' ' } })).toBe('running');
  });
  it('does not skip a step, and Partly is not Yes', () => {
    expect(orgStage(yes('executive', 'committee', 'register', 'literacy', 'incident'))).toBe('starting');
    expect(orgStage({ policy: { answer: 'partly', note: 'draft' } })).toBe('starting');
  });
});

describe('evidence roll-up', () => {
  const gap = { status: 'gap' as const, note: '' };
  const [a, b] = sampleUseCases('en');
  const run = (cases: UseCase[]) => orgRollup(cases, [...ALL_FRAMEWORKS]);
  it('counts evidence by theme and ranks the controls most often at Gap', () => {
    const r = run([{ ...a, evidence: { 'CTL-ACC-02': gap, 'CTL-MON-04': gap } }, { ...b, evidence: { 'CTL-MON-04': gap, 'CTL-ACC-03': { status: 'met', note: '' } } }]);
    expect([r.counted, r.left]).toEqual([2, 0]);
    expect(r.topGaps.map((g) => [g.control.id, g.n])).toEqual([['CTL-MON-04', 2], ['CTL-ACC-02', 1]]);
    expect(r.themes.find((t) => t.theme === 'accountability')!.counts).toMatchObject({ gap: 1, met: 1 });
  });
  it('leaves out retired, unassessed, non-AI and prohibited use cases', () => {
    const ev = { evidence: { 'CTL-ACC-02': gap } };
    const r = run([{ ...a, ...ev, status: 'retired' }, { ...a, ...ev, answers: { runtime_ai: 'yes' } }, { ...a, ...ev, answers: { ...a.answers, runtime_ai: 'no' } }, { ...a, ...ev, answers: { ...a.answers, impact: 'prohibited' } }]);
    expect([r.counted, r.left, r.topGaps]).toEqual([0, 4, []]);
  });
  it('lists at most five gaps', () => {
    const ids = ['CTL-ACC-01', 'CTL-ACC-02', 'CTL-ACC-03', 'CTL-ACC-04', 'CTL-MON-04', 'CTL-MON-06'];
    expect(run([{ ...a, evidence: Object.fromEntries(ids.map((i) => [i, gap])) }]).topGaps).toHaveLength(5);
  });
});

describe('entity check clean-up', () => {
  it('drops unknown items and answers, caps notes, and returns undefined when empty', () => {
    expect(normaliseOrg({ policy: { answer: 'yes', note: 'x'.repeat(3000) }, literacy: { answer: 'maybe' }, incident: null, budget: { answer: 'yes' } }))
      .toEqual({ policy: { answer: 'yes', note: 'x'.repeat(1000) } });
    for (const bad of [null, [], 'x', {}]) expect(normaliseOrg(bad)).toBeUndefined();
  });
});
