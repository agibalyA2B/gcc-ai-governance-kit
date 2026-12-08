import { describe, expect, it } from 'vitest';
import { CHECKLIST, CHECK_GROUPS, checkStates, openAtStage, setCheck } from './checklist';
import { CROSSWALK } from './controls';
import { STAGES } from './stage';
import { parseRegister } from './usecase';

describe('launch checklist data (ADR 020)', () => {
  it('has unique ids and an item in every group', () => {
    expect(new Set(CHECKLIST.map((i) => i.id)).size).toBe(CHECKLIST.length);
    for (const g of CHECK_GROUPS) expect(CHECKLIST.some((i) => i.group === g), g).toBe(true);
  });
  it('links every item to real controls and a real release stage', () => {
    const ids = new Set(CROSSWALK.map((c) => c.id));
    for (const i of CHECKLIST) {
      expect(i.controls.filter((c) => !ids.has(c)), i.id).toEqual([]);
      expect(STAGES, i.id).toContain(i.gate);
    }
  });
  it('limits the voice group, and only that group, to the voice channel', () => {
    for (const i of CHECKLIST) expect(i.channel === 'voice', i.id).toBe(i.group === 'voice');
  });
  it('asks for a retention period without setting one', () => {
    const item = CHECKLIST.find((i) => i.id === 'LC-ACT-02')!;
    expect(item.controls).toContain('CTL-MON-02');
    expect(item.text_en + item.evidence_en).not.toMatch(/month|year|\d/);
  });
});

describe('launch checks on a use case', () => {
  const all = new Set(CROSSWALK.map((c) => c.id));
  const complete = { status: 'complete' as const, note: '' };
  const ids = (s: ReturnType<typeof checkStates>) => s.map((x) => x.item.id);

  it('shows voice checks only for the voice channel', () => {
    expect(checkStates('voice', {}, {}, all)).toHaveLength(16);
    for (const ch of [undefined, 'text', 'none'] as const) expect(checkStates(ch, {}, {}, all)).toHaveLength(11);
  });
  it('gates by stage: nothing before Shadow, everything by Expansion', () => {
    const s = checkStates('text', {}, {}, all);
    for (const st of [undefined, 'pre-pilot', 'replay'] as const) expect(openAtStage(s, st)).toEqual([]);
    expect(ids(openAtStage(s, 'shadow'))).toEqual(['LC-REL-01', 'LC-ACT-01']);
    expect(openAtStage(s, 'assisted')).toHaveLength(5);
    expect(openAtStage(s, 'bounded')).toHaveLength(11);
    expect(openAtStage(s, 'expansion')).toHaveLength(11);
  });
  it('keeps a Complete check open while an applicable linked control is at Gap', () => {
    const checks = { 'LC-ACT-01': complete, 'LC-REL-01': { status: 'na' as const, note: '' } };
    const gap = { 'CTL-ACC-02': { status: 'gap' as const, note: '' } };
    expect(openAtStage(checkStates('text', checks, {}, all), 'shadow')).toEqual([]);
    const open = openAtStage(checkStates('text', checks, gap, all), 'shadow');
    expect(open.map((x) => [x.item.id, x.conflicts])).toEqual([['LC-ACT-01', ['CTL-ACC-02']]]);
    expect(openAtStage(checkStates('text', checks, gap, new Set()), 'shadow')).toEqual([]);
  });
  it('cleans imported checks and channel, and loads a register without them', () => {
    const u = { id: 'u', name: 'A', owner: 'B', answers: {}, createdAt: 'x', updatedAt: 'x' };
    const bad = { ...u, channel: 'fax', checks: { 'LC-ACT-01': { status: 'complete', note: 'x'.repeat(2000) }, 'LC-ACT-02': { status: 'done' }, 'LC-ACT-03': null, 'LC-ZZZ-99': complete } };
    const [a, b] = parseRegister({ format: 'gcc-ai-governance-kit/register', version: 1, useCases: [u, bad] })!;
    expect([a.channel, a.checks, b.channel]).toEqual([undefined, undefined, undefined]);
    expect(Object.keys(b.checks!)).toEqual(['LC-ACT-01']);
    expect(b.checks!['LC-ACT-01'].note).toHaveLength(1000);
    expect(setCheck(b.checks, 'LC-ACT-01', { status: '', note: '' })).toBeUndefined();
  });
});

describe('decision trace drill (ADR 029)', () => {
  const all = new Set(CROSSWALK.map((c) => c.id));
  const drill = CHECKLIST.find((i) => i.id === 'LC-ACT-07')!;
  it('asks for one real decision traced in ten minutes, before Bounded autonomy, tied to the record and the notice', () => {
    expect(drill).toMatchObject({ group: 'alone', gate: 'bounded' });
    expect(drill.controls).toEqual(['CTL-ACC-12', 'CTL-TRA-10', 'CTL-MON-02']);
    expect(drill.text_en).toMatch(/10 minutes/);
    expect(drill.text_ar).toMatch(/10 دقائق/);
  });
  it('shows only when the AI has a substantive role in decisions with legal effects', () => {
    const ids = (answers?: Record<string, string>) => checkStates('text', {}, {}, all, answers).map((s) => s.item.id);
    expect(ids()).not.toContain('LC-ACT-07');
    expect(ids({ legal_effect: 'no' })).not.toContain('LC-ACT-07');
    expect(ids({ legal_effect: 'yes' })).toContain('LC-ACT-07');
    expect(checkStates('voice', {}, {}, all, { legal_effect: 'yes' })).toHaveLength(17);
    expect(openAtStage(checkStates('text', {}, {}, all, { legal_effect: 'yes' }), 'assisted').map((s) => s.item.id)).not.toContain('LC-ACT-07');
    expect(openAtStage(checkStates('text', {}, {}, all, { legal_effect: 'yes' }), 'bounded').map((s) => s.item.id)).toContain('LC-ACT-07');
  });
});
