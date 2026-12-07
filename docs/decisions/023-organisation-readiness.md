# ADR 023: Organisation readiness as a label and counts, not a score

**Status:** accepted, 2026-12-07

**Context.** The kit answers "is this use case ready?". Leaders also ask "are we ready?". A maturity score would compete
with the risk tier and invite arguments about weights.

**Decision.**
- A new Organisation tab with six questions, answered Yes, Partly or No with a note on the evidence: approved AI policy,
  accountable executive, AI committee, AI register, staff AI literacy, AI incident process.
- A stage label from those answers only: Starting; Principles agreed (policy); Decision rights set (plus executive and
  committee); Operating model running (all six); Running, with evidence (all six, each with its evidence noted).
- Evidence counts by theme across the register, and the five controls most often at Gap. Retired, unassessed, non-AI
  and prohibited use cases are left out. Each deployment counts once.
- The check is saved with the register backup as an optional block.

**Alternatives.** A weighted maturity score: rejected. Mapping to a published maturity model: rejected, because the
levels do not line up with the kit's controls.

**Consequences.** The stage never changes a tier or a control. Restoring an older backup keeps the current check.
