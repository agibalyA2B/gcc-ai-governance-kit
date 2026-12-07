# ADR 020: An agent launch checklist tied to release stages

**Status:** accepted, 2026-12-07

**Context.** The controls say what good looks like and the release ladder sets the pace. Neither gives a team a short
list to finish before the next stage. Voice agents also need checks that text agents do not.

**Decision.**
- 16 checks in four groups: release, before acting alone, operating conditions, and voice. They are data
  (`data/launch-checklist.json`), in English and Arabic, checked against a schema.
- Each check names the evidence to show, the controls it supports and the release stage it must be complete for
  (Shadow, Assisted or Bounded).
- Voice checks apply only to voice use cases.
- Log retention is a period the organisation sets. The kit does not set one.
- The checks are written from the kit's own controls and release-ladder guide. They add no framework references.

**Alternatives.** New controls for each check: rejected, because most restate a control at launch time. A template file
only: rejected, because it could not warn when a stage runs ahead of its checks.

**Consequences.** Status and note are saved on the use case. The evidence map stays the record of control status: a check
marked Complete still counts as open while a linked control is at Gap. Open checks join the ADR 016 banner, including
checks nobody has answered, so a deployment already at Shadow or later sees it until they are done. The checklist never changes the tier, the
autonomy level or the action ceilings.
