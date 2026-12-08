# ADR 027: Four decree-law controls, switched on by a "legal effects" answer

**Status:** accepted, 2026-12-08

**Context.** The decree-law reports name duties the kit did not cover: a notice when AI had a substantive role in a
decision with legal effects, review rights that need a record of each case, no discretionary power for AI, and risk
assessment during use. Notice and records only matter where such decisions exist.

**Decision.** Add CTL-TRA-10, CTL-ACC-12, CTL-HUM-12 and CTL-MON-11, unverified until the official text is read. Add an
unscored context question, `legal_effect`. Controls gain two optional conditions: `requires` (an extra gate) and
`also_if` (applies at any tier). A Yes turns on TRA-10 and ACC-12 (`requires`) and HUM-02 and HUM-12 (`also_if`).

**Alternatives.** A scored question or trigger: rejected, it would move locked fixtures; scoring stays untouched. A
new tier: rejected, the duty depends on the decision, not the risk level.

**Consequences.** Existing assessments see two new controls at Limited and above (CTL-HUM-12, CTL-MON-11), only when the decree
is a selected framework. Open: should a Yes also raise the tier, and should the new controls carry NIST references?
