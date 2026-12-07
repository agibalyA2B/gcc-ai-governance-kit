import { describe, expect, it } from 'vitest';
import { actionMatrix, type ActionMatrix } from './actions';
import { buildBrief, briefMarkdown } from './brief';
import { ALL_FRAMEWORKS } from './frameworks';
import type { Tier } from './scoring';
import type { Stage } from './stage';
import { blankUseCase } from './usecase';
import { verdict } from './verdict';

const L2 = { usage: 'high', complexity: 'low', readiness: 'medium' };
const L4 = { usage: 'low', complexity: 'low', readiness: 'high' };
const base = { impact: 'recommend-individuals', data: 'personal', affected: 'public', ai_type: 'agentic', autonomy: 'monitored', oversight: 'exceptions', access: 'record', reversibility: 'easy', ...L2 };
const run = (o: { answers?: Record<string, string>; tier?: Tier; set?: ActionMatrix; stage?: Stage } = {}) => {
  const answers = { ...base, ...o.answers }, tier = o.tier ?? 'high';
  return verdict(tier, actionMatrix(answers, tier, o.set), answers, o.stage).map((v) => [v.reason, ...v.actions]);
};
const blocked = { permission: 'blocked' as const };
const allBlocked = { classify: blocked, recommend: blocked, draft: blocked, update: blocked, communicate: blocked, decide: blocked };

describe('not defensible as designed (ADR 022)', () => {
  it('1. fires when an acting stage meets level 4 or an all-blocked matrix', () => {
    expect(run({ answers: L4, stage: 'bounded' })).toEqual([['stage']]);
    expect(run({ set: allBlocked, stage: 'expansion' })).toEqual([['stage']]);
  });
  it('1. stays quiet at level 4 before an acting stage, and at level 2 in one', () => {
    expect(run({ answers: L4, stage: 'assisted' })).toEqual([]);
    expect(run({ answers: L4 })).toEqual([]);
    expect(run({ stage: 'bounded' })).toEqual([]);
  });
  it('2. fires when classify or update runs alone for a day or longer at High tier', () => {
    expect(run({ set: { classify: { unseen: 'day' }, update: { unseen: 'longer' } } })).toEqual([['run', 'classify', 'update']]);
  });
  it('2. stays quiet for drafts, short runs and lower tiers', () => {
    expect(run({ set: { draft: { unseen: 'longer' }, recommend: { unseen: 'day' }, update: { unseen: 'session' } } })).toEqual([]);
    expect(run({ tier: 'limited', set: { update: { unseen: 'longer' } } })).toEqual([]);
  });
  it('3. fires when a saved setting exceeds the ceiling on a hard-to-reverse action', () => {
    expect(run({ answers: { reversibility: 'hard' }, set: { decide: { permission: 'allowed' } } })).toEqual([['ceiling', 'decide']]);
    expect(run({ set: { communicate: { permission: 'allowed', reversible: 'no' } } })).toEqual([['ceiling', 'communicate']]);
    // Marking the row reversible does not hide it when the assessment says otherwise.
    expect(run({ answers: { reversibility: 'hard' }, set: { decide: { permission: 'allowed', reversible: 'yes' } } })).toEqual([['ceiling', 'decide']]);
  });
  it('3. stays quiet for a setting within the ceiling, or over it on a reversible action', () => {
    expect(run({ answers: { reversibility: 'hard' }, set: { decide: { permission: 'approval' } } })).toEqual([]);
    expect(run({ set: { communicate: { permission: 'allowed' } } })).toEqual([]);
  });
  it('never shows for a prohibited use', () => {
    expect(run({ tier: 'unacceptable', answers: { reversibility: 'hard' }, stage: 'bounded', set: { decide: { permission: 'allowed' } } })).toEqual([]);
  });
  it('reaches the brief and its Markdown in both languages, including at level 4', () => {
    const uc = { ...blankUseCase('2026-12-07'), name: 'A', owner: 'B', answers: { runtime_ai: 'yes', ...base, ...L4 }, releaseStage: 'bounded' as const };
    for (const [lang, h] of [['en', 'Not defensible as designed'], ['ar', 'التصميم الحالي لا يمكن الدفاع عنه']] as const) {
      const b = buildBrief(uc, lang, [...ALL_FRAMEWORKS]);
      expect(b.kind).toBe('readiness');
      expect(b.verdict).toHaveLength(1);
      expect(briefMarkdown(b, lang)).toContain(`## ${h}`);
    }
    expect(briefMarkdown(buildBrief({ ...uc, releaseStage: undefined }, 'en', [...ALL_FRAMEWORKS]), 'en')).not.toContain('Not defensible');
  });
});
