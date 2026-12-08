# Content audit: control crosswalk

Audit of `data/crosswalk.json`, carried out on 27 Sep 2026. The UAE Charter names were confirmed on 15 Oct 2026, which
completed the audit. A row is marked **verified** only when every reference in it
was checked against an official source fetched on that date. Rows that fail this test ship with `verified: false` and a
`needs-verification:` note, and the app labels them as such. One exception (ADR 026): references to a framework whose
official text has not been published or read yet are labelled "Needs verification" on the reference itself, and the
row's own status covers only the references that were checked.

## Summary

| Theme | Controls | Verified |
|---|---|---|
| accountability | 12 | 11 |
| transparency | 10 | 9 |
| data | 9 | 9 |
| human-oversight | 12 | 11 |
| safety-security | 10 | 10 |
| monitoring | 11 | 10 |
| **Total** | **64** | **60 (94%)** |

- 4 controls were added on 8 Dec 2026 from the announcement of the UAE federal AI decree-law (see ADR 027):
  CTL-ACC-12, CTL-TRA-10, CTL-HUM-12 and CTL-MON-11. They cite only the decree, are **not verified** and carry a
  `needs-verification:` note until its official text is published and read.

- NIST AI RMF references were completed on 9 Nov 2026: 9 of the 12 controls that had none now cite a subcategory
  from NIST AI 100-1, so 56 of the 59 controls at that date mapped to NIST (57 of 60 since 7 Dec 2026), and every NIST ID is checked against the 72 subcategories in
  Tables 1–4. Three controls have no NIST ref because no subcategory covers them: telling an affected person about an
  AI-informed decision (CTL-TRA-04), showing a customer which data an agent used (CTL-TRA-08) and "Ask once"
  (CTL-DAT-09). A nearest-fit ref was considered for the first two (MEASURE 2.8) and rejected on review: it is about
  examining transparency risk, not informing people.
- 13 controls were added on 27 Sep 2026 from the UAE federal government-services sources (see "UAE Government
  Services Code framework" below): CTL-ACC-09, CTL-ACC-10, CTL-ACC-11, CTL-TRA-08, CTL-TRA-09, CTL-DAT-08, CTL-DAT-09,
  CTL-HUM-07, CTL-HUM-08, CTL-HUM-09, CTL-HUM-10, CTL-SEC-08 and CTL-MON-09. All 13 are verified.
- 17 controls apply only to agentic AI: CTL-ACC-08, CTL-ACC-09, CTL-ACC-10, CTL-TRA-08, CTL-TRA-09, CTL-HUM-04,
  CTL-HUM-05, CTL-HUM-06, CTL-HUM-07, CTL-HUM-08, CTL-HUM-10, CTL-SEC-04, CTL-SEC-05, CTL-SEC-08, CTL-MON-03,
  CTL-MON-08 and CTL-MON-09. All 17 are verified.
- 2 controls were added on 28 Sep 2026 by splitting AI security testing out of CTL-SEC-02 (see ADR 010):
  CTL-SEC-09 (red-team and jailbreak testing) and CTL-SEC-10 (model supply chain security). Both are verified.
- 1 control was added on 7 Dec 2026 (see ADR 024): CTL-MON-10, benefit check, for predictive and generative AI.
  MEASURE 4.3 was considered and left out because it fits only partly. Verified.
- 3 controls apply to generative and agentic AI (CTL-DAT-09, CTL-HUM-09, CTL-SEC-09), all verified.
- 4 controls apply only to generative AI (CTL-TRA-02, CTL-DAT-06, CTL-DAT-07, CTL-SEC-03), all verified.
- 35 controls cite the UAE Government Services Code framework (`uae_gov_code`): 21 earlier rows, the 13 added on
  27 Sep 2026 and CTL-MON-10.
- 8 rows carry a UAE Charter principle name. They were held back as unverified until 15 Oct 2026, when the names were
  checked against the official Charter page (see "What could not be verified" below). One name was corrected.

## UAE federal AI decree-law (added 8 Dec 2026, official text pending)

Source so far: news reports of the government announcement on 8 Dec 2026 (WAM, UAE Barq, Al-Quds, CNN Business
Arabic, all linked in the rows). The decree number and articles were not given, and the legislation portal blocks
automated reading. Every reference is therefore a topic name, never an article, and is labelled "Needs verification".
The reports say the decree covers federal entities, their committees and anyone performing federal government work,
and not the private sector or the free zones.

| Control | Topic (from the reports) |
|---|---|
| CTL-ACC-02 Named accountable owner | Entity stays responsible |
| CTL-ACC-04 Impact assessment before approval | Risk classification before use |
| CTL-MON-05 Periodic review and re-tiering | Risk classification during use |
| CTL-HUM-01 Defined human oversight model | Human review proportionate to risk |
| CTL-HUM-11 Oversight effectiveness | Human review proportionate to risk |
| CTL-TRA-04 Notify people of AI-informed decisions | Notice of substantive AI role |
| CTL-HUM-02 Right to challenge a decision | Grievance and appeal rights |
| CTL-DAT-03 Privacy review and data minimisation | Data limited to purpose |
| CTL-SEC-02 AI-specific security assessment | Confidentiality and cybersecurity |

New controls citing it (not verified): CTL-ACC-12 (Grievance and appeal rights; Entity stays responsible), CTL-TRA-10
(Notice of substantive AI role), CTL-HUM-12 (No discretionary power for AI; Not a delegation of powers) and CTL-MON-11
(Risk classification during use). No other framework is mapped on them yet.

**Left out.** CTL-TRA-03 (explanation on request): the reports mention notice and review rights, not an explanation,
so the fit is not shown. The Cabinet's implementing controls are a watch item: they will be mapped when published.

## DIFC Regulation 10 (added 7 Dec 2026)

Source: DIFC Data Protection Regulations, Consolidated Version No. 2, in force 1 September 2023, linked from the
Commissioner of Data Protection's pages: <https://assets.difc.com/v1/media/edge/images/dubaiintern0078-difcexperie96c5-production-3253/media/project/difcexperiences/difc/difcwebsite/documents/laws--regulations/data-protection-regulation.pdf>. Regulation 10
was read in full, including its guidance footnotes, and every reference below was checked against the text.

**Scope note.** Regulation 10 applies under the DIFC data protection law, and only where an autonomous or
semi-autonomous system processes personal data. It is not UAE federal or Dubai-wide law. The references are shown for
every user, as with the PDPL.

| Control | Regulation 10 |
|---|---|
| CTL-ACC-03 AI use-case register | 10.2.2(g) (register of use cases and processing, available on request) |
| CTL-ACC-04 Impact assessment before approval | 10.2.2(d) (risk and impact assessment for unjust bias or high-risk processing) |
| CTL-TRA-01 Disclose AI interaction | 10.2.2(a) (clear notice at first use of the system) |
| CTL-TRA-03 Explanation on request | 10.3.1(c) (processing explainable to people in non-technical terms) |
| CTL-DAT-03 Privacy review and data minimisation | 10.2.1 (general data protection principles of Art. 9 of the DIFC law, which include minimisation) |
| CTL-DAT-05 Bias and fairness testing | 10.3.1(b) (fair treatment; avoid or mitigate bias) |
| CTL-HUM-01 Defined human oversight model | 10.2.2(d) (the system seeks human intervention where processing may be unfair or discriminatory) |
| CTL-HUM-04 Autonomy limits for agents | 10.3.2(a) (purposes set or approved by people, or set by the system only within human-defined limits) |
| CTL-SEC-02 AI-specific security assessment | 10.3.1(d) (personal data kept secure and confidential; breaches prevented) |
| CTL-MON-01 Performance monitoring with alerts | 10.3.1(e) (governance and control frameworks for monitoring the system) |
| CTL-MON-05 Periodic review and re-tiering | 10.3.1(e) (regular review or audit of systems and processes) |

Deliberately not mapped:
- **10.3.3, high-risk processing.** It needs certification and an Autonomous Systems Officer. No kit control asks for
  either, and a named business owner (CTL-ACC-02) is not that officer. DIFC's certification guidance (DIFC-DPC-GL-31,
  10 August 2026) says the entity must assess early whether certification is required.
- **10.3.5, complaints.** This is a complaint under the DIFC law, not a review by a person in the organisation, so
  CTL-HUM-02 has no reference.
- **10.2.2(b), the full content of the notice.** Much wider than CTL-TRA-01, which covers only telling people.
- **10.2.2(e) and (f)**, human intervention for government access requests and for Regulation 9. No matching control.

## Sources (all checked 27 Sep 2026)

| Key | Source | Result |
|---|---|---|
| NIST | NIST AI 100-1, AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf | Fetched. Subcategory IDs checked against Tables 1–4. |
| XW | NIST-hosted AI RMF ↔ ISO/IEC 42001 crosswalk: https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf | Fetched. Source for ISO/IEC 42001 numbering (see limitation 2). |
| EU | Regulation (EU) 2024/1689 (AI Act), EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 | Fetched. Article numbers and headings checked. On 28 Sep 2026 EUR-Lex returned empty responses to automated fetching, so Art. 15(5), 25(4) and 55(1)(a) were checked in the same Official Journal text served by the EU Publications Office. |
| GAI | NIST AI 600-1, Generative AI Profile: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | Fetched 28 Sep 2026 and again 9 Nov 2026. Supporting source only (not a `refs` framework): action MS-2.7-007 calls for AI red-teaming; actions MP-5.1-003 and GV-5.1-002 place disclosure of AI use under MAP 5.1 and GOVERN 5.1; action MS-2.8-003 places content provenance under MEASURE 2.8. |
| SDA | SDAIA AI Ethics Principles 2025: https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf | Fetched. Seven principle names checked. |
| DUB | Dubai AI Ethics Principles & Guidelines (PDF): https://www.digitaldubai.ae/docs/default-source/ai-principles-resources/ai-ethics.pdf | Fetched. Principle and sub-principle names checked. |
| — | Dubai AI System Ethics Self-Assessment Tool: https://www.digitaldubai.ae/self-assessment | Fetched (context only; no refs taken from it). |
| — | UAE Charter for the Development and Use of AI: https://uaelegislation.gov.ae/en/policy/details/the-uae-charter-for-the-development-and-use-of-artificial-intelligence and https://ai.gov.ae/ai-charter/ HTTP 403 to scripted fetches on 27 Sep 2026. **Read in a browser on 15 Oct 2026** on the UAE Legislation portal (issued 10 Jun 2024; the ai.gov.ae page no longer exists). Twelve principle names checked. |
| CODE | UAE Code for Government Services and Zero Bureaucracy (كود الإمارات للخدمات الحكومية وتصفير البيروقراطية), adopted by the UAE Cabinet, April 2026. Announcement: https://uaecabinet.ae/en/news/under-directives-of-uae-president-and-in-world-first-mohammed-bin-rashid-reveals-new-uae-government-framework-to-deploy-agentic-ai-across-50-of-government-sectors-operations-within-two-years | Full Arabic text read page by page. Card numbers and requirement wording checked. |
| EGS | Guide to designing government service experiences with agentic AI (دليل تصميم تجارب الخدمات الحكومية بالذكاء الاصطناعي المساعد), Emirates Government Services Excellence Program: https://uaemodel.egsep.ae/agentic_ai_guide_website.html | Read in a browser on 27 Sep 2026 (scripted fetches are blocked). Section numbers §01–§06 checked. |
| DSP | UAE Government Services Data Sharing Policy (سياسة مشاركة بيانات الخدمات الحكومية), May 2026 | Full Arabic text read. Article numbers checked. **No public URL known**, so it is cited in `notes`, not in `source_urls`. |
| AGR | Agentic AI National Reference (الدليل التعريفي للذكاء الاصطناعي المساعد), UAE government, July 2026, 15 pages | Full Arabic text read page by page. PDF page numbers checked. **No public URL known**, so it is cited in `notes`, not in `source_urls`. |

Checking method: each source was downloaded and converted to text. The build script then rejects any NIST ID, ISO
number, EU article or SDAIA/Dubai name that does not appear in the fetched text. After that, each mapping was reviewed
by hand for fit, for example that Art. 14 really covers the ability to stop the system (Art. 14(4)(e)) and that SDAIA
Reliability & Safety really requires human oversight for irreversible decisions.

## Naming conventions used in `refs`

- **Dubai:** the four sub-principles of the Ethics principle (Fairness, Accountability, Transparency, Explainability),
  plus Security ("safe, secure and controllable by humans") and Privacy ("We will respect people's privacy", which sits
  under the Inclusiveness principle).
- **SDAIA:** the seven principle names exactly as published, for example "Accountability & Responsibility".
- **ISO/IEC 42001:** Annex A control numbers only. No ISO text is reproduced.
- **NIST AI RMF:** subcategory IDs, for example "MEASURE 2.11".
- **EU AI Act:** article numbers only. Some cited articles bind providers, or apply to high-risk systems only (Arts. 9–15,
  26, 27, 72, 73, 86). They are cited as the nearest source of the obligation, and this does not mean the Act applies to
  a GCC deployer.
- **UAE Government Services Code framework (`uae_gov_code`)** bundles four UAE federal sources, each with its own
  prefix: "Code N.N" (CODE, the card number), "Agentic Guide §0N" (EGS, the section number), "Data Sharing Policy
  Art. N" (DSP) and "Agentic Reference p.N" (AGR, the PDF page). Code refs are given at card level (for example
  "Code 5.2"), not at requirement level (5.2.7), because the two-column PDF layout scrambles the position of the
  requirement numbers in the extracted text. The card was always confirmed. No source text is reproduced beyond short
  Arabic key phrases in this audit.

## UAE Government Services Code framework: what each citation rests on

Checked on 27 Sep 2026 against the full text of each source. The Arabic phrases are short key phrases from the source.
The paraphrase next to each one is ours.

| Ref | What the source requires (our paraphrase) | Key phrase | Cited by |
|---|---|---|---|
| Code 1.5 | Pre-fill from verified government records; apply "ask once" | «طلب البيانات مرة واحدة» | CTL-DAT-09 |
| Code 1.6 | Show fee details and the total before payment is confirmed | «إظهار القيمة الإجمالية قبل تأكيد الدفع» | CTL-HUM-10 |
| Code 1.7 | When live chat cannot answer, escalate to a specialist and keep the full conversation context | «الاحتفاظ بسياق المحادثة كاملًا» | CTL-HUM-09 |
| Code 2.1 | Periodic KPIs for AI tools with corrective action; runtime monitoring of the AI assistant; governance review before launch for each agent and on change; a review log per agent; a documented continue / modify / stop decision | «مراجعة حوكمة قبل الإطلاق لكل وكيل»، «سجل مراجعة لكل وكيل» | CTL-ACC-05, CTL-ACC-09, CTL-MON-01, CTL-MON-05, CTL-MON-09, CTL-MON-10 |
| Code 2.3 | KPIs per agent covering decision quality, bias and service impact, linked to customer satisfaction, with a continue / modify / stop decision | «مؤشرات أداء شاملة لكل وكيل» | CTL-MON-09 |
| Code 2.4 | Right to object in real time to decisions by an AI agent, with human review | «حق المتعامل في الاعتراض» | CTL-HUM-02 |
| Code 4.5 | Tell the customer clearly when the AI assistant cannot complete the service, with next steps | «تعذر إكمال الخدمة» | CTL-TRA-09 |
| Code 5.1 | Verify the user's identity and permissions before automated actions, including agent actions; restrict actions to approved permissions; review role-based access | «تقييد تنفيذ الإجراءات ضمن الصلاحيات المعتمدة» | CTL-SEC-04, CTL-SEC-08 |
| Code 5.2 | State the data sources used when an agent delivers the service; legal basis or consent when an agent uses data; consent before an agent takes a decision with financial, legal or irreversible effect; withdraw consent in one step | «قبل قيام وكيل الذكاء الاصطناعي بتنفيذ أي قرار» | CTL-DAT-03, CTL-HUM-05, CTL-HUM-07, CTL-HUM-08, CTL-TRA-08 |
| Code 5.3 | Use accurate and complete data for automated decisions, including by an agent | «بيانات دقيقة ومكتملة» | CTL-DAT-02, CTL-DAT-08 |
| Code 5.4 | Reuse data already verified by another entity instead of asking again; an approved, current scope document per agent (services, permissions, decisions it may take alone or must refer to a person); no operation outside scope | «وثيقة نطاق معتمدة ومحدثة لكل وكيل» | CTL-ACC-10, CTL-DAT-09, CTL-HUM-01, CTL-HUM-04 |
| Code 5.5 | Safe-stop triggers per agent; immediate suspension on abnormal behaviour; documented reasons and reactivation conditions | «محفزات الإيقاف الآمن لكل وكيل» | CTL-HUM-06, CTL-MON-08 |
| Code 5.6 | Immutable audit logs that include agent actions and decisions; traceable inputs, decision logic and outputs; clear disclosure that an agent is used; understandable, reviewable AI decisions | «عدم إخفاء استخدام الذكاء الاصطناعي المساعد» | CTL-TRA-01, CTL-TRA-03, CTL-TRA-04, CTL-MON-02, CTL-MON-03 |
| Code 5.7 | Collect only the minimum personal data; keep agent data use within what the service needs; no reuse for other purposes without a new legal basis or consent | «ضمن الحدود اللازمة لتقديم الخدمة» | CTL-DAT-03, CTL-DAT-08, CTL-SEC-04 |
| Code 5.8 | Payments only through secure, approved channels | «قنوات دفع آمنة وموثوقة» | CTL-HUM-10 |
| Code 6.2 | Qualify staff who design, operate or review agent-based services | «تأهيل الكوادر» | CTL-ACC-07 |
| Code 8.2 | A clear route to a person when the AI assistant cannot complete the service; service continuity when an agent cannot execute | «مسار واضح للتحويل إلى تدخل بشري» | CTL-HUM-09, CTL-SEC-06 |
| Code 8.8 | Operational, decision and integration tests before launch; approve results before go-live and block activation without them; retest after changes | «منع التفعيل دون استيفائها» | CTL-ACC-05, CTL-SEC-01 |
| Agentic Guide §02 | Customer control: the customer can stop the assistant or revoke its permission | «التحكم للمتعامل» | CTL-HUM-08 |
| Agentic Guide §03 | Stage rules: ask once; a plan showing actions, data and cost; approval per action, not open permission; handover with full context; payment only after fees are shown and explicit consent; objection from the same place | «الطلب مرة واحدة» | CTL-DAT-09, CTL-HUM-02, CTL-HUM-05, CTL-HUM-07, CTL-HUM-09, CTL-HUM-10, CTL-TRA-08, CTL-TRA-09 |
| Agentic Guide §05 | Required outputs: scope statement, permissions and approvals matrix, baseline and impact KPIs | — | CTL-ACC-10, CTL-HUM-01, CTL-HUM-04, CTL-MON-09 |
| Agentic Guide §06 | Pre-launch readiness gate with auditable evidence: revocation in one step, self-identification, action log, specific approvals, context handover, payment consent, objection path, tests against a baseline | — | CTL-ACC-05, CTL-ACC-09, CTL-DAT-09, CTL-HUM-02, CTL-HUM-07, CTL-HUM-08, CTL-HUM-09, CTL-HUM-10, CTL-MON-03, CTL-MON-09, CTL-SEC-01, CTL-TRA-01 |
| Data Sharing Policy Art. 5 | Share only what is needed and with consent where required; ask once; use only for authorised purposes; no retention for reuse or parallel databases; draw from the golden source | «قواعد بيانات موازية» | CTL-DAT-03, CTL-DAT-08, CTL-DAT-09 |
| Data Sharing Policy Art. 8 | Beneficiary entities: authorised purpose only, draw from golden sources, no parallel databases, do not ask customers for data held in golden records | «الامتناع عن طلب البيانات من المتعاملين» | CTL-DAT-08, CTL-DAT-09 |
| Agentic Reference p.6 | Generative AI: responds to a prompt, keeps no context without memory, uses no external tools to act | — | CTL-ACC-11 |
| Agentic Reference p.7 | Agentic AI definition and its four characteristics; works within defined permissions, governance and human supervision | — | CTL-ACC-11, CTL-HUM-01 |
| Agentic Reference p.8 | Multi-agent supervision: limits on time, budget and steps; stop execution when controls are breached | — | CTL-HUM-04, CTL-MON-08 |
| Agentic Reference p.9 | Multi-agent criteria, including a complete auditable record of all actions and clear accountability for the whole system; common misclassification | — | CTL-ACC-02, CTL-ACC-11, CTL-MON-03 |
| Agentic Reference p.13 | Five-question self-assessment; all five must be "yes" for a system to count as agentic | — | CTL-ACC-11 |
| Agentic Reference p.14 | FAQ: chatbots, avatars, RPA and reply-drafting copilots are not agentic by themselves | — | CTL-ACC-11 |

Candidate controls checked and folded into existing rows rather than added: the right to object to an agent's decision
(Code 2.4, Agentic Guide §03, §06) is covered by CTL-HUM-02, and restricting agent actions to approved permissions
(Code 5.1) is covered by CTL-SEC-04 and CTL-HUM-04. Code 5.1's identity and permission check before each automated
action is a separate control (CTL-SEC-08).

**Resolved open question: the UAE agentic-AI target.** The planning brief listed the "~50% agentic AI" figure as not
confirmed. It is now confirmed: in April 2026 the UAE Cabinet announced a government framework to deploy agentic AI
across 50% of government sectors, services and operations within two years
(https://uaecabinet.ae/en/news/under-directives-of-uae-president-and-in-world-first-mohammed-bin-rashid-reveals-new-uae-government-framework-to-deploy-agentic-ai-across-50-of-government-sectors-operations-within-two-years).
The Agentic AI National Reference (July 2026, p.4 and p.12) repeats the same target.

## Per-row audit

Source keys are listed in the table above.

| id | refs checked | sources opened | verified? | note |
|---|---|---|---|---|
| CTL-ACC-01 | Dubai: Accountability; SDAIA: Accountability & Responsibility; ISO: A.2.2, A.2.4; NIST: GOVERN 1.2, GOVERN 2.3 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-ACC-02 | UAE: Governance and accountability; Dubai: Accountability; SDAIA: Accountability & Responsibility; ISO: A.3.2; NIST: GOVERN 2.1; Gov: Agentic Reference p.9 | DUB, SDA, XW, NIST, AGR | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-ACC-03 | SDAIA: Accountability & Responsibility; ISO: A.4.2; NIST: GOVERN 1.6 | SDA, XW, NIST | yes | all refs confirmed |
| CTL-ACC-04 | Dubai: Accountability; SDAIA: Accountability & Responsibility; ISO: A.5.2, A.5.3, A.5.4; NIST: MAP 1.1, MAP 5.1; EU: Art. 9, Art. 27 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-ACC-05 | SDAIA: Accountability & Responsibility, Reliability & Safety; ISO: A.6.2.5; NIST: MANAGE 1.1, GOVERN 2.3; Gov: Code 2.1, Code 8.8, Agentic Guide §06 | SDA, XW, NIST, CODE, EGS | yes | all refs confirmed |
| CTL-ACC-06 | Dubai: Accountability; SDAIA: Transparency & Explainability; ISO: A.10.2, A.10.3; NIST: GOVERN 6.1, MANAGE 3.1; EU: Art. 25 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-ACC-07 | UAE: Promoting AI awareness for an inclusive future; ISO: A.4.6; NIST: GOVERN 2.2, MAP 3.4; EU: Art. 4; Gov: Code 6.2 | XW, NIST, EU, CODE | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed |
| CTL-ACC-08 | Dubai: Accountability; SDAIA: Accountability & Responsibility; ISO: A.3.2; NIST: GOVERN 2.1, GOVERN 3.2 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-ACC-09 | Gov: Code 2.1, Agentic Guide §06; SDAIA: Accountability & Responsibility; ISO: A.6.2.5; NIST: MANAGE 1.1 | CODE, EGS, SDA, XW, NIST | yes | new control (27 Sep 2026); all refs confirmed |
| CTL-ACC-10 | Gov: Code 5.4, Agentic Guide §05; NIST: MAP 3.3 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed |
| CTL-ACC-11 | Gov: Agentic Reference p.6, Agentic Reference p.7, Agentic Reference p.9, Agentic Reference p.13, Agentic Reference p.14; NIST: MAP 2.1 | AGR, NIST | yes | new control (27 Sep 2026); all refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-TRA-01 | UAE: Transparency; Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.8.2; EU: Art. 50; Gov: Code 5.6, Agentic Guide §06; NIST: MAP 5.1, GOVERN 5.1 | DUB, SDA, XW, EU, CODE, EGS, NIST, GAI | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-TRA-02 | Dubai: Security; SDAIA: Transparency & Explainability; ISO: A.8.2; EU: Art. 50; NIST: MEASURE 2.8 | DUB, SDA, XW, EU, NIST, GAI | yes | all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-TRA-03 | Dubai: Explainability; SDAIA: Transparency & Explainability; ISO: A.8.2; NIST: MEASURE 2.9; EU: Art. 86; Gov: Code 5.6 | DUB, SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-TRA-04 | Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.8.5; EU: Art. 26; Gov: Code 5.6 | DUB, SDA, XW, EU, CODE | yes | all refs confirmed; NIST checked 9 Nov 2026: no subcategory covers telling an affected person about an AI-informed decision, so no NIST ref |
| CTL-TRA-05 | Dubai: Transparency; SDAIA: Reliability & Safety, Transparency & Explainability; ISO: A.6.2.3, A.6.2.7; NIST: MAP 2.1, MAP 2.2; EU: Art. 11 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-TRA-06 | Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.8.5; NIST: GOVERN 4.2 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-TRA-07 | SDAIA: Transparency & Explainability; ISO: A.8.2; NIST: MAP 2.2; EU: Art. 13 | SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-TRA-08 | Gov: Code 5.2, Agentic Guide §03; Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.8.2 | CODE, EGS, DUB, SDA, XW | yes | new control (27 Sep 2026); all refs confirmed; NIST checked 9 Nov 2026: no subcategory covers showing a customer which data an agent used, so no NIST ref |
| CTL-TRA-09 | Gov: Code 4.5, Agentic Guide §03; NIST: MANAGE 4.3 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-DAT-01 | Dubai: Privacy; SDAIA: Privacy & Security; ISO: A.7.2, A.7.3, A.7.5; NIST: MAP 2.3; EU: Art. 10 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-DAT-02 | Dubai: Fairness; SDAIA: Fairness, Accountability & Responsibility; ISO: A.7.4, A.7.6; NIST: MAP 2.3; EU: Art. 10; Gov: Code 5.3 | DUB, SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-DAT-03 | UAE: Data privacy; Dubai: Privacy; SDAIA: Privacy & Security; ISO: A.2.3, A.7.3; NIST: MEASURE 2.10; Gov: Code 5.2, Code 5.7, Data Sharing Policy Art. 5 | DUB, SDA, XW, NIST, CODE, DSP | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed; DSP ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-DAT-04 | Dubai: Fairness; SDAIA: Fairness; ISO: A.7.4; NIST: MEASURE 2.11; EU: Art. 10 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-DAT-05 | UAE: Algorithmic bias; Dubai: Fairness; SDAIA: Fairness; ISO: A.5.4, A.6.2.4; NIST: MEASURE 2.11; EU: Art. 10 | DUB, SDA, XW, NIST, EU | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed |
| CTL-DAT-06 | Dubai: Privacy; SDAIA: Privacy & Security; ISO: A.2.3, A.9.2; NIST: GOVERN 6.1, MEASURE 2.10 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-DAT-07 | SDAIA: Transparency & Explainability; ISO: A.7.3, A.7.5; NIST: MAP 4.1, GOVERN 6.1; EU: Art. 53 | SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-DAT-08 | Gov: Code 5.3, Code 5.7, Data Sharing Policy Art. 5, Data Sharing Policy Art. 8; NIST: MEASURE 2.10 | CODE, DSP, NIST | yes | new control (27 Sep 2026); all refs confirmed; DSP ref(s) confirmed against the text but not publicly hosted, recorded in notes; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-DAT-09 | Gov: Code 1.5, Code 5.4, Agentic Guide §03, Agentic Guide §06, Data Sharing Policy Art. 5, Data Sharing Policy Art. 8 | CODE, EGS, DSP | yes | new control (27 Sep 2026); all refs confirmed; DSP ref(s) confirmed against the text but not publicly hosted, recorded in notes; NIST checked 9 Nov 2026: no subcategory covers this, so no NIST ref |
| CTL-HUM-01 | UAE: Human oversight; Dubai: Security; SDAIA: Accountability & Responsibility; ISO: A.6.1.3; NIST: MAP 3.5, GOVERN 3.2; EU: Art. 14, Art. 26; Gov: Code 5.4, Agentic Guide §05, Agentic Reference p.7 | DUB, SDA, XW, NIST, EU, CODE, EGS, AGR | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-HUM-02 | Dubai: Accountability; SDAIA: Transparency & Explainability; ISO: A.8.3; NIST: MEASURE 3.3; Gov: Code 2.4, Agentic Guide §03, Agentic Guide §06 | DUB, SDA, XW, NIST, CODE, EGS | yes | all refs confirmed |
| CTL-HUM-03 | ISO: A.4.6; NIST: MAP 3.4, GOVERN 3.2; EU: Art. 14 | XW, NIST, EU | yes | all refs confirmed |
| CTL-HUM-04 | Dubai: Security; SDAIA: Accountability & Responsibility; ISO: A.9.4; NIST: MAP 3.3, GOVERN 3.2; EU: Art. 14; Gov: Code 5.4, Agentic Guide §05, Agentic Reference p.8 | DUB, SDA, XW, NIST, EU, CODE, EGS, AGR | yes | all refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-HUM-05 | UAE: Human oversight; Dubai: Security; SDAIA: Reliability & Safety; ISO: A.6.1.3; NIST: MAP 3.5, GOVERN 3.2; EU: Art. 14; Gov: Code 5.2, Agentic Guide §03 | DUB, SDA, XW, NIST, EU, CODE, EGS | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed |
| CTL-HUM-06 | Dubai: Security; SDAIA: Accountability & Responsibility; ISO: A.6.2.6; NIST: MANAGE 2.4; EU: Art. 14; Gov: Code 5.5 | DUB, SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-HUM-07 | Gov: Code 5.2, Agentic Guide §03, Agentic Guide §06; NIST: MAP 3.5, GOVERN 3.2 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-HUM-08 | Gov: Code 5.2, Agentic Guide §02, Agentic Guide §06; NIST: MANAGE 2.4 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-HUM-09 | Gov: Code 1.7, Code 8.2, Agentic Guide §03, Agentic Guide §06; NIST: MAP 3.5, MANAGE 4.1 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-HUM-10 | Gov: Code 1.6, Code 5.8, Agentic Guide §03, Agentic Guide §06; NIST: MAP 3.5, GOVERN 3.2 | CODE, EGS, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-HUM-11 | UAE: Human oversight; Dubai: Security; SDAIA: Accountability & Responsibility; NIST: MAP 3.5, GOVERN 3.2; EU: Art. 14 | DUB, SDA, NIST, EU | yes | new control (15 Oct 2026, ADR 013); same refs as CTL-HUM-01 |
| CTL-SEC-01 | UAE: Safety; Dubai: Security; SDAIA: Reliability & Safety; ISO: A.6.2.4; NIST: MEASURE 2.5, MEASURE 2.6; EU: Art. 15; Gov: Code 8.8, Agentic Guide §06 | DUB, SDA, XW, NIST, EU, CODE, EGS | yes | UAE Charter name(s) confirmed 15 Oct 2026; all other refs confirmed |
| CTL-SEC-02 | Dubai: Security; SDAIA: Privacy & Security; ISO: A.6.2.2; NIST: MAP 1.6, MEASURE 2.7; EU: Art. 15 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed; MAP 1.6 added 28 Sep 2026 as the crosswalk route to A.6.2.2 |
| CTL-SEC-03 | Dubai: Security; SDAIA: Reliability & Safety; ISO: A.6.2.4; NIST: MEASURE 2.6 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-SEC-04 | Dubai: Security; SDAIA: Privacy & Security; ISO: A.4.4, A.6.2.2; NIST: MAP 4.2; EU: Art. 15; Gov: Code 5.1, Code 5.7 | DUB, SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-SEC-05 | Dubai: Security; SDAIA: Reliability & Safety; ISO: A.6.2.4, A.6.2.5; NIST: MEASURE 2.3, MEASURE 2.6 | DUB, SDA, XW, NIST | yes | all refs confirmed |
| CTL-SEC-06 | SDAIA: Accountability & Responsibility; NIST: MANAGE 2.1, MEASURE 2.6; EU: Art. 15; Gov: Code 8.2 | SDA, NIST, EU, CODE | yes | all refs confirmed |
| CTL-SEC-07 | Dubai: Security; SDAIA: Reliability & Safety; ISO: A.9.4; NIST: MANAGE 1.1; EU: Art. 5 | DUB, SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-SEC-08 | Gov: Code 5.1; Dubai: Security; SDAIA: Privacy & Security; NIST: MAP 4.2, MEASURE 2.7 | CODE, DUB, SDA, NIST | yes | new control (27 Sep 2026); all refs confirmed; NIST ref(s) added and confirmed 9 Nov 2026 |
| CTL-SEC-09 | Dubai: Security; SDAIA: Privacy & Security; ISO: A.6.2.4; NIST: MEASURE 1.3, MEASURE 2.6, MEASURE 2.7; EU: Art. 15, Art. 55 | DUB, SDA, XW, NIST, GAI, EU | yes | new control (28 Sep 2026); all refs confirmed; Art. 55 binds GPAI providers with systemic risk (noted in the row) |
| CTL-SEC-10 | Dubai: Security; SDAIA: Privacy & Security; ISO: A.4.4, A.10.3; NIST: GOVERN 6.1, MAP 4.1, MANAGE 3.2; EU: Art. 15, Art. 25 | DUB, SDA, XW, NIST, EU | yes | new control (28 Sep 2026); all refs confirmed |
| CTL-MON-01 | SDAIA: Accountability & Responsibility, Reliability & Safety; ISO: A.6.2.6; NIST: MEASURE 2.4, MANAGE 4.1; EU: Art. 26, Art. 72; Gov: Code 2.1 | SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-MON-02 | Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.6.2.8; NIST: MEASURE 2.4; EU: Art. 12, Art. 26; Gov: Code 5.6 | DUB, SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-MON-03 | Dubai: Transparency; SDAIA: Transparency & Explainability; ISO: A.6.2.8; NIST: MEASURE 2.4; EU: Art. 12; Gov: Code 5.6, Agentic Guide §06, Agentic Reference p.9 | DUB, SDA, XW, NIST, EU, CODE, EGS, AGR | yes | all refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-MON-04 | SDAIA: Transparency & Explainability; ISO: A.8.4; NIST: MANAGE 4.3, MANAGE 2.3; EU: Art. 73 | SDA, XW, NIST, EU | yes | all refs confirmed |
| CTL-MON-05 | SDAIA: Reliability & Safety; ISO: A.6.2.6; NIST: GOVERN 1.5, MEASURE 3.1; EU: Art. 9; Gov: Code 2.1 | SDA, XW, NIST, EU, CODE | yes | all refs confirmed |
| CTL-MON-06 | SDAIA: Transparency & Explainability; ISO: A.3.3, A.8.3; NIST: GOVERN 5.1, MEASURE 3.3 | SDA, XW, NIST | yes | all refs confirmed |
| CTL-MON-07 | Dubai: Security; ISO: A.6.2.6; NIST: GOVERN 1.7, MANAGE 2.4 | DUB, XW, NIST | yes | all refs confirmed |
| CTL-MON-08 | Dubai: Security; SDAIA: Accountability & Responsibility; ISO: A.6.2.6; NIST: MEASURE 2.4, MANAGE 2.4; Gov: Code 5.5, Agentic Reference p.8 | DUB, SDA, XW, NIST, CODE, AGR | yes | all refs confirmed; AGR ref(s) confirmed against the text but not publicly hosted, recorded in notes |
| CTL-MON-09 | Gov: Code 2.1, Code 2.3, Agentic Guide §05, Agentic Guide §06; SDAIA: Reliability & Safety; ISO: A.6.2.6; NIST: MEASURE 2.4, MANAGE 1.1 | CODE, EGS, SDA, XW, NIST | yes | new control (27 Sep 2026); all refs confirmed |
| CTL-MON-10 | Gov: Code 2.1; ISO: A.6.2.6; NIST: MAP 3.1, MANAGE 1.1 | CODE, XW, NIST | yes | new control (7 Dec 2026); all refs confirmed |

## UAE PDPL and the CSC AI Security Policy (added 16 Oct 2026)

Two UAE sources added at the suggestion of the AI Safety UAE community. Both were read in full on 16 Oct 2026 and
every reference below was checked against the text.

| Key | Source | Result |
|---|---|---|
| PDPL | Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data: https://uaelegislation.gov.ae/en/legislations/1972 | Read in a browser (scripted download blocked). Article numbers and headings checked. |
| CSC | National Cyber Security Policy for Artificial Intelligence, v1.1, UAE Cyber Security Council: https://csc.gov.ae/en/w/national-artificial-intelligence-security-policy | PDF (55 pages) read; policy statements 2.1.1 to 2.6.3 checked. |

**Scope note on PDPL.** Article 2(2) says the law does not apply to government data, to government entities that
control or process personal data, or to personal data held by security and judicial authorities. Government users
follow their own data rules (the kit's UAE Gov Services Code references, including the Data Sharing Policy); PDPL
applies to private-sector and semi-government users outside that carve-out. The references are shown for every user
so that vendors and private entities see them.

| Control | PDPL | CSC AI policy |
|---|---|---|
| CTL-ACC-01 Approved AI policy | | 2.1.1 (enforceable policies and procedures) |
| CTL-ACC-03 AI use-case register | | 2.2.1 (inventory of AI/ML assets) |
| CTL-ACC-04 Impact assessment | Art. 21 (impact assessment before processing with new technologies) | 2.1.2 (identify, assess, mitigate AI risks) |
| CTL-ACC-06 Third-party due diligence | Art. 8 (processor obligations) | 2.1.3 (supply-chain risk) |
| CTL-ACC-07 AI literacy | | 2.5.1 (awareness and training on AI attacks) |
| CTL-TRA-03 Explanation on request | Art. 13(1)(c) (information on automated decisions) | |
| CTL-TRA-04 Notify people of AI-informed decisions | Art. 13(1)(c) | |
| CTL-DAT-03 Privacy review and minimisation | Art. 5 (processing controls), Art. 21 | 2.3.5 (data protection at rest and in motion) |
| CTL-HUM-02 Right to challenge | Art. 18 (right to object to automated decisions) | |
| CTL-SEC-01 Test before deployment | | 2.4.4 (testing and validation) |
| CTL-SEC-02 AI security assessment | Art. 20 (security measures) | 2.1.2, 2.3.2 (model protection) |
| CTL-SEC-03 Safeguards on generated output | | 2.3.3 (inference security) |
| CTL-SEC-05 Sandbox and staged rollout | | 2.1.4 (controlled changes) |
| CTL-SEC-06 Fallback and fail-safe | | 2.4.2 (redundancy, failover), 2.4.3 (continuity, recovery tests) |
| CTL-SEC-09 Red-team testing | | 2.5.2 (defence, regular testing) |
| CTL-SEC-10 Model supply chain | | 2.1.3 |
| CTL-MON-01 Monitoring with alerts | | 2.6.1 (security analytics, real-time detection) |
| CTL-MON-04 AI incident response | Art. 9 (reporting personal data breaches) | 2.6.2 (incident reporting), 2.6.3 (forensics) |

Deliberately not mapped: PDPL cross-border transfer rules (Arts. 22–23) have no single matching control; the Agent
Brief's Constraints block asks where inference and tool payloads are processed. The CSC policy's human-oversight
mention appears in its implementation guidance, not in a policy statement, so no CSC reference was added to the
human-oversight controls.

## Control dependencies (added 9 Nov 2026, ADR 018)

A dependency means "put the second control in place first". It is used only to order the fix list, never to decide
which controls apply. A link is recorded only when the dependent control's own wording presupposes the other one, or a
cited source puts them in that order. Four links that were judgement calls were added after a second reader confirmed
them; four others were left out on purpose: the stop switch (CTL-HUM-06) never waits for the audit trail, a handover
(CTL-HUM-09) can carry its own case summary, operator instructions (CTL-TRA-07) can be written from test results, and
agent KPIs (CTL-MON-09) run in parallel with the governance review.

| Control | Do first | Basis |
|---|---|---|
| CTL-ACC-03 AI use-case register | CTL-ACC-11 classify against the national agentic definition | Control text: CTL-ACC-11 says to classify "before registering" (Agentic Reference). |
| CTL-ACC-05 Go/no-go decision gate | CTL-ACC-01 approved AI policy | Control text: the gate needs an "authorised" committee or executive; the policy sets the approval rules. |
| CTL-ACC-05 Go/no-go decision gate | CTL-ACC-02 named accountable owner | The use case needs an accountable owner before anyone decides on it going live. |
| CTL-ACC-05 Go/no-go decision gate | CTL-ACC-04 impact assessment | NIST AI 100-1 §5.2: MAP outcomes inform the go/no-go decision. Control text: "residual risk". |
| CTL-ACC-05 Go/no-go decision gate | CTL-SEC-01 test before deployment | Control text: the decision is "based on test results". |
| CTL-ACC-09 Governance review for each agent | CTL-ACC-10 approved scope document | Control text: the review re-runs when the agent's "scope" changes, so the approved scope must exist first. Confirmed by a second reader, 9 Nov 2026. |
| CTL-DAT-02 Data quality and representativeness | CTL-DAT-01 data sources and provenance | Quality is checked on data that has been identified and sourced first. Confirmed by a second reader, 9 Nov 2026. |
| CTL-HUM-02 Right to challenge a decision | CTL-TRA-04 notify people of AI-informed decisions | Nobody can challenge a decision they were not told an AI informed. Applies only where both controls apply (High tier with personal data). Confirmed by a second reader, 9 Nov 2026. |
| CTL-HUM-03 Guard against over-reliance | CTL-HUM-01 defined human oversight model | Control text: trains and checks the reviewers that the oversight model names. |
| CTL-HUM-04 Autonomy limits for agents | CTL-ACC-10 approved scope document | Control text: the scope document records what the agent may decide alone; CTL-HUM-04 then enforces those limits in the system. Confirmed by a second reader, 9 Nov 2026. |
| CTL-HUM-05 Human approval for irreversible actions | CTL-HUM-01 defined human oversight model | Control text: a "named human" approves; the oversight model assigns who. |
| CTL-HUM-11 Oversight effectiveness | CTL-HUM-01 defined human oversight model | Control text: shows that the human review defined in CTL-HUM-01 catches errors. |
| CTL-MON-03 Agent action audit trail | CTL-MON-02 event logging | The audit trail extends system logging to every agent action, in a log the agent cannot alter. |
| CTL-MON-05 Periodic review and re-tiering | CTL-ACC-03 AI use-case register | Control text: updates "its risk tier", which the register holds. |
| CTL-MON-08 Agent behaviour limits and auto-pause | CTL-HUM-04 autonomy limits for agents | Control text: pauses "when limits are hit"; CTL-HUM-04 sets the limits. |
| CTL-MON-08 Agent behaviour limits and auto-pause | CTL-HUM-06 stop switch and rollback | Control text: an automatic pause needs the pause mechanism of CTL-HUM-06. |
| CTL-SEC-04 Least-privilege tools and permissions | CTL-ACC-10 approved scope document | Control text: grants what the task needs; the scope document lists the agent's permissions and access limits. |
| CTL-SEC-08 Identity and authority check | CTL-SEC-04 least-privilege permissions | Control text: checks the action is "within approved permissions" (Code 5.1 pairs the two). |
| CTL-TRA-06 Public statement of AI use | CTL-ACC-03 AI use-case register | Control text: summarises "where the organisation uses AI", which the register records. |

## What could not be verified, and why

1. **UAE Charter principle names (8 rows): resolved 15 Oct 2026.** Both official hosts returned HTTP 403 to automated
   access on 27 Sep 2026, so these rows shipped unverified. On 15 Oct 2026 the Charter was read in a browser on the UAE
   Legislation portal. Six names matched ("Governance and accountability", "Transparency", "Data privacy", "Algorithmic
   bias", "Human oversight", "Safety"). One was wrong: the awareness principle is **"Promoting AI awareness for an
   inclusive future"**, not "...inclusive society", and CTL-ACC-07 now uses the official name. The Charter's other five
   principles (strengthening human-machine ties, technological excellence, human commitment, peaceful coexistence with
   AI, commitment to treaties and applicable laws) are not mapped: they are aims rather than controls. UAE refs could
   now be added to more rows; that is a separate change.
2. **ISO/IEC 42001 numbering (the main residual risk in verified rows).** ISO/IEC 42001 is paid and its text was not
   opened. Numbers were confirmed through the NIST-hosted crosswalk, and it has three caveats:
   (a) it maps to the **FDIS**, not the published 2023 edition;
   (b) it cites the **Annex B** implementation-guidance clauses (for example B.6.2.8), and these were converted to
   Annex A control numbers (A.6.2.8) on the basis that Annex B guidance is numbered in parallel with the Annex A
   controls. No fetched source confirmed this one-to-one correspondence;
   (c) the crosswalk has two evident labelling errors ("B.2.2 Customers" and "B.3.2 Management review inputs"). Neither
   title was used. A.2.2 and A.3.2 were used only in their correctly labelled sense (AI policy; AI roles and
   responsibilities).
   Recommended check before v0.1.0: someone with access to the published standard confirms the Annex A numbers used
   (A.2.2, A.2.3, A.2.4, A.3.2, A.3.3, A.4.2, A.4.4, A.4.6, A.5.2–A.5.4, A.6.1.3, A.6.2.2–A.6.2.8, A.7.2–A.7.6,
   A.8.2–A.8.5, A.9.2, A.9.4, A.10.2, A.10.3).
3. **Mapping judgement.** "Verified" means that each reference exists in the official source and that its subject matter
   matches the control. It does not mean that the source body endorses the mapping. The mappings are the kit's own
   interpretation.
4. **Agentic controls.** Of the seven frameworks, only the UAE Government Services Code framework has agent-specific
   requirements (per-agent governance review, scope document, stop triggers, logging, consent and handover). For the
   other six, the agentic rows are mapped to the closest general provisions (human oversight, levels of autonomy,
   stop/override, logging, least privilege), and this is interpretive by nature.
5. **SDAIA status.** The 2025 document is listed as a draft (SDAIA-P114E v1), so its principle names may change in
   the final version.
6. **Sources without a public URL (DSP, AGR).** The Data Sharing Policy (May 2026) and the Agentic AI National
   Reference (July 2026) were read in full, and every article or page cited was confirmed in the text. No public URL is
   known for either, so they are recorded in each row's `notes` and not in `source_urls`. No row is verified on the
   strength of these two sources alone: CTL-DAT-08 also rests on Code 5.3 and 5.7, CTL-DAT-09 on Code 1.5 and 5.4 and
   Agentic Guide §03 and §06, and CTL-ACC-11 on NIST MAP 2.1. If a public URL is published, add it to `source_urls`.
7. **Code card attribution.** The Code PDF is laid out in two columns, and the extracted text interleaves requirements
   from neighbouring cards on the same page. Each citation was assigned to its card by the card's own numbered
   requirements and headings on that page. Two assignments rely on this reasoning more than the others: the per-agent
   KPIs (Code 2.3, placed next to card 2.4 on the page) and the agent scope document (Code 5.4, placed next to card 5.5).
   Both were checked against the sequence of requirement numbers in each card, and both fit only the card cited.
8. **EGS notes.** The EGSEP guide blocks scripted access, so it was read in a browser and its sections were noted by
   hand. The §-numbers cited come from those notes.
