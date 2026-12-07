import { longRuns, type ActionId, type MatrixResult } from './actions';
import type { Answers, Tier } from './scoring';
import { ACTING_STAGES, type Stage } from './stage';

/**
 * "Not defensible as designed" (ADR 022): the design asks for more than any oversight setting in the kit covers.
 * - stage: an acting release stage, but the use case is at level 4 or every action is blocked;
 * - run: a High-tier action that takes effect runs alone for a day or longer;
 * - ceiling: a saved setting asks for more than the ceiling on an action that is hard to reverse.
 */
export type VerdictReason = 'stage' | 'run' | 'ceiling';
export interface VerdictItem { reason: VerdictReason; actions: ActionId[] }

const TAKES_EFFECT: ActionId[] = ['update', 'communicate', 'decide'];

/** Empty when the design is defensible. Prohibited uses get nothing: no change of design makes them acceptable. */
export function verdict(tier: Tier, m: MatrixResult, answers: Answers, stage?: Stage): VerdictItem[] {
  if (tier === 'unacceptable') return [];
  const out: VerdictItem[] = [];
  if (stage && ACTING_STAGES.includes(stage) && (m.level === 4 || m.rows.every((r) => r.permission === 'blocked'))) out.push({ reason: 'stage', actions: [] });
  const runs = longRuns(tier, m.rows);
  if (runs.length) out.push({ reason: 'run', actions: runs.map((r) => r.id) });
  const hard = !!answers.reversibility && answers.reversibility !== 'easy';
  const over = m.rows.filter((r) => r.loosened && (r.reversible === 'no' || (hard && TAKES_EFFECT.includes(r.id))));
  if (over.length) out.push({ reason: 'ceiling', actions: over.map((r) => r.id) });
  return out;
}
