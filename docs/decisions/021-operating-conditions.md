# ADR 021: Operating conditions are recorded, not scored

**Status:** accepted, 2026-12-07

**Context.** Two things change how safe an agent is in practice: how long it runs before a person sees the result, and
how open its inputs are. A voice agent on live calls differs from a bot reading a fixed form, even at the same tier.

**Decision.**
- Each action row gets an optional "longest time before a person sees it": each step, one case or call, a day, longer.
- Each use case gets an optional input type: closed form, open text or open speech.
- Both appear in the brief. Neither changes the tier, the autonomy level or an action ceiling.
- One new warning: a High-tier use case where an action runs alone for a day or longer. Recommendations and drafts do
  not count, because they change nothing until a person uses them.
- Open text or speech also triggers the existing Arabic-dialect warning, instead of a second warning on the same point.

**Alternatives.** A scored question: deferred, because it would move the locked reference cases and needs its own
review.

**Consequences.** Older registers load unchanged. Unset values never trigger a warning.
