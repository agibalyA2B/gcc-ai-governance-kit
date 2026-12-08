# ADR 029: A decision trace drill in the launch checklist

**Status:** accepted, 2026-12-08

**Context.** A review or appeal needs the record of one case fast: what the AI did, who approved, and what the person
was told (CTL-ACC-12, CTL-TRA-10). Teams usually find out that this record is incomplete only when an appeal arrives.

**Decision.** Add LC-ACT-07: pick one real decision from the pilot and retrieve the AI step, the approver and the exact
notice within 10 minutes. It sits with the checks for acting alone and must be complete before Bounded autonomy, like
the other record checks. Checklist items gain an optional `requires` condition; this one shows only when the AI has a
substantive role in decisions with legal effects.

**Alternatives.** Showing it for every use case: rejected, most have no notice to retrieve. Gating at Assisted:
rejected, the pilot must first produce real decisions to trace.

**Consequences.** Existing checklists are unchanged unless the legal-effects question is answered Yes. The 10-minute
limit is a drill target, not a legal deadline.
