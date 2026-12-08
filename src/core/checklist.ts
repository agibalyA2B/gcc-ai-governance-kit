import data from '../../data/launch-checklist.json';
import type { EvidenceMap } from './evidence';
import type { Answers } from './scoring';
import { STAGES, type Stage } from './stage';

/** Agent launch checklist (ADR 020): checks to finish before a release stage, each linked to controls in the crosswalk. */
export const CHECK_GROUPS = ['release', 'alone', 'conditions', 'voice'] as const;
export type CheckGroup = (typeof CHECK_GROUPS)[number];
export interface CheckItem {
  id: string; group: CheckGroup;
  /** Release stage this item must be complete for. */
  gate: 'shadow' | 'assisted' | 'bounded';
  channel?: 'voice';
  /** Shown only when every condition matches an answer (ADR 029). */
  requires?: { q: string; in: string[] }[];
  controls: string[];
  text_en: string; text_ar: string; evidence_en: string; evidence_ar: string;
}
export const CHECKLIST = data as CheckItem[];

/** How people reach the AI. Only decides whether the voice checks show; never scored. */
export const CHANNELS = ['text', 'voice', 'none'] as const;
export type Channel = (typeof CHANNELS)[number];
export const normaliseChannel = (v: unknown): Channel | undefined => ((CHANNELS as readonly unknown[]).includes(v) ? (v as Channel) : undefined);

export const CHECK_STATUSES = ['complete', 'incomplete', 'na'] as const;
export type CheckStatus = (typeof CHECK_STATUSES)[number];
export interface CheckEntry { status: CheckStatus | ''; note: string }
export type CheckMap = Record<string, CheckEntry>;
const MAX_NOTE = 1000;

/** Cleans stored or imported checks: unknown ids, bad statuses and empty entries are dropped, notes are capped. */
export function normaliseChecks(raw: unknown): CheckMap | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const out: CheckMap = {};
  for (const { id } of CHECKLIST) {
    const v = (raw as Record<string, unknown>)[id] as Partial<CheckEntry> | null | undefined;
    if (!v || typeof v !== 'object') continue;
    const status = (CHECK_STATUSES as readonly unknown[]).includes(v.status) ? (v.status as CheckStatus) : '';
    const note = typeof v.note === 'string' ? v.note.slice(0, MAX_NOTE) : '';
    if (status || note.trim()) out[id] = { status, note };
  }
  return Object.keys(out).length ? out : undefined;
}
export const setCheck = (map: CheckMap = {}, id: string, patch: Partial<CheckEntry>): CheckMap | undefined =>
  normaliseChecks({ ...map, [id]: { ...map[id], ...patch } });

export interface CheckState { item: CheckItem; entry: CheckEntry; done: boolean; /** Applicable linked controls at Gap although the check is marked Complete. */ conflicts: string[] }

/**
 * The checks for one channel and set of answers. The evidence map wins: a Complete check with a linked control at Gap
 * is not done.
 */
export function checkStates(channel: Channel | undefined, checks: CheckMap = {}, evidence: EvidenceMap = {}, applicable: Set<string>, answers: Answers = {}): CheckState[] {
  const shown = (i: CheckItem) => (!i.channel || i.channel === channel) && (i.requires ?? []).every((c) => c.in.includes(answers[c.q]));
  return CHECKLIST.filter(shown).map((item) => {
    const entry = checks[item.id] ?? { status: '' as const, note: '' };
    const conflicts = entry.status === 'complete' ? item.controls.filter((c) => applicable.has(c) && evidence[c]?.status === 'gap') : [];
    return { item, entry, conflicts, done: entry.status === 'na' || (entry.status === 'complete' && !conflicts.length) };
  });
}

/** Checks that should be done by the current release stage and are not. A check nobody has answered is not done. */
export function openAtStage(states: CheckState[], stage: Stage | undefined): CheckState[] {
  return stage ? states.filter((s) => !s.done && STAGES.indexOf(s.item.gate) <= STAGES.indexOf(stage)) : [];
}
