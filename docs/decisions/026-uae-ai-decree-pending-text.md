# ADR 026: Map the UAE federal AI decree-law before its official text is read

**Status:** accepted, 2026-12-08

**Context.** On 8 Dec 2026 the UAE government announced a federal decree-law on the use of AI in federal entities. It
binds the kit's core audience. Only news reports exist so far: no decree number, no article numbers, and the
legislation portal could not be read. The kit's rule is that nothing is shown as verified until its source is read.

**Decision.** Add an eleventh framework, `uae_ai_decree`, and map the controls that fit what the reports say. Until
the text is read, references use ten fixed topic names (the schema allows no article numbers), every such reference
is labelled "Needs verification" on screen, in the report and in every export, and each row names the news sources.
Rows keep their own verified status for the references that were checked.

**Alternatives.** Waiting for the text: rejected, users need the mapping now. Marking whole rows unverified: rejected,
it would hide nine rows whose other references were checked.

**Consequences.** When the text is published: replace topics with articles, remove the framework from
`PENDING_FRAMEWORKS`, update the notes and date. Tiers do not change.
