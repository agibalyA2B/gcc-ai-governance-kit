import { applicableControls, THEMES, type Control } from './controls';
import { evidenceSummary, type EvidenceSummary } from './evidence';
import type { FrameworkId } from './frameworks';
import { aiInScope, computeTier } from './scoring';
import type { UseCase } from './usecase';

/** Organisation readiness (ADR 023): a six-item entity check, a stage label, and evidence counts across the register. */
export const ORG_ITEMS = ['policy', 'executive', 'committee', 'register', 'literacy', 'incident'] as const;
export type OrgItem = (typeof ORG_ITEMS)[number];
export const ORG_ANSWERS = ['yes', 'partly', 'no'] as const;
export type OrgAnswer = (typeof ORG_ANSWERS)[number];
export interface OrgEntry { answer: OrgAnswer | ''; note: string }
export type OrgCheck = Partial<Record<OrgItem, OrgEntry>>;
const MAX_NOTE = 1000;

/** Cleans a stored or imported entity check; undefined when there is nothing in it. */
export function normaliseOrg(raw: unknown): OrgCheck | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out: OrgCheck = {};
  for (const id of ORG_ITEMS) {
    const v = (raw as Record<string, unknown>)[id] as Partial<OrgEntry> | null | undefined;
    if (!v || typeof v !== 'object') continue;
    const answer = (ORG_ANSWERS as readonly unknown[]).includes(v.answer) ? (v.answer as OrgAnswer) : '';
    const note = typeof v.note === 'string' ? v.note.slice(0, MAX_NOTE) : '';
    if (answer || note.trim()) out[id] = { answer, note };
  }
  return Object.keys(out).length ? out : undefined;
}

export const ORG_STAGES = ['starting', 'principles', 'rights', 'running', 'evidenced'] as const;
export type OrgStage = (typeof ORG_STAGES)[number];

/**
 * The stage comes from the entity check alone and each step needs the one before it. It is a label, not a score.
 * The last step needs all six at Yes with the evidence noted for each.
 */
export function orgStage(check: OrgCheck = {}): OrgStage {
  const yes = (...ids: OrgItem[]) => ids.every((id) => check[id]?.answer === 'yes');
  if (!yes('policy')) return 'starting';
  if (!yes('executive', 'committee')) return 'principles';
  if (!yes('register', 'literacy', 'incident')) return 'rights';
  return ORG_ITEMS.every((id) => check[id]!.note.trim()) ? 'evidenced' : 'running';
}

export interface OrgRollup {
  /** Use cases counted, and those left out: retired, not assessed, no AI at runtime, or prohibited. */
  counted: number; left: number;
  themes: { theme: Control['theme']; counts: EvidenceSummary }[];
  /** Controls most often at Gap, most frequent first (up to five). */
  topGaps: { control: Control; n: number }[];
}

export function orgRollup(cases: UseCase[], frameworks: FrameworkId[]): OrgRollup {
  const themes = THEMES.map((theme) => ({ theme: theme as string, counts: evidenceSummary([], {}) }));
  const gaps = new Map<Control, number>();
  let counted = 0;
  for (const uc of cases) {
    const r = computeTier(uc.answers);
    if (uc.status === 'retired' || !aiInScope(uc.answers) || !r.quickComplete || r.tier === 'unacceptable') continue;
    counted++;
    for (const c of applicableControls(r.tier, uc.answers, frameworks)) {
      const status = uc.evidence?.[c.id]?.status || 'unset';
      themes.find((x) => x.theme === c.theme)!.counts[status]++;
      if (status === 'gap') gaps.set(c, (gaps.get(c) ?? 0) + 1);
    }
  }
  const topGaps = [...gaps].map(([control, n]) => ({ control, n })).sort((a, b) => b.n - a.n || a.control.id.localeCompare(b.control.id)).slice(0, 5);
  return { counted, left: cases.length - counted, themes, topGaps };
}
