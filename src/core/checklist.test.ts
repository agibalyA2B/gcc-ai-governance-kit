import { describe, expect, it } from 'vitest';
import { CHECKLIST, CHECK_GROUPS } from './checklist';
import { CROSSWALK } from './controls';
import { STAGES } from './stage';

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
