# Changelog

## 0.7.0 (date set at release)
The UAE federal decree-law on AI in federal entities: a new framework, four controls, a discretionary-decision rule in
the action matrix, a decision trace drill and a bilingual decision notice. The decree's official text was not yet
available, so all of it is labelled "Needs verification" until the text is read. Scoring, weights, triggers and tiers
are unchanged, and 0.6 registers still load.

**If you upgrade:** a saved framework selection stays as it was; tick the UAE AI decree to see its references and the
four new controls. Use cases at Limited and above then show CTL-HUM-12 and CTL-MON-11.

- **UAE federal AI decree-law.** An eleventh framework for the decree-law on the use of AI in federal entities,
  announced on 8 Dec 2026. Nine existing controls cite it. Its official text was not available yet, so every reference
  is a topic from the government announcement, never an article number, and is labelled "Needs verification" on
  screen, in the report and in the exports (ADR 026).
- **Four controls from the decree-law.** A notice inside the decision itself when AI had a substantive role in a
  decision with legal effects (CTL-TRA-10), a decision record for each case that a review can retrieve (CTL-ACC-12),
  no discretionary power for the AI (CTL-HUM-12) and risk re-assessment triggers during use (CTL-MON-11). All four wait
  for the official text, so 60 of 64 controls are verified (ADR 027).
- **Decisions with legal effects.** An optional, unscored question after the quick check. A Yes switches on the
  notice, the decision record, the right to challenge (CTL-HUM-02) and the discretion rule at any tier. Tiers, weights
  and triggers do not change (ADR 027).
- **Discretionary decisions.** Classify, update, communicate and decide can each be ticked as a discretionary decision
  in the action matrix. A ticked action needs a person's approval and can never be set to Allowed. The agent brief then
  states that using AI is not a delegation of the entity's powers, and a new warning fires when decisions with legal
  effects are still set to Allowed (ADR 028).
- **Decision trace drill.** A launch check for AI that shapes decisions with legal effects: pick one real decision
  from the pilot and, within 10 minutes, retrieve the AI step, the approver and the exact notice the person received.
  It must be done before Bounded autonomy (ADR 029).
- **Decision notice template.** Bilingual wording for the notice inside a decision (how AI was used, who decided, the
  main reasons, how to ask for a review) and a review request a person can fill in, with notes for the entity. Brackets
  mark what to fill in; the kit sets no deadlines (ADR 030).
- **Guide and roadmap.** The user guide covers the legal-effects question, reference-level verification labels,
  discretionary decisions and the drill; the About page lists the decree-law announcement. The roadmap puts verifying
  the decree-law first, then the CBUAE guidance note.

## 0.6.0 (2026-12-07)
Before an agent goes live: a launch checklist, operating conditions and a plain verdict when a design cannot be
defended, plus a readiness check for the organisation. Scoring, weights and autonomy levels are unchanged, and 0.5
registers still load.

**If you upgrade:** a deployment already at Shadow or later shows the release-stage warning until its launch checks are
answered.

- **Agent launch checklist.** 16 checks in English and Arabic on the Agent brief step, each with the evidence to show,
  the controls it supports and the release stage it must be complete for. Five are for voice agents and show only when
  the new channel field says voice. Open checks join the release-stage banner, the brief and the XLSX export (ADR 020).
- **Operating conditions.** Each action can record the longest time before a person sees the result, and each use case
  what it has to deal with (closed form, open text or open speech). Both go into the agent brief. A new warning fires
  when a High-risk use case classifies or updates records alone for a day or longer (ADR 021).
- **"Not defensible as designed".** A verdict on the tier screen, the brief and the committee PDF when a design asks for
  more than any oversight setting covers, with the fix for each reason. It makes visible a saved setting above the
  ceiling on a hard-to-reverse action, which was only noted in the matrix before (ADR 022).
- **Organisation tab.** Six questions about policy, accountability, committee, register, literacy and incidents give a
  readiness stage, not a score. Below it: evidence counts by theme across the register and the five controls most often
  at Gap. It prints to PDF and travels with the register backup (ADR 023).
- **Guide and labels.** The user guide covers the fix list, the gap count and the features above. The target picker is
  now labelled "Target framework", so it no longer reads the same as the filter. The EU note gives the Art. 26(6) log
  retention rule as an example, and the release-ladder guide lists two further sources on AI agents.
- **Benefit check (CTL-MON-10).** Predictive and generative AI from Limited tier now has to show that the service got
  better: expected benefit and baseline before go-live, a dated check after, and a continue, change or stop decision.
  Agents keep CTL-MON-09. 60 controls, all verified (ADR 024).
- **Supplier contract terms.** The vendor assessment template asks three more questions: whether the contract says what
  the AI may and may not do, bars training on your data without written agreement, and requires an updated list of
  models, datasets and components. The agent brief's vendor line carries the first two.
- **DIFC Regulation 10.** A tenth framework, for autonomous and semi-autonomous systems that process personal data
  under the DIFC data protection law. Eleven controls cite it, each checked against the official text; what was left
  out, and why, is in the content audit (ADR 025).

## 0.5.1 (2026-11-10)
Corrections and clarity after a practitioner review of 0.5.0. No change to scoring, controls or mappings.

- **Arbitration note corrected.** Ciarb Art. 7.3: the tribunal's power to impose AI disclosure duties applies unless
  the parties agree otherwise, after consulting them. Art. 9.1: if the parties object to an AI tool, the arbitrators
  should not use it; Art. 9.2 (consulting the other arbitrators) added. Re-checked against the guideline (updated
  September 2025).
- **Causa Claims example dated.** The September 2026 gap list now says it has not been re-assessed since, and the
  figures are confirmed at 0.5.0: scoring weights, rules and logic are unchanged since 0.3.
- **Content licence added.** `LICENSE-CONTENT` (CC BY 4.0) covers the templates, data, documentation and interface
  text; `CITATION.cff` lists both licences. The code stays MIT.
- **Coverage stated.** The README and the user guide (EN and AR) say what is mapped (UAE federal, Dubai, SDAIA,
  ISO/IEC 42001, NIST AI RMF, EU AI Act) and what is not yet (Saudi PDPL, Qatar, Bahrain, Oman, Kuwait).
- **Not a system of record.** The README and the user guide say plainly that the kit runs in the browser only, the
  exported file is the record, and there is no audit trail or access control.
- **Verification note.** Beside the 59/59 badge, the README names the two UAE sources with no public URL: the
  Government Services Data Sharing Policy and the Agentic AI National Reference.
- **Roadmap refreshed.** Binding instruments first: DIFC Regulation 10 and the CBUAE guidance note (February 2026).

## 0.5.0 (2026-11-09)
Where to start: a fix-in-this-order list, a gap count against the framework you work towards, and NIST AI RMF
references on 56 of 59 controls, all verified.

- **NIST AI RMF mapping completed.** 9 more controls now cite a NIST AI RMF 1.0 subcategory, so 56 of 59 controls
  map to NIST, and all 59 stay verified. Three have none because no subcategory covers them, and their notes say so:
  telling people about an AI-informed decision, showing which data an agent used, and "Ask once". Every NIST ID is
  checked against the 72 subcategories in NIST AI 100-1.
- **Control dependencies.** 19 links record which control should be in place before another, for example the register
  before re-tiering and event logging before the agent audit trail. Each link and its basis is listed in the content
  audit (ADR 018). They prepare the fix-in-this-order list and never change which controls apply.
- **Fix in this order.** The Controls step and the committee PDF list every control marked Gap or Partly met, with the
  controls it depends on first and any unfinished prerequisite named beside it. It updates as you record evidence.
- **Target-framework gap count.** Pick one framework (for example the UAE CSC AI Security Policy, ISO/IEC 42001 or
  NIST AI RMF) and see how many of the kit controls mapped to it are still at Gap or Partly met for this use case.
  With NIST it is grouped by Govern, Map, Measure and Manage. It is shown on the Controls step, in the committee PDF
  and as an XLSX sheet, and it is labelled as a count of kit controls, not a conformity assessment (ADR 019).
- **Fix: filter menus no longer push the Controls page sideways on a phone** (seen in Arabic at 390 px).

## 0.4.1 (2026-10-16)
Every reference now links to its official source, and two UAE frameworks join the crosswalk.

- **Every reference links to its official source.** Each framework reference on a control (for example "UAE: Human
  oversight" or "NIST: GOVERN 2.1") now opens the primary official document in a new tab: the UAE Legislation portal,
  the Cabinet announcement and the EGSEP agentic guide, Dubai AI Ethics, SDAIA, the ISO page (the standard is
  paywalled), NIST AI 100-1 and the EU AI Act on EUR-Lex. Two UAE documents with no public URL show an info marker
  instead. Suggested by the AI Safety UAE community.
- **Two new UAE frameworks: PDPL and the CSC AI Security Policy.** Controls now also map to the UAE Personal Data
  Protection Law (Federal Decree-Law 45/2021; 8 controls, by article) and the UAE Cyber Security Council's National
  Cyber Security Policy for AI v1.1 (15 controls, by policy statement). Both were read in full and every reference
  checked; PDPL's carve-out for government entities is explained in the content audit. Suggested by the AI Safety UAE
  community.

## 0.4.0 (2026-10-15)
From assessment to delegation: what an AI may do per action, a brief for the committee and the delivery team, and
the evidence to earn autonomy step by step.
- **Action matrix.** For six actions (classify or route, recommend, draft, update an internal record, communicate with
  the customer or citizen, decide or trigger an irreversible action), the kit pre-fills Allowed, Needs approval or
  Blocked from the recommended autonomy level and the tier. Rows can be tightened, never loosened, and take optional
  limits, reversibility and an approver role. The backup now records `kitVersion` and `exportedAt`. See ADR 014.
- **Agent brief.** A new step after Controls turns the assessment into a six-block delegation brief (intent and
  outcome, context, constraints, authority, evidence, done), as a committee annex or an engineering handover spec, in
  English and Arabic, to copy or download as Markdown. Evidence is four records (manifest, authorisation, each
  consequential action, outcome) adapted from M. A. Hasbini and A. Seow, *Accountability for AI agents: from code
  signing to evidence* (2026, CC BY 4.0), each linked to existing controls. Only the bad-practice warnings that a use
  case's answers point to are shown, each with a platform requirement and a manual fallback. Level 4 gets a readiness
  explanation instead. The brief is a contract, not an enforcement mechanism. See ADR 015.
- **Release stage.** Each deployment can record its stage on the release ladder (Pre-pilot, Replay, Shadow, Assisted,
  Bounded autonomy, Controlled expansion) with the date it was set. A banner warns when the stage is Bounded or
  Expansion while a stop-switch, logging or oversight control is marked Gap. The templates pack adds a one-page release
  contract in English and Arabic. See ADR 016.
- **Sector note: the EU AI Act, EN 18286 and GCC organisations,** with an optional "Could this AI reach the EU?"
  question that links to it and never changes the tier. See ADR 017 and `docs/sector-notes/eu-ai-act-en-18286.md`.
- **New control CTL-HUM-11, oversight effectiveness.** Evidence that human review catches errors, not only that it
  happens. See ADR 013.
- **All control references verified.** The 8 rows that cite the UAE AI Charter were checked against the official
  Charter page on the UAE Legislation portal. One principle name was corrected: "Promoting AI awareness for an
  inclusive future" (was "...inclusive society"). See the content audit.
- **Guide: the autonomy release ladder.** How a use case earns its recommended autonomy level on evidence rather than
  on the calendar: historical replay, live shadow (decision and execution), an assisted stage designed to expose
  automation bias, bounded autonomy, and controlled expansion. Autonomy is granted per action, errors are weighted by
  severity, and release follows a written contract with pass, conditional pass, fail or not-yet-demonstrated outcomes.
  See `docs/guides/autonomy-release-ladder.md`.

## 0.3.1 (2026-10-03)
More features requested by community testers.
- **Per-deployment profiles.** One product can have several deployments (for example internal, SaaS and agent), each
  assessed separately. The register groups them under the product and shows its highest tier. "Add deployment" copies
  a use case as a new deployment. See ADR 011.
- **Import a filled register (.xlsx or .csv).** Teams that fill the register template in Excel can bring it into the
  app. Columns are matched by field name, answers can be option ids or their English or Arabic labels, unrecognised
  values are counted rather than guessed, and tiers are always recomputed. The register template gains `product` and
  `deployment` columns. See ADR 012.
- **Private-sector examples.** Six illustrative use cases load in one click: HR, Marketing, Sales, Finance, Supply
  chain and construction claims.
- **Level 4 explained.** Wherever the matrix's "not suitable yet" appears, the kit adds: "Not ready for autonomy yet.
  This is about readiness, not whether AI can help."
- **Updated answer notes for commercial tools**, from **Syed Hasan**'s revised notes, with thanks: when a solution has
  no AI at runtime, the rule for unapproved company decisions, personal-data minimisation as a real lever, and not
  softening the complexity answer.
- **Worked example: Causa Claims.** A founder assessed his construction-claims AI product in three deployment
  profiles; the example shows why personal-data minimisation was the lever and why the autonomous-notice agent was
  never shipped. Contributed and reviewed by **Syed Hasan**, founder of Causa Claims, with thanks. See
  `docs/worked-examples/causa-claims.md`.
- **Sector note: AI use and disclosure in arbitration.** What the Ciarb *Guideline on the Use of AI in Arbitration
  (2025)* means for AI tools that prepare claims and submissions, and what to record per matter. Paraphrased with
  article references only. Reviewed for accuracy by **Syed Hasan**. See `docs/sector-notes/arbitration-ai-disclosure.md`.

## 0.3.0 (2026-09-28)
Features requested by community testers of 0.2.x.
- **Control-evidence map.** Each applicable control now takes a status (Met, Partly met, Gap or N/A) and an evidence
  note, with a running tally. Evidence is saved per use case, kept in backups, and printed in the committee report and
  the XLSX and CSV exports. Registers saved by earlier versions still load. See ADR 008.
- **What would lower your tier.** The tier card shows the tier you would reach by closing operational gaps (hosting,
  cross-border data, bias and security testing, monitoring, incident handling, disclosure), with the points each fix
  saves. When the tier would not move, it explains that the cause is structural. The committee report shows the tier
  after operational fixes. Scoring is unchanged. See ADR 009.
- **Two new security controls**, split out of CTL-SEC-02: CTL-SEC-09 red-team and jailbreak testing, and CTL-SEC-10
  model supply chain security. Both are verified against NIST AI 100-1, the NIST-hosted ISO/IEC 42001 crosswalk and
  the EU AI Act. The totals are now 58 controls, 50 verified. See ADR 010.
- **Three new templates** in Arabic and English (XLSX, CSV, Markdown): a vendor AI risk assessment that extends
  CTL-ACC-06, an AI governance committee charter, and a RACI matrix.
- **Answer notes for commercial and B2B tools** under the relevant questions, adapted from answer-mapping notes by
  **Syed Hasan**, with thanks.

## 0.2.2 (2026-09-28)
Accuracy and clarity fixes from community testing of 0.2.1.
- **Corrected: autonomy levels now use the official numbering.** Earlier releases numbered recommended autonomy in
  reverse of the UAE AI-assistant priority matrix. The matrix, and now the kit, say level 1 is full autonomous
  execution, 2 supervised autonomy, 3 AI assistance and 4 not suitable yet. The cut-offs now follow the matrix grid:
  low usage or high complexity gives level 4, and otherwise readiness decides. If you noted a level from 0.2.1 or
  earlier, or built on the old numbering, please reassess. See ADR 006, which supersedes ADR 004.
- **Prioritisation answers no longer read as risk.** Low/Medium/High become descriptive labels (for example Ready,
  Partly ready, Not ready), and a note says these are not risk questions.
- **Clearer tier card.** It says the tier comes from the 8 quick-check questions and that skipping the optional
  sections never raises it. The deep-dive and prioritisation headers carry an Optional badge.
- **New scope question:** "Does the solution use AI when it runs?" If not, the kit shows that AI governance controls
  don't apply and gives general software quality and security pointers instead of a tier. See ADR 007.
- **New impact option for company-to-company decisions** (claims, contract positions, commercial or credit decisions
  on firms), with a rule that makes such decisions High when no person approves each one. Two new calibration cases
  are locked as tests. ADR 002 is amended.
- **Actionable level 4.** When a service is not suitable for AI yet, the card and the committee report list concrete
  steps: simplify the process, check the case for AI, improve data and systems, name an owner, then reassess.
- The register template gains a `runtime_ai` column; the guide, screenshots and PDFs are refreshed.

## 0.2.1 (2026-09-27)
UX fixes from feedback on 0.2.0.
- **English by default.** The site now always opens in English; the عربي toggle switches to Arabic and is remembered.
  See ADR 005.
- **The questionnaire is the obvious path.** Home shows three steps (add a use case, answer 8 questions, get your
  tier, controls and PDF) with one *Start your first assessment* button. Backup and restore move into a *Save or
  restore* menu, and import is now *Restore a saved register (.json)*. The Templates page is reframed as the offline
  option and says that no upload is needed.
- **User guide.** A new in-app Guide page in Arabic and English, with screenshots, that prints to A4. It is also
  available as `docs/USER-GUIDE.pdf` and `docs/USER-GUIDE-ar.pdf`.
- Fixed: on phones, the register table no longer makes the whole page scroll sideways.

## 0.2.0 (2026-09-27)
- New framework: **UAE Code for Government Services and Zero Bureaucracy**, adopted by the UAE Cabinet in April 2026.
  It is cited together with the federal agentic-AI service design guide, the Agentic AI National Reference (July 2026)
  and the Government Services Data Sharing Policy (May 2026).
- 13 new controls, mostly agentic:
  - governance review and an approved scope document for each agent;
  - classification against the national agentic definition;
  - specific approval for each action, and one-step revocation of permissions;
  - handover to a person with full context, and explicit consent before payment;
  - "ask once", authoritative data sources, and disclosure of the data an agent used;
  - an identity and authority check before each action;
  - KPIs and a continue/stop decision for each agent.
- 21 existing controls now cite the new UAE sources. The totals are 56 controls, 48 verified.
- New **recommended autonomy** feature: three prioritisation questions (usage, complexity, readiness), from the UAE
  AI-assistant priority matrix, recommend an autonomy level. A warning shows when the design exceeds it. See ADR 004.
- The agentic-AI help text now follows the national definition.
- Resolved: the April 2026 UAE Cabinet target to deploy agentic AI across 50% of government sectors and operations within
  two years is now cited.

## 0.1.0 (2026-09-27)
First public release.
- Browser-only AI use-case register with JSON/XLSX export and import.
- Two-level risk questionnaire (8 quick + 10 deep-dive questions), including four agentic-AI factors.
- Explainable hybrid tiering aligned to SDAIA's four risk levels, with named minimum-tier rules and six locked
  calibration fixtures.
- 43 controls across six themes, mapped to the UAE AI Charter, Dubai AI Ethics, SDAIA, ISO/IEC 42001 (clause numbers
  only), NIST AI RMF and the EU AI Act; 35 verified against official sources.
- Control exports (CSV, XLSX with RTL for Arabic) and a committee-ready A4 risk summary.
- Templates pack in Arabic and English (XLSX, CSV, Markdown).
- Full Arabic/English interface with right-to-left layout; self-hosted fonts; works offline once loaded.
