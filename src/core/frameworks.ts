export type FrameworkId = 'uae_charter' | 'uae_gov_code' | 'uae_pdpl' | 'uae_csc_ai' | 'uae_ai_decree' | 'difc_reg10' | 'dubai_ethics' | 'sdaia' | 'iso42001' | 'nist_ai_rmf' | 'eu_ai_act';

export const FRAMEWORKS: { id: FrameworkId; en: string; ar: string; short: string }[] = [
  { id: 'uae_charter', en: 'UAE AI Charter', ar: 'ميثاق الإمارات للذكاء الاصطناعي', short: 'UAE' },
  { id: 'uae_gov_code', en: 'UAE Gov Services Code', ar: 'كود الإمارات للخدمات الحكومية', short: 'UAE Gov Code' },
  { id: 'uae_pdpl', en: 'UAE PDPL', ar: 'قانون حماية البيانات الشخصية', short: 'PDPL' },
  { id: 'uae_csc_ai', en: 'UAE AI Security Policy (CSC)', ar: 'السياسة الوطنية للأمن السيبراني للذكاء الاصطناعي', short: 'CSC AI' },
  { id: 'uae_ai_decree', en: 'UAE Federal AI Decree-Law (federal entities)', ar: 'المرسوم بقانون الاتحادي بشأن تنظيم استخدام الذكاء الاصطناعي في الجهات الاتحادية', short: 'UAE AI Decree' },
  { id: 'difc_reg10', en: 'DIFC Regulation 10', ar: 'اللائحة 10 لمركز دبي المالي العالمي', short: 'DIFC Reg 10' },
  { id: 'dubai_ethics', en: 'Dubai AI Ethics', ar: 'أخلاقيات الذكاء الاصطناعي في دبي', short: 'Dubai' },
  { id: 'sdaia', en: 'SDAIA AI Ethics', ar: 'مبادئ أخلاقيات الذكاء الاصطناعي (سدايا)', short: 'SDAIA' },
  { id: 'iso42001', en: 'ISO/IEC 42001', ar: 'آيزو/آي إي سي 42001', short: 'ISO 42001' },
  { id: 'nist_ai_rmf', en: 'NIST AI RMF', ar: 'إطار NIST لإدارة مخاطر الذكاء الاصطناعي', short: 'NIST' },
  { id: 'eu_ai_act', en: 'EU AI Act', ar: 'قانون الاتحاد الأوروبي للذكاء الاصطناعي', short: 'EU AI Act' },
];

export const ALL_FRAMEWORKS = FRAMEWORKS.map((f) => f.id);

// Primary official source per framework (suggested by the AI Safety UAE community, 16 Oct 2026): every reference links to
// where it can be checked. ISO/IEC 42001 is paywalled: the link goes to the official ISO page, not the text.
export const FRAMEWORK_SOURCES: Record<FrameworkId, string> = {
  uae_charter: 'https://uaelegislation.gov.ae/en/policy/details/the-uae-charter-for-the-development-and-use-of-artificial-intelligence',
  uae_gov_code: 'https://uaecabinet.ae/en/news/under-directives-of-uae-president-and-in-world-first-mohammed-bin-rashid-reveals-new-uae-government-framework-to-deploy-agentic-ai-across-50-of-government-sectors-operations-within-two-years',
  uae_pdpl: 'https://uaelegislation.gov.ae/en/legislations/1972',
  uae_csc_ai: 'https://csc.gov.ae/en/w/national-artificial-intelligence-security-policy',
  // Official text not yet read (ADR 026): the WAM announcement of 8 Dec 2026 until the Official Gazette text is found.
  uae_ai_decree: 'https://www.wam.ae/ar/article/c3ncq3x-%D8%AD%D9%83%D9%88%D9%85%D8%A9-%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D8%B1%D8%A7%D8%AA-%D8%AA%D8%B5%D8%AF%D8%B1-%D9%85%D8%B1%D8%B3%D9%88%D9%85%D8%A7-%D8%A8%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D8%AA%D8%AD%D8%A7%D8%AF%D9%8A-%D8%B4%D8%A3%D9%86-%D8%AA%D9%86%D8%B8%D9%8A%D9%85',
  difc_reg10: 'https://assets.difc.com/v1/media/edge/images/dubaiintern0078-difcexperie96c5-production-3253/media/project/difcexperiences/difc/difcwebsite/documents/laws--regulations/data-protection-regulation.pdf',
  dubai_ethics: 'https://www.digitaldubai.ae/docs/default-source/ai-principles-resources/ai-ethics.pdf',
  sdaia: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf',
  iso42001: 'https://www.iso.org/standard/81230.html',
  nist_ai_rmf: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf',
  eu_ai_act: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj',
};

// The UAE Gov Services Code framework cites four documents; two have no public URL (cited in the control notes).
export function refSource(fw: FrameworkId, ref: string): string | null {
  if (fw === 'uae_gov_code') {
    if (/^Agentic Guide/.test(ref)) return 'https://uaemodel.egsep.ae/agentic_ai_guide_website.html';
    if (/^(Data Sharing Policy|Agentic Reference)/.test(ref)) return null;
    return FRAMEWORK_SOURCES.uae_gov_code;
  }
  return FRAMEWORK_SOURCES[fw];
}

/**
 * Frameworks whose official text has not been read yet (ADR 026). Their references come from news summaries, carry no
 * article numbers, and are labelled "Needs verification" wherever they are shown, whatever the row's own status.
 */
export const PENDING_FRAMEWORKS: FrameworkId[] = ['uae_ai_decree'];
export const refStatus = (fw: FrameworkId): 'verified' | 'needs-verification' =>
  PENDING_FRAMEWORKS.includes(fw) ? 'needs-verification' : 'verified';
/** References as one line, with the pending label when the framework's official text has not been read (ADR 026). */
export const refText = (fw: FrameworkId, refs: string[], needsLabel: string, sep = ', '): string =>
  `${refs.join(sep)}${refStatus(fw) === 'needs-verification' ? ` (${needsLabel})` : ''}`;
