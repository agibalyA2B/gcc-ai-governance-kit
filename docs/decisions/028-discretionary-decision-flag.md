# ADR 028: A "discretionary decision" flag in the action matrix

**Status:** accepted, 2026-12-08

**Context.** The decree-law reports say AI may analyse and recommend but may not exercise an entity's discretionary
powers, and that using AI is not a delegation of those powers. The action matrix could already block an action, but
nothing marked which actions involve judgement.

**Decision.** Each action that takes effect (classify, update, communicate, decide) gets a "Discretionary decision"
tick. A ticked action is capped at Needs approval, like the existing tier and reversibility caps, so Allowed is refused
with the usual warning. Recommend and draft cannot be ticked. When decisions have legal effects or any action is
ticked, the brief states that AI use is not a delegation of the entity's powers. A new critical warning fires when
decisions have legal effects and Decide is still Allowed.

**Alternatives.** A sector field that turns the rule on for federal entities only: deferred, it adds a question for
everyone; the cap is good practice in any sector.

**Consequences.** Old registers load unchanged; the flag is optional. Tiers and autonomy levels do not change.
