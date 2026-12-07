# ADR 025: Map DIFC Regulation 10

**Status:** accepted, 2026-12-07

**Context.** DIFC Regulation 10 is a binding rule in the GCC written for autonomous and semi-autonomous systems that
process personal data. The kit mapped UAE federal and Dubai sources but not this one.

**Decision.** Add a tenth framework, `difc_reg10`, with references on eleven controls. Each was checked against the
official consolidated text. Where the fit was unclear, the control has no reference, and the content audit says why.

**Alternatives.** Marking doubtful rows `needs-verification`: rejected, because the doubt is about fit, not about the
source. New controls for certification and the Autonomous Systems Officer: rejected for now, because they bind only
high-risk processing under DIFC law, and most users are outside it.

**Consequences.** Users who select only this framework see eleven controls at most, which is not full coverage of
Regulation 10. A saved framework selection stays as it was; new users start with all ten. Tiers do not change.
