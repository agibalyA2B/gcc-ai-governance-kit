import { applicableControls, CROSSWALK } from './controls';
import { ALL_FRAMEWORKS } from './frameworks';

const DECREE_ONLY = ['CTL-ACC-12', 'CTL-TRA-10', 'CTL-HUM-12', 'CTL-MON-11'];
const byId = (id: string) => CROSSWALK.find((c) => c.id === id)!;
const ids = (tier: 'little' | 'limited' | 'high', ai_type: string) => applicableControls(tier, { ai_type }, [...ALL_FRAMEWORKS]).map((c) => c.id);

describe('security controls split from CTL-SEC-02 (ADR 010)', () => {
  it('CTL-SEC-02 stays the threat assessment; red-team testing and model supply chain are separate controls', () => {
    expect(byId('CTL-SEC-02').title_en).toBe('AI-specific security assessment');
    expect(byId('CTL-SEC-09').title_en).toMatch(/red-team/i);
    expect(byId('CTL-SEC-10').title_en).toMatch(/supply chain/i);
  });
  it('red-team and jailbreak testing applies to generative and agentic systems from Limited', () => {
    expect(ids('limited', 'generative')).toContain('CTL-SEC-09');
    expect(ids('limited', 'agentic')).toContain('CTL-SEC-09');
    expect(ids('limited', 'predictive')).not.toContain('CTL-SEC-09');
    expect(ids('little', 'generative')).not.toContain('CTL-SEC-09');
  });
  it('model supply-chain security applies to every AI type from Limited', () => {
    for (const t of ['predictive', 'generative', 'agentic']) expect(ids('limited', t)).toContain('CTL-SEC-10');
  });
  it('both new rows are verified, dated and sourced, and cite only confirmed references', () => {
    for (const id of ['CTL-SEC-09', 'CTL-SEC-10']) {
      const c = byId(id);
      expect(c.verified).toBe(true);
      expect(c.verified_on).toBe('2026-09-28');
      expect(c.source_urls.length).toBeGreaterThanOrEqual(3);
      expect(c.refs.uae_charter).toEqual([]);
    }
    expect(byId('CTL-SEC-09').refs.nist_ai_rmf).toEqual(['MEASURE 1.3', 'MEASURE 2.6', 'MEASURE 2.7']);
    expect(byId('CTL-SEC-10').refs.nist_ai_rmf).toEqual(['GOVERN 6.1', 'MAP 4.1', 'MANAGE 3.2']);
  });
});

describe('UAE AI Charter references (verified 15 Oct 2026)', () => {
  const OFFICIAL = [
    'Strengthening human-machine ties', 'Safety', 'Algorithmic bias', 'Data privacy', 'Transparency', 'Human oversight',
    'Governance and accountability', 'Technological excellence', 'Human commitment', 'Peaceful coexistence with AI',
    'Promoting AI awareness for an inclusive future', 'Commitment to treaties and applicable laws',
  ];
  it('every control is verified, except the four whose only source is the decree-law awaiting its official text', () => {
    expect(CROSSWALK.filter((c) => !c.verified).map((c) => c.id)).toEqual(DECREE_ONLY);
  });
  it('every Charter reference uses an official principle name', () => {
    for (const c of CROSSWALK) for (const name of c.refs.uae_charter) expect(OFFICIAL).toContain(name);
  });
});

describe('oversight effectiveness control (ADR 013)', () => {
  it('applies to every AI type from Limited, is verified, and treats approval signals as triggers', () => {
    const c = byId('CTL-HUM-11');
    expect(c.theme).toBe('human-oversight');
    expect(c.verified).toBe(true);
    for (const t of ['predictive', 'generative', 'agentic']) expect(ids('limited', t)).toContain('CTL-HUM-11');
    expect(ids('little', 'agentic')).not.toContain('CTL-HUM-11');
    expect(c.control_text_en).toMatch(/triggers to investigate/);
  });
});

describe('benefit check control (ADR 024)', () => {
  it('applies to predictive and generative AI from Limited; agents keep CTL-MON-09', () => {
    expect(byId('CTL-MON-10').verified).toBe(true);
    for (const t of ['predictive', 'generative']) {
      expect(ids('limited', t)).toContain('CTL-MON-10');
      expect(ids('limited', t)).not.toContain('CTL-MON-09');
      expect(ids('little', t)).not.toContain('CTL-MON-10');
    }
    expect(ids('high', 'agentic')).not.toContain('CTL-MON-10');
    expect(ids('high', 'agentic')).toContain('CTL-MON-09');
  });
});

describe('NIST AI RMF references (completed 9 Nov 2026)', () => {
  // Every subcategory ID in NIST AI 100-1, Tables 1-4 (72 in all).
  const range = (fn: string, ids: string) => ids.split(' ').map((n) => `${fn} ${n}`);
  const NIST_IDS = [
    ...range('GOVERN', '1.1 1.2 1.3 1.4 1.5 1.6 1.7 2.1 2.2 2.3 3.1 3.2 4.1 4.2 4.3 5.1 5.2 6.1 6.2'),
    ...range('MAP', '1.1 1.2 1.3 1.4 1.5 1.6 2.1 2.2 2.3 3.1 3.2 3.3 3.4 3.5 4.1 4.2 5.1 5.2'),
    ...range('MEASURE', '1.1 1.2 1.3 2.1 2.2 2.3 2.4 2.5 2.6 2.7 2.8 2.9 2.10 2.11 2.12 2.13 3.1 3.2 3.3 4.1 4.2 4.3'),
    ...range('MANAGE', '1.1 1.2 1.3 1.4 2.1 2.2 2.3 2.4 3.1 3.2 4.1 4.2 4.3'),
  ];
  it('every NIST reference is a real AI RMF 1.0 subcategory', () => {
    expect(NIST_IDS).toHaveLength(72);
    for (const c of CROSSWALK) for (const r of c.refs.nist_ai_rmf) expect(NIST_IDS).toContain(r);
  });
  it('every control carries a NIST reference except three that no subcategory covers, and says so', () => {
    // The four decree-law controls (ADR 027) are mapped to nothing else until their verification pass.
    const unmapped = CROSSWALK.filter((c) => !c.refs.nist_ai_rmf.length && !DECREE_ONLY.includes(c.id)).map((c) => c.id);
    expect(unmapped).toEqual(['CTL-TRA-04', 'CTL-TRA-08', 'CTL-DAT-09']);
    for (const id of unmapped) expect(byId(id).notes).toMatch(/no subcategory covers/);
  });
  it('rows given NIST references cite the NIST AI RMF source', () => {
    for (const c of CROSSWALK) if (c.refs.nist_ai_rmf.length) expect(c.source_urls.some((u) => u.includes('nvlpubs.nist.gov'))).toBe(true);
  });
});

describe('control dependencies (ADR 018)', () => {
  const ALL = new Set(CROSSWALK.map((c) => c.id));
  const deps = (id: string) => byId(id).depends_on ?? [];
  it('every dependency names a real, different control', () => {
    for (const c of CROSSWALK) for (const d of c.depends_on ?? []) { expect(ALL.has(d)).toBe(true); expect(d).not.toBe(c.id); }
  });
  it('dependencies never form a cycle', () => {
    const state = new Map<string, 'open' | 'done'>();
    const visit = (id: string): void => {
      if (state.get(id) === 'done') return;
      expect(state.get(id)).not.toBe('open');
      state.set(id, 'open');
      for (const d of deps(id)) visit(d);
      state.set(id, 'done');
    };
    for (const id of ALL) visit(id);
  });
  it('carries the three orderings from the v0.5 brief', () => {
    expect(deps('CTL-MON-05')).toContain('CTL-ACC-03'); // register before re-tiering
    expect(deps('CTL-MON-03')).toContain('CTL-MON-02'); // logging before the agent audit trail
    expect(deps('CTL-ACC-05')).toContain('CTL-ACC-02'); // named owner before go/no-go
  });
});

describe('controls from the UAE federal AI decree-law (ADR 027)', () => {
  const all = [...ALL_FRAMEWORKS];
  const base = { ai_type: 'predictive', data: 'none' };
  const legal = { ...base, legal_effect: 'yes' };
  const on = (tier: 'little' | 'limited' | 'high', answers: Record<string, string>) => applicableControls(tier, answers, all).map((c) => c.id);

  it('adds four controls, one per theme it serves, each pending verification and citing only the decree', () => {
    expect(DECREE_ONLY.map((id) => byId(id).theme)).toEqual(['accountability', 'transparency', 'human-oversight', 'monitoring']);
    for (const id of DECREE_ONLY) {
      const c = byId(id);
      expect(c.verified, id).toBe(false);
      expect(c.verified_on, id).toBeNull();
      expect(Object.entries(c.refs).filter(([, v]) => v.length).map(([k]) => k), id).toEqual(['uae_ai_decree']);
      expect(c.control_text_ar, id).toMatch(/[؀-ۿ]/);
    }
  });
  it('keeps the decision notice distinct from the AI-interaction disclosure', () => {
    expect(byId('CTL-TRA-10').control_text_en).toMatch(/letter or screen/);
    expect(byId('CTL-TRA-01').control_text_en).not.toMatch(/letter/);
  });
  it('switches on the notice, the decision record, the right to challenge and the discretion rule for a decision with legal effects', () => {
    for (const tier of ['little', 'limited', 'high'] as const) {
      const ids = on(tier, legal);
      for (const id of ['CTL-TRA-10', 'CTL-ACC-12', 'CTL-HUM-02', 'CTL-HUM-12']) expect(ids, `${tier} ${id}`).toContain(id);
    }
  });
  it('leaves them off without that answer, so existing assessments see no new control except the re-assessment triggers from Limited', () => {
    expect(on('little', base)).not.toEqual(expect.arrayContaining(['CTL-TRA-10']));
    for (const tier of ['little', 'limited', 'high'] as const) {
      const ids = on(tier, base);
      for (const id of ['CTL-TRA-10', 'CTL-ACC-12']) expect(ids, `${tier} ${id}`).not.toContain(id);
    }
    expect(on('little', base)).not.toContain('CTL-HUM-02');
    expect(on('limited', base)).not.toContain('CTL-HUM-02');
    expect(on('limited', { ...base, data: 'personal' })).toContain('CTL-HUM-02');
    expect(on('limited', base)).toContain('CTL-HUM-12');
    expect(on('little', base)).not.toContain('CTL-HUM-12');
    for (const t of ['predictive', 'generative', 'agentic']) expect(on('limited', { ...base, ai_type: t })).toContain('CTL-MON-11');
    expect(on('little', base)).not.toContain('CTL-MON-11');
  });
  it('still needs a selected framework that maps the control', () => {
    expect(applicableControls('high', legal, ['nist_ai_rmf']).map((c) => c.id)).not.toContain('CTL-TRA-10');
    expect(applicableControls('high', legal, ['uae_ai_decree']).map((c) => c.id)).toEqual(expect.arrayContaining(DECREE_ONLY));
  });
});
