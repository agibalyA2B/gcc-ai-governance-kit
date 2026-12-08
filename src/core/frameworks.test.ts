import { FRAMEWORKS, FRAMEWORK_SOURCES, PENDING_FRAMEWORKS, refSource, refStatus } from './frameworks';
import { CROSSWALK } from './controls';

describe('official source links (every reference is checkable)', () => {
  it('every framework has an https official source', () => {
    for (const f of FRAMEWORKS) expect(FRAMEWORK_SOURCES[f.id]).toMatch(/^https:\/\//);
  });
  it('every reference in the crosswalk resolves to a link, except the two documents with no public URL', () => {
    for (const c of CROSSWALK) for (const f of FRAMEWORKS) for (const r of c.refs[f.id] ?? []) {
      const u = refSource(f.id, r);
      if (/^(Data Sharing Policy|Agentic Reference)/.test(r)) expect(u).toBeNull();
      else expect(u).toMatch(/^https:\/\//);
    }
  });
  it('Agentic Guide sections link to the EGSEP guide', () => {
    expect(refSource('uae_gov_code', 'Agentic Guide §05')).toContain('egsep.ae');
  });
});

describe('UAE PDPL and CSC AI Security Policy (added 16 Oct 2026)', () => {
  it('both frameworks exist with official sources and verified references', () => {
    expect(FRAMEWORK_SOURCES.uae_pdpl).toContain('uaelegislation.gov.ae');
    expect(FRAMEWORK_SOURCES.uae_csc_ai).toContain('csc.gov.ae');
    const pdpl = CROSSWALK.filter((c) => (c.refs.uae_pdpl ?? []).length);
    const csc = CROSSWALK.filter((c) => (c.refs.uae_csc_ai ?? []).length);
    expect(pdpl.length).toBe(8);
    expect(csc.length).toBe(15);
    for (const c of pdpl) for (const r of c.refs.uae_pdpl) expect(r).toMatch(/^Art\. (5|8|9|13|18|20|21)$/);
    for (const c of csc) for (const r of c.refs.uae_csc_ai) expect(r).toMatch(/^2\.[1-6]\.\d$/);
    for (const c of [...pdpl, ...csc]) expect(c.verified).toBe(true);
  });
  it('the right to challenge cites PDPL Art. 18 (objection to automated decisions)', () => {
    expect(CROSSWALK.find((c) => c.id === 'CTL-HUM-02')!.refs.uae_pdpl).toEqual(['Art. 18']);
  });
});

describe('DIFC Regulation 10 (ADR 025)', () => {
  it('has the official source and eleven references, all verified', () => {
    expect(FRAMEWORK_SOURCES.difc_reg10).toMatch(/difc\.com\/.*data-protection-regulation\.pdf$/);
    const rows = CROSSWALK.filter((c) => c.refs.difc_reg10.length);
    expect(rows.length).toBe(11);
    for (const c of rows) {
      expect(c.verified).toBe(true);
      expect(c.source_urls).toContain(FRAMEWORK_SOURCES.difc_reg10);
    }
  });
  it('leaves the right to challenge unmapped: 10.3.5 is a complaint to the Commissioner, not a human review', () => {
    expect(CROSSWALK.find((c) => c.id === 'CTL-HUM-02')!.refs.difc_reg10).toEqual([]);
  });
});

describe('UAE federal AI decree-law (ADR 026): mapped, never shown as verified until the official text is read', () => {
  const rows = CROSSWALK.filter((c) => (c.refs.uae_ai_decree ?? []).length);
  const NEWS = ['wam.ae', 'uaebarq.ae', 'alquds.com', 'cnnbusinessarabic.com'];
  it('is framework #11, a UAE federal source, and still pending', () => {
    expect(FRAMEWORKS).toHaveLength(11);
    expect(FRAMEWORKS.findIndex((f) => f.id === 'uae_ai_decree')).toBe(FRAMEWORKS.findIndex((f) => f.id === 'uae_csc_ai') + 1);
    expect(PENDING_FRAMEWORKS).toEqual(['uae_ai_decree']);
    expect(FRAMEWORK_SOURCES.uae_ai_decree).toMatch(/^https:\/\/www\.wam\.ae\//);
  });
  it('maps the existing controls that genuinely fit', () => {
    expect(rows.map((c) => c.id).filter((id) => !/-(TRA-10|HUM-12|MON-11|ACC-12)$/.test(id)).sort()).toEqual(
      ['CTL-ACC-02', 'CTL-ACC-04', 'CTL-DAT-03', 'CTL-HUM-01', 'CTL-HUM-02', 'CTL-HUM-11', 'CTL-MON-05', 'CTL-SEC-02', 'CTL-TRA-04']);
  });
  it('cites no article number while pending, and every row says so and links the news sources', () => {
    for (const c of rows) {
      for (const r of c.refs.uae_ai_decree) expect(r, c.id).not.toMatch(/\d/);
      expect(c.notes, c.id).toContain('needs-verification');
      expect(c.notes, c.id).toContain('news summary only');
      expect(c.notes, c.id).toContain('official text pending');
      for (const host of NEWS) expect(c.source_urls.some((u) => u.includes(host)), `${c.id} ${host}`).toBe(true);
    }
  });
  it('labels each decree reference as needing verification', () => {
    expect(refStatus('uae_ai_decree')).toBe('needs-verification');
    expect(refStatus('uae_pdpl')).toBe('verified');
  });
});
