# ADR 024: Add a benefit check control

**Status:** accepted, 2026-12-07

**Context.** CTL-MON-09 asks for KPIs, a baseline and a continue/stop decision, but only for agents. Predictive and
generative systems had monitoring (CTL-MON-01) and periodic risk review (CTL-MON-05), and nothing asked whether the
service actually got better.

**Decision.** Add CTL-MON-10, benefit check after go-live, for predictive and generative AI from Limited. References:
NIST MAP 3.1 (expected benefits documented) and MANAGE 1.1 (does the system achieve its purpose, and should it
proceed), ISO/IEC 42001 A.6.2.6, and Code 2.1 (periodic KPIs for AI tools with corrective action). The agent brief
lists it under the outcome record.

**Alternatives.** Widening CTL-MON-09 to all AI: rejected, because some of its UAE references are for agents only. Citing
NIST MEASURE 4.3: rejected, because it covers performance changes found through consultation and field data on risk,
so it fits only partly.

**Consequences.** 60 controls, all verified; 57 cite NIST. Existing predictive and generative use cases from Limited
tier gain one control with no status recorded yet. Tiers do not change.
