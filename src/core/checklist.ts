import data from '../../data/launch-checklist.json';

/** Agent launch checklist (ADR 020): checks to finish before a release stage, each linked to controls in the crosswalk. */
export const CHECK_GROUPS = ['release', 'alone', 'conditions', 'voice'] as const;
export type CheckGroup = (typeof CHECK_GROUPS)[number];
export interface CheckItem {
  id: string; group: CheckGroup;
  /** Release stage this item must be complete for. */
  gate: 'shadow' | 'assisted' | 'bounded';
  channel?: 'voice';
  controls: string[];
  text_en: string; text_ar: string; evidence_en: string; evidence_ar: string;
}
export const CHECKLIST = data as CheckItem[];
