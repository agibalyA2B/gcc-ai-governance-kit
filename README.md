<div align="center">

# GCC AI Governance Kit · حقيبة حوكمة الذكاء الاصطناعي الخليجية

**Adopt AI governance in one afternoon, in Arabic and English.**

[**Try it live →**](https://agibalya2b.github.io/gcc-ai-governance-kit/) · [User guide](https://agibalya2b.github.io/gcc-ai-governance-kit/#/guide) · [Templates](https://agibalya2b.github.io/gcc-ai-governance-kit/#/templates) · [How scoring works](https://agibalya2b.github.io/gcc-ai-governance-kit/#/scoring) · [العربية](#بالعربية)

![CI](https://github.com/agibalyA2B/gcc-ai-governance-kit/actions/workflows/deploy.yml/badge.svg)
![Controls verified](https://img.shields.io/badge/controls%20verified-60%2F64-b7791f)
![Languages](https://img.shields.io/badge/languages-AR%20%7C%20EN-0f5257)
![Code: MIT](https://img.shields.io/badge/code-MIT-blue) ![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey)

<sub>60/64 verified. The four new controls from the UAE federal AI decree-law, and every reference to the decree,
stay "Needs verification" until its official text is published. Two UAE sources have no public URL, the Government Services Data Sharing Policy (May 2026) and
the Agentic AI National Reference (July 2026). Their references were checked against the full text and are cited in
the control notes. See the [content audit](docs/content-audit.md).</sub>

![Demo: register a use case, get an explainable tier, see controls, switch to Arabic](docs/media/demo.gif)

</div>

## Why this exists

GCC governments and large organisations are deploying AI faster than they can govern it. The principles exist: the
UAE AI Charter, the UAE Code for Government Services, Dubai's AI Ethics Guidelines, SDAIA's AI Ethics Principles,
ISO/IEC 42001 and the NIST AI RMF. The
practical layer does not. Teams still build their use-case register, risk tiering and control list by hand, in
English-only spreadsheets. **Agentic AI** also raises questions the classic questionnaires never ask: how autonomous
is it, who approves its actions, what systems can it change, and can those actions be undone?

This kit is that practical layer. It is open, free and bilingual, and it runs entirely in your browser.

**Coverage.** Mapped: UAE federal (AI Charter, Government Services Code, PDPL, CSC AI Security Policy, and the 2026
decree-law on AI in federal entities, from news reports until the official text is published), DIFC
Regulation 10, Dubai AI Ethics, SDAIA AI Ethics Principles, ISO/IEC 42001, NIST AI RMF and the EU AI Act. Not mapped yet: the Saudi PDPL,
Qatar, Bahrain, Oman and Kuwait.

## What you get

| | |
|---|---|
| **Use-case register** | Record AI use cases with owner, purpose and status, and group several deployments of one product. Saved only in your browser; export as JSON or XLSX, and import a backup or a filled register template (XLSX/CSV). Includes government and private-sector examples. |
| **Two-level risk questionnaire** | An 8-question *Quick check* (including four agentic-AI factors) gives a first tier in about 2 minutes; a 10-question *Deep-dive* can only raise it. |
| **Explainable tier** | Four tiers aligned to SDAIA's risk levels. Every weight is visible, rules that set a minimum tier are named, and the top reasons are in plain language. |
| **Framework-filtered controls** | 64 controls across six themes, mapped to the UAE AI Charter, the **UAE Code for Government Services and Zero Bureaucracy**, the **UAE PDPL**, the **UAE Cyber Security Council's AI security policy** (with the federal agentic-AI guide, national reference and data-sharing policy), the **UAE federal AI decree-law** (references marked as needing verification until the official text is published), **DIFC Regulation 10**, Dubai AI Ethics, SDAIA, ISO/IEC 42001 (clause numbers only), NIST AI RMF and the EU AI Act. Pick the frameworks you follow. |
| **What would lower your tier** | Separates operational gaps (testing, monitoring, incident handling, hosting, disclosure) from structural causes, and shows the tier once the operational gaps are closed. |
| **Recommended autonomy** | Three prioritisation questions (usage, complexity, readiness), from the UAE AI-assistant priority matrix, recommend how much autonomy the AI should have, and warn when a design goes beyond it. |
| **Action matrix** | For six actions (classify or route, recommend, draft, update a record, communicate with the customer, decide), the kit pre-fills what the AI may do (Allowed, Needs approval or Blocked) from the recommended level and the tier. You can tighten a row, never loosen it, and add limits, reversibility and an approver role. |
| **Agent brief** | One extra step turns the assessment into a six-block delegation brief: intent and when to stop, context, constraints, authority, evidence (four records linked to the controls) and done. Copy or download it as a committee annex or an engineering handover spec, with only the warnings your answers point to. It is a contract, not an enforcement mechanism. |
| **Release stage** | Record where each deployment is on the release ladder (Pre-pilot to Controlled expansion). A banner warns when it runs at Bounded or Expansion while a stop-switch, logging or oversight control is marked Gap. |
| **Launch checklist** | 17 checks before an agent moves up the release ladder, five of them for voice agents and one, a decision trace drill, for AI that shapes decisions with legal effects, each with the evidence to show and the stage that needs it. Open checks appear in the stage warning, the brief and the XLSX export. |
| **"Not defensible as designed"** | A verdict when the design asks for more than any oversight setting covers (for example, a High-risk use case updating records alone for a day or longer), with the fix for each reason. |
| **Organisation check** | Six questions about policy, accountability, committee, register, literacy and incidents give a readiness stage, not a score, beside evidence counts across your register and the most common gaps. |
| **Fix in this order** | Lists the controls marked Gap or Partly met with their prerequisites first (for example the register before re-tiering, event logging before the agent audit trail), on screen and in the committee PDF. Every ordering link and its basis is in the [content audit](docs/content-audit.md). |
| **Target-framework gap count** | Pick the framework you work towards (for example the UAE CSC AI Security Policy, ISO/IEC 42001 or NIST AI RMF) and see how many mapped controls are still open; NIST is grouped by Govern, Map, Measure and Manage. A count of kit controls, not a conformity assessment. |
| **Honest verification** | Each control shows its sources and whether its references were checked against them: **60 of 64 verified**; the other four, and every decree-law reference, wait for the decree's official text. See the [content audit](docs/content-audit.md). |
| **Control-evidence map** | Record Met / Partly met / Gap / N/A and the evidence for each applicable control; it is saved with the use case and flows into every export. |
| **Committee-ready outputs** | A one-to-two-page *AI Use-Case Risk Summary* (print to PDF) with evidence status and a sign-off block, plus control lists as CSV/XLSX with right-to-left Arabic sheets. |
| **User guide** | An in-app [guide](https://agibalya2b.github.io/gcc-ai-governance-kit/#/guide) in Arabic and English, with screenshots: the three steps, what each tier means, reading controls and badges, exports and backups. Also as PDF: [English](docs/USER-GUIDE.pdf) · [العربية](docs/USER-GUIDE-ar.pdf). |
| **Templates** | Register, impact assessment, control checklist, vendor AI risk assessment, committee charter, RACI, a one-page release contract, and a decision notice with a review request in Arabic and English (XLSX, CSV, Markdown) for teams that prefer spreadsheets or work offline. You don't need them to use the app. |

## Worked example and sector notes

- **[Causa Claims](docs/worked-examples/causa-claims.md):** a founder assessed his construction-claims AI product in
  three deployment profiles, and the result changed what he shipped.
- **[AI use and disclosure in arbitration](docs/sector-notes/arbitration-ai-disclosure.md):** what the Ciarb guideline
  means for AI tools that prepare claims and submissions.
- **[The autonomy release ladder](docs/guides/autonomy-release-ladder.md):** how an AI use case earns its recommended
  autonomy level on evidence: replay, live shadow, assisted, bounded autonomy, controlled expansion, with autonomy
  granted per action and a written release contract.
- **[The EU AI Act, EN 18286 and GCC organisations](docs/sector-notes/eu-ai-act-en-18286.md):** provider or deployer
  first, when the Act reaches a GCC organisation, what the newly cited quality-management standard covers, and why
  ISO/IEC 42001 is no substitute.

## Try it in 60 seconds

1. Open the **[live site](https://agibalya2b.github.io/gcc-ai-governance-kit/)** and click **Load 2 sample use cases**.
2. Open *Citizen service triage agent* to see why it is **High risk**.
3. Click **See applicable controls**, then **Committee PDF**.
4. Switch to **عربي**: the whole flow, the exports and the report work right-to-left. The site opens in English; your
   language choice is remembered.

No sign-up, no backend, no API key. Nothing you type leaves the browser; an automated test checks this on every change.

## Screens

| Register | Explainable tier | Controls (Arabic, RTL) |
|---|---|---|
| ![Register](docs/media/register-en.png) | ![Tier](docs/media/tier-en.png) | ![Controls in Arabic](docs/media/controls-ar.png) |

## How the risk tier works

`tier = max(points tier, highest rule that fired)`

- Each answer carries visible points. The bands are Little/No < 20 ≤ Limited < 45 ≤ High.
- Rules set a minimum tier:
  - prohibited uses (social scoring, manipulation, real-time biometric surveillance) → **Unacceptable**;
  - autonomous decisions about people or about other companies, decisions based on sensitive data, or autonomous
    irreversible actions on the public → **High**.
- Eight reference cases are locked as tests, so a change to the weights cannot silently shift real outcomes. They range
  from a website FAQ chatbot (Limited) to citizen social scoring (Unacceptable).

The reasoning behind these choices is recorded in [ADR 002](docs/decisions/002-risk-tier-scoring.md).

**Recommended autonomy** is separate from risk. The UAE priority matrix combines usage intensity, complexity and readiness into four levels, numbered as the matrix numbers them: 1 full autonomous execution, 2 supervised autonomy, 3 AI assistance, and 4 not suitable yet. A High tier or a regulated domain never allows level 1. See [ADR 006](docs/decisions/006-autonomy-levels-follow-official-numbering.md).

## Adopting it in your organisation

- **As-is:** use the live site. Each person's register stays in their own browser, and teams share it by exporting
  and importing.
- **Fork it:** edit `data/questions.json` (questions, weights, rules) and `data/crosswalk.json` (controls,
  references) to match your policies. Both are validated against JSON Schemas in CI.
- **Spreadsheets only:** download the templates from `public/templates/` or the Templates page.

## Scope and honesty

- This is guidance, not legal advice, and not a certification tool.
- It is not a system of record. It runs in the browser only, and the file you export is the record: there is no audit
  trail and no access control, so keep exports where your organisation keeps its records.
- The UAE Charter's official pages block scripted fetches, so its principle names were checked by hand in a browser
  (15 October 2026).
- ISO/IEC 42001 is a paid standard. The kit cites clause and Annex A numbers only and paraphrases in its own words.
- The mappings are the kit's interpretation, not endorsed by any framework body.
- UAE Government Services Code references cite card numbers (e.g. "Code 5.2"). The Data Sharing Policy and the Agentic
  AI National Reference are cited by article or page; see the [content audit](docs/content-audit.md).

## Built with

TypeScript and Vite, with no framework. Tests: Vitest (scoring, exports, i18n) and Playwright (EN and AR end-to-end,
plus a check that no data leaves the browser). SheetJS for XLSX. Self-hosted IBM Plex Sans, IBM Plex Sans Arabic,
Source Serif 4 and Noto Kufi Arabic. Deployed to GitHub Pages by GitHub Actions.

Planning documents are in [`docs/planning-artifacts`](docs/planning-artifacts): brief, PRD, UX specification and
epics. Architecture decisions are in [`docs/decisions`](docs/decisions).

```bash
npm ci && npm run dev      # local development
npm test && npm run e2e    # unit and end-to-end tests
```

## Roadmap

- **First:** verify the UAE federal AI decree-law against its official text once published, replace topics with
  article numbers, and map the Cabinet's implementing controls when they are issued.
- **Next:** the CBUAE guidance note (February 2026), for licensed financial institutions.
- **Later:** more GCC frameworks (the Saudi PDPL, Qatar, Bahrain, Oman, Kuwait); shareable read-only links; an
  assessment-history diff per use case.

The core stays cross-sector: the same tiers and controls for any use case in any sector. The sector notes above show
the kit in use; they are not sector packs.

Contributions are welcome. Corrections to mappings are the most valuable; see [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Code: [MIT](LICENSE). Content (templates, data, documentation and interface text): [CC BY 4.0](LICENSE-CONTENT).

## Author

**Ahmed Omar**, AI adoption and governance leader based in the UAE. Built by a practitioner who has led AI adoption
and governance programmes in UAE federal government.
[LinkedIn](https://www.linkedin.com/in/ahmedomar-transformation)

---

## بالعربية

**حقيبة مفتوحة ومجانية وثنائية اللغة لحوكمة الذكاء الاصطناعي في دول الخليج.** تتيح لك:
- تسجيل حالات استخدام الذكاء الاصطناعي؛
- الحصول على مستوى مخاطر قابل للتفسير، يشمل عوامل الذكاء الاصطناعي الوكيلي: الاستقلالية، والإشراف البشري،
  وصلاحيات الأنظمة، وإمكانية التراجع؛
- تصدير الضوابط المنطبقة وفق الأطر التي تختارها: ميثاق الإمارات، وأخلاقيات دبي، وسدايا، وآيزو 42001، وإطار NIST،
  وقانون الاتحاد الأوروبي، إضافةً إلى كود الإمارات للخدمات الحكومية وتصفير البيروقراطية والدليل الاتحادي للذكاء الاصطناعي المساعد. وتوصي الحقيبة بمستوى الاستقلالية المناسب للذكاء الاصطناعي وفق مصفوفة الأولويات الحكومية.
- تحديد ما يجوز للذكاء الاصطناعي فعله في كل إجراء (مسموح، أو يحتاج إلى موافقة، أو محظور)، مع إمكانية التشديد دون التخفيف؛
- إنشاء موجز تفويض من ستة بنود، كملحق للجنة أو كمواصفات تسليم للفريق التقني، مع التنبيهات التي تخص حالتك فقط؛
- تسجيل مرحلة الإطلاق لكل نشر، مع تنبيه إذا بلغ مرحلة التنفيذ وفي الأساسيات فجوات؛
- قائمة تحقق قبل إطلاق الوكلاء، وفحص لجاهزية الجهة؛
- تطبيق ما أعلنه المرسوم بقانون الاتحادي بشأن تنظيم استخدام الذكاء الاصطناعي في الجهات الاتحادية (ديسمبر 2026): الإشعار ضمن القرار
  نفسه، وسجل لكل قرار، وعدم ممارسة الذكاء الاصطناعي للسلطة التقديرية، وإعادة تقييم المخاطر أثناء الاستخدام. وتبقى
  مراجعه «بحاجة إلى تحقق» إلى حين نشر النص الرسمي.

تعمل بالكامل داخل المتصفح، ولا تغادر بياناتك جهازك.
تُفتح الواجهة بالإنجليزية؛ اضغط «عربي» في أعلى الصفحة وسيُحفظ اختيارك.
[جرّبها الآن](https://agibalya2b.github.io/gcc-ai-governance-kit/) · [دليل الاستخدام (PDF)](docs/USER-GUIDE-ar.pdf)

**الترخيص:** الشيفرة بترخيص MIT، والمحتوى والنماذج بترخيص CC BY 4.0. هذه الحقيبة إرشادية وليست استشارة قانونية.
