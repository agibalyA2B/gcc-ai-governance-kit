import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import * as XLSX from 'xlsx';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('sample use case reaches a High tier with controls and exports', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await expect(page.locator('table.register tbody tr')).toHaveCount(2);
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await expect(page.locator('.tier-result .tier-badge')).toContainText('High risk');
  await expect(page.locator('.reasons li').first()).toBeVisible();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  const controls = page.locator('li.control');
  await expect(controls.first()).toBeVisible();
  expect(await controls.count()).toBeGreaterThan(5);
  await expect(page.locator('.vbadge').first()).toBeVisible();
  await page.getByRole('link', { name: 'Export' }).last().click();
  const [csv] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (CSV)' }).click()]);
  expect(csv.suggestedFilename()).toMatch(/^controls-.*\.csv$/);
  const [xlsx] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (XLSX)' }).click()]);
  expect(xlsx.suggestedFilename()).toMatch(/\.xlsx$/);
});

test('new use case: validation, quick check and tier', async ({ page }) => {
  await page.getByTestId('new-uc').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('#err-name')).toBeVisible();
  await page.getByLabel('Name').fill('Loan approval model');
  await page.getByLabel('Accountable owner').fill('Retail Credit');
  await page.getByRole('button', { name: 'Continue' }).click();
  const pick = async (q: string, v: string) => page.locator(`input[name="${q}"][value="${v}"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.toast')).toContainText('uses AI when it runs');
  await pick('runtime_ai', 'yes');
  await pick('impact', 'decide-individuals'); await pick('data', 'sensitive'); await pick('affected', 'public');
  await pick('ai_type', 'predictive'); await pick('autonomy', 'approval'); await pick('oversight', 'every');
  await pick('access', 'none'); await pick('reversibility', 'effort');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.tier-result .tier-badge')).toContainText('High risk');
  await expect(page.locator('.trigger')).toContainText('T-SENSITIVE-DECISIONS');
  await expect(page.locator('.prompt.strong')).toBeVisible();
  await expect(page.locator('.tier-source')).toContainText('Your tier comes from the 8 quick-check questions');
  await page.getByRole('link', { name: 'Start the deep-dive' }).click();
  await expect(page.locator('.badge-optional')).toHaveCount(2);
  await expect(page.locator('.prio-note')).toContainText('These are not risk questions');
});

test('a solution with no AI at runtime gets pointers instead of a tier', async ({ page }) => {
  await page.getByTestId('new-uc').click();
  await page.getByLabel('Name').fill('Invoice portal built with AI coding tools');
  await page.getByLabel('Accountable owner').fill('Finance IT');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('fieldset.question')).toHaveCount(8);
  await page.locator('input[name="runtime_ai"][value="no"]').check();
  await expect(page.locator('.scope-none h3')).toHaveText("AI governance controls don't apply");
  await expect(page.locator('fieldset.question')).toHaveCount(0);
  await expect(page.locator('.stepper li').nth(2).locator('.disabled')).toBeVisible();
  await page.locator('.actions').getByRole('link', { name: 'Register' }).click();
  await expect(page.locator('table.register tbody tr')).toContainText('No AI at runtime');
  await page.getByRole('link', { name: 'Invoice portal built with AI coding tools' }).click();
  await page.locator('input[name="runtime_ai"][value="yes"]').check();
  await expect(page.locator('fieldset.question')).toHaveCount(8);
});

test('control-evidence map is saved per use case and exported', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  const first = page.locator('li.control').first();
  await first.locator('select[data-action="ev-status"]').selectOption('met');
  await first.locator('textarea[data-action="ev-note"]').fill('AI policy v2, approved 12 Mar');
  await page.locator('li.control').nth(1).locator('select[data-action="ev-status"]').selectOption('gap');
  await expect(page.getByTestId('ev-summary')).toContainText('1 Met');
  await expect(page.getByTestId('ev-summary')).toContainText('1 Gap');
  await expect(first).toHaveAttribute('data-status', 'met');
  await page.reload();
  await expect(page.locator('li.control').first().locator('textarea[data-action="ev-note"]')).toHaveValue('AI policy v2, approved 12 Mar');
  await page.getByRole('link', { name: 'Export' }).last().click();
  const [csv] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (CSV)' }).click()]);
  const text = readFileSync((await csv.path())!, 'utf8');
  expect(text).toContain('Evidence status');
  expect(text).toContain('AI policy v2, approved 12 Mar');
  const [xlsx] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (XLSX)' }).click()]);
  const rows = XLSX.utils.sheet_to_json<Record<string, string>>(Object.values(XLSX.read(readFileSync((await xlsx.path())!)).Sheets)[0]);
  expect(rows[0]['Evidence status']).toBe('Met');
  expect(rows[1]['Evidence status']).toBe('Gap');
  expect(rows[2]['Evidence status']).toBe('Not reviewed');
  // The backup keeps the evidence, and restoring it brings the evidence back.
  await page.goto('./');
  await page.getByTestId('data-menu').locator('summary').click();
  const [backup] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup (.json)' }).click()]);
  const saved = JSON.parse(readFileSync((await backup.path())!, 'utf8'));
  expect(Object.values(saved.useCases.find((u: { name: string }) => u.name === 'Citizen service triage agent').evidence)).toContainEqual({ status: 'met', note: 'AI policy v2, approved 12 Mar' });
});

test('a register saved before evidence existed still restores', async ({ page }) => {
  const old = { format: 'gcc-ai-governance-kit/register', version: 1, useCases: [{ id: 'old-1', name: 'Legacy chatbot', owner: 'Digital', businessUnit: '', purpose: '', status: 'pilot', notes: '',
    answers: { impact: 'public-info', data: 'none', affected: 'public', ai_type: 'generative', autonomy: 'monitored', oversight: 'exceptions', access: 'none', reversibility: 'easy' }, createdAt: '2026-09-01', updatedAt: '2026-09-01' }] };
  await page.locator('input[data-action="import-file"]').setInputFiles({ name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(old)) });
  await expect(page.locator('table.register tbody tr')).toHaveCount(1);
  await page.getByRole('link', { name: 'Legacy chatbot' }).click();
  await expect(page.locator('.tier-result .tier-badge')).toContainText('Limited');
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  await expect(page.getByTestId('ev-summary')).toContainText('0 Met');
});

test('sensitivity view shows the tier once operational gaps are fixed', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  await expect(page.getByTestId('sensitivity')).toHaveCount(0);
  await expect(page.locator('.sensitivity')).toContainText('Complete the deep-dive');
  await page.getByRole('link', { name: 'Start the deep-dive' }).click();
  for (const [q, v] of [['security_tested', 'no'], ['monitoring', 'no']] as const) await page.locator(`input[name="${q}"][value="${v}"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.tier-result .tier-lg')).toContainText('High risk');
  const card = page.getByTestId('sensitivity');
  await expect(card).toContainText('bring the tier down to');
  await expect(card.locator('.tier-badge')).toContainText('Limited');
  await expect(card.locator('li')).toHaveCount(2);
});

test('a product can have several deployment profiles, grouped in the register', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  const faq = page.locator('tr', { has: page.getByRole('link', { name: 'Website FAQ chatbot' }) });
  await faq.getByRole('button', { name: 'Add deployment' }).click();
  await expect(page.locator('#f-product')).toHaveValue('Website FAQ chatbot');
  await page.locator('#f-name').fill('Website FAQ chatbot (agent)');
  await page.locator('#f-deployment').fill('Agent');
  await page.locator('#f-deployment').blur();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.locator('input[name="autonomy"][value="full"]').check();
  await page.locator('input[name="reversibility"][value="hard"]').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.tier-result .tier-lg')).toContainText('High risk');
  await page.goto('./');
  const product = page.getByTestId('product-row');
  await expect(product).toHaveCount(1);
  await expect(product).toContainText('Website FAQ chatbot');
  await expect(product).toContainText('2 deployments');
  await expect(product.locator('.tier-badge')).toContainText('High risk');
  await expect(page.locator('tr.deployment-row')).toHaveCount(2);
  await expect(page.locator('.deploy-chip')).toHaveText('Agent');
});

test('a filled register template (CSV or XLSX) imports into the app', async ({ page }) => {
  await page.getByTestId('data-menu').locator('summary').click();
  await expect(page.getByRole('button', { name: 'Import a filled register (.xlsx or .csv)' })).toBeVisible();
  await page.locator('input[data-action="import-table-file"]').setInputFiles('public/templates/en/register.csv');
  await expect(page.locator('table.register tbody tr')).toHaveCount(2);
  await expect(page.locator('.toast')).toContainText('Imported 2 use cases');
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await expect(page.locator('.tier-result .tier-lg')).toContainText('High risk');
  await page.goto('./');
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('gaigk.lang', 'ar'); });
  await page.reload();
  await page.locator('input[data-action="import-table-file"]').setInputFiles('public/templates/ar/register.xlsx');
  await expect(page.locator('table.register tbody tr')).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'روبوت محادثة للأسئلة الشائعة' })).toBeVisible();
});

test('private-sector examples load with a spread of tiers', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 6 private-sector examples' }).click();
  await expect(page.locator('table.register tbody tr')).toHaveCount(6);
  await page.locator('select[data-action="filter"]').selectOption('high');
  await expect(page.locator('table.register tbody tr')).toHaveCount(3);
  await expect(page.getByRole('link', { name: 'Construction claims drafting assistant' })).toBeVisible();
});

test('Arabic mode renders RTL register and tier', async ({ page }) => {
  await page.getByTestId('lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('button', { name: 'تحميل مثالين' }).click();
  await page.getByRole('link', { name: 'وكيل فرز طلبات خدمات المتعاملين' }).click();
  await expect(page.locator('.tier-result .tier-badge')).toContainText('مخاطر مرتفعة');
});

test('no network request carries use-case data', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => { if (r.method() !== 'GET') requests.push(`${r.method()} ${r.url()}`); });
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  await expect(page.locator('.tier-result .tier-badge')).toContainText('Limited');
  expect(requests).toEqual([]);
});

test('prioritisation gives a recommended autonomy level and flags over-autonomy', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await expect(page.locator('.autonomy.pending')).toBeVisible();
  await page.getByRole('link', { name: 'Answer them now' }).click();
  for (const [q, v] of [['usage', 'high'], ['complexity', 'medium'], ['readiness', 'medium']] as const)
    await page.locator(`input[name="${q}"][value="${v}"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.autonomy .auto-level')).toContainText('Level 2');
  await expect(page.locator('.auto-fits')).toBeVisible();
});

test('"not suitable yet" lists concrete steps instead of only a warning', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  await page.getByRole('link', { name: 'Answer them now' }).click();
  for (const q of ['usage', 'complexity', 'readiness']) await page.locator(`input[name="${q}"][value="low"]`).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.autonomy .auto-level')).toContainText('Level 4');
  await expect(page.locator('.autonomy .l4-clarify')).toHaveText('(Not ready for autonomy yet. This is about readiness, not whether AI can help.)');
  await expect(page.locator('.auto-exceeds')).toContainText('not suitable for AI yet');
  await expect(page.locator('.auto-steps li')).toHaveCount(4);
  await expect(page.locator('.auto-steps')).toContainText('accountable owner');  await page.getByRole('link', { name: 'Details' }).click();
  await page.getByRole('link', { name: 'Quick check' }).click();
  await page.locator('input[name="impact"][value="prohibited"]').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('.autonomy')).toContainText('prohibited');
  await expect(page.locator('.autonomy')).not.toContainText('Usage is low');
  await expect(page.locator('.auto-steps')).toHaveCount(0);
});

test('home shows the three-step path and keeps backup tools in a secondary menu', async ({ page }) => {
  await expect(page.locator('.how li')).toHaveCount(3);
  await expect(page.getByTestId('new-uc')).toHaveText('Start your first assessment');
  await expect(page.getByRole('button', { name: 'Restore a saved register (.json)' })).toBeHidden();
  await page.getByTestId('data-menu').locator('summary').click();
  await expect(page.getByRole('button', { name: 'Restore a saved register (.json)' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Restore a saved register (.json)' })).toBeHidden();
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await expect(page.getByTestId('new-uc')).toHaveText('Assess another use case');
  await page.getByTestId('data-menu').locator('summary').click();
  const [json] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup (.json)' }).click()]);
  expect(json.suggestedFilename()).toMatch(/^ai-register-.*\.json$/);
});

test('templates page says no upload is needed and links back to the app', async ({ page }) => {
  await page.goto('./#/templates');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Prefer spreadsheets? Work offline');
  await expect(page.locator('main')).toContainText('nothing to download or upload');
  const notice = page.locator('table.templates tr', { hasText: 'Decision notice and review request' });
  await expect(notice.locator('a')).toHaveCount(6);
  expect((await page.request.get(await notice.locator('a').first().getAttribute('href') as string, { failOnStatusCode: false })).status()).toBe(200);
  await page.getByRole('link', { name: 'Start an assessment in the browser instead' }).click();
  await expect(page.locator('#f-name')).toBeVisible();
});

test('user guide is linked from the header, covers six topics and loads its screenshots', async ({ page }) => {
  await page.getByRole('link', { name: 'Guide' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('User guide');
  await expect(page.locator('.guide-sec')).toHaveCount(6);
  await expect(page.locator('.tiers dt')).toHaveCount(4);
  await expect(page.locator('.guide')).toContainText('Not mapped yet: the Saudi PDPL');
  for (const text of ['Decisions with legal effects.', 'Discretionary decisions.', 'Decision trace drill.', 'official text is published'])
    await expect(page.locator('.guide')).toContainText(text);
  for (const x of ['Not a system of record.', 'Fix in this order.', 'Launch checklist.', 'Not defensible as designed.']) await expect(page.locator('.guide')).toContainText(x);
  const imgs = page.locator('.guide img');
  await expect(imgs).toHaveCount(5);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  }
  await page.getByTestId('lang-toggle').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('دليل الاستخدام');
  await expect(page.locator('.guide img').first()).toHaveAttribute('src', /guide\/ar\/home\.jpg$/);
});

test('action matrix: pre-filled, tighten only, saved and exported', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  const matrix = page.getByTestId('action-matrix');
  await expect(matrix).toContainText('Provisional');
  const decide = matrix.locator('select[data-action="act-perm"][data-act="decide"]');
  await expect(decide).toHaveValue('blocked');
  // Loosening is refused with a warning; the setting stays where it was.
  await decide.selectOption('allowed');
  await expect(page.locator('.toast')).toContainText('Not saved');
  await expect(decide).toHaveValue('blocked');
  // Tightening is kept, and survives a reload.
  await matrix.locator('select[data-action="act-perm"][data-act="recommend"]').selectOption('approval');
  await matrix.locator('input[data-act="recommend"][data-field="approver"]').fill('Duty supervisor');
  await page.reload();
  await expect(page.getByTestId('action-matrix').locator('select[data-action="act-perm"][data-act="recommend"]')).toHaveValue('approval');
  await expect(page.getByTestId('action-matrix').locator('input[data-act="recommend"][data-field="approver"]')).toHaveValue('Duty supervisor');
  await page.goto('./');
  await page.getByTestId('data-menu').locator('summary').click();
  const [backup] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup (.json)' }).click()]);
  const saved = JSON.parse(readFileSync((await backup.path())!, 'utf8'));
  expect(saved.kitVersion).toMatch(/^\d+\.\d+\.\d+/);
  expect(saved.useCases.find((u: { name: string }) => u.name === 'Citizen service triage agent').actions.recommend).toEqual({ permission: 'approval', approver: 'Duty supervisor' });
});

test('agent brief: one extra step, two outputs, copy and download, in English and Arabic', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  await page.locator('.actions').getByRole('link', { name: 'Agent brief' }).click();
  const brief = page.getByTestId('brief');
  await expect(brief.locator('.brief-notice')).toContainText('not an enforcement mechanism');
  await expect(brief.locator('.brief-block[data-block]')).toHaveCount(6);
  await expect(brief.locator('[data-block="authority"] tbody tr')).toHaveCount(6);
  await expect(brief.locator('[data-block="evidence"]')).toContainText('Each consequential action');
  // Selective warnings: the public-facing agent gets the dialect warning and a critical one listed first.
  await expect(brief.locator('[data-warning="dialect"]')).toContainText('Arabic dialect asymmetry');
  await expect(brief.locator('.warning-card').first()).toHaveClass(/sev-critical/);
  await brief.getByRole('button', { name: 'Copy as Markdown' }).click();
  await expect(page.locator('.toast')).toContainText('Brief copied');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('# Agent brief: Citizen service triage agent');
  expect(copied).toContain('## Sign-off');
  expect(copied).toContain('## Warnings for this use case');
  await brief.getByRole('radio', { name: 'Engineering handover spec' }).check();
  await expect(page.getByTestId('brief').locator('[data-block="authority"]')).toContainText('Enforce these limits in the platform');
  const [md] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download (.md)' }).click()]);
  expect(md.suggestedFilename()).toMatch(/^agent-brief-handover-.*\.md$/);
  const text = readFileSync((await md.path())!, 'utf8');
  expect(text).toContain('Engineering handover spec');
  expect(text).not.toContain('## Sign-off');
  // Arabic: the same screen, right to left, with no untranslated keys.
  await page.getByTestId('lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  const ar = page.getByTestId('brief');
  await expect(ar.locator('h2')).toHaveText('موجز التفويض');
  await expect(ar.locator('.brief-notice')).toContainText('ليس آلية إنفاذ');
  await expect(ar.locator('.brief-block[data-block]')).toHaveCount(6);
  expect(await ar.innerText()).not.toMatch(/\b(br|act|perm)\.[a-z]/);
  const [arMd] = await Promise.all([page.waitForEvent('download'), ar.getByRole('button', { name: 'تنزيل (.md)' }).click()]);
  expect(readFileSync((await arMd.path())!, 'utf8')).toContain('## 4. الصلاحيات');
});

test('release stage: saved with a date, banner when Bounded runs with a Gap in the basics', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.locator('.stepper').getByRole('link', { name: 'Details' }).click();
  await page.getByLabel('Release stage').selectOption('bounded');
  await expect(page.locator('#stage-hint a')).toHaveAttribute('href', /autonomy-release-ladder\.md$/);
  await page.locator('.stepper').getByRole('link', { name: 'Controls' }).click();
  await expect(page.getByTestId('stage-banner')).not.toContainText('CTL-HUM-06');
  await page.locator('li.control', { hasText: 'Stop switch and rollback' }).locator('select[data-action="ev-status"]').selectOption('gap');
  await page.reload();
  await expect(page.getByTestId('stage-banner')).toContainText('CTL-HUM-06');
  await page.locator('.stepper').getByRole('link', { name: 'Agent brief' }).click();
  await expect(page.getByTestId('stage-banner')).toBeVisible();
  await expect(page.getByTestId('brief')).toContainText('Release stage: Bounded autonomy (since ');
  // Moving back to Replay clears the banner: nothing is gated that early.
  await page.locator('.stepper').getByRole('link', { name: 'Details' }).click();
  await page.getByLabel('Release stage').selectOption('replay');
  await page.locator('.stepper').getByRole('link', { name: 'Agent brief' }).click();
  await expect(page.getByTestId('stage-banner')).toHaveCount(0);
});

test('EU exposure question only surfaces the EN 18286 note and leaves the tier alone', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  const before = await page.locator('.tier-result .tier-badge').first().innerText();
  await expect(page.getByTestId('eu-note')).toHaveCount(0);
  await page.locator('.stepper').getByRole('link', { name: 'Details' }).click();
  await page.locator('input[name="euExposure"][value="yes"]').check();
  await expect(page.getByTestId('eu-note').getByRole('link')).toHaveAttribute('href', /docs\/sector-notes\/eu-ai-act-en-18286\.md$/);
  await page.locator('.stepper').getByRole('link', { name: 'Risk tier' }).click();
  await expect(page.locator('.tier-result .tier-badge').first()).toHaveText(before);
  await expect(page.getByTestId('eu-note')).toBeVisible();
  await page.locator('.stepper').getByRole('link', { name: 'Details' }).click();
  await page.locator('input[name="euExposure"][value="no"]').check();
  await expect(page.getByTestId('eu-note')).toHaveCount(0);
});

test('fix-in-this-order list puts prerequisites first and updates as evidence changes', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  const box = page.locator('details.fix-box');
  await box.locator('summary').click();
  await expect(box).toContainText('No control is marked Gap or Partly met yet.');
  await page.locator('li.control', { hasText: 'Agent action audit trail' }).locator('select[data-action="ev-status"]').selectOption('gap');
  await expect(box.locator('.fix-order li')).toHaveCount(1);
  await expect(box.locator('.fix-after')).toContainText('Event logging (Not reviewed)');
  await page.locator('li.control', { hasText: 'Event logging' }).locator('select[data-action="ev-status"]').selectOption('partly');
  await expect(box.locator('.fix-order li')).toHaveCount(2);
  await expect(box.locator('.fix-order li').first()).toContainText('Event logging');
  await expect(box.locator('.fix-order li').nth(1)).toContainText('Agent action audit trail');
});

test('target-framework gap count: NIST by function, kept for the register, in the XLSX', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  await expect(page.getByTestId('gap-line')).toHaveCount(0);
  await page.locator('select[data-action="gap-fw"]').selectOption('nist_ai_rmf');
  await expect(page.getByTestId('gap-line')).toContainText(/^0 of \d+ controls mapped to NIST AI RMF/);
  await expect(page.getByTestId('gap-nist').locator('tbody tr')).toHaveCount(4);
  await page.locator('li.control', { hasText: 'Event logging' }).locator('select[data-action="ev-status"]').selectOption('gap');
  await expect(page.getByTestId('gap-line')).toContainText(/^1 of \d+/);
  await page.reload();
  await expect(page.locator('select[data-action="gap-fw"]')).toHaveValue('nist_ai_rmf');
  await page.locator('.stepper').getByRole('link', { name: 'Export' }).click();
  const [xlsx] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (XLSX)' }).click()]);
  const wb = XLSX.read(readFileSync((await xlsx.path())!));
  expect(wb.SheetNames).toContain('Target framework');
  const rows = XLSX.utils.sheet_to_json<Record<string, string | number>>(wb.Sheets['Target framework']);
  expect(rows).toHaveLength(5);
  expect(rows[0].Gap).toBe(1);
});

test('controls step has no horizontal scroll on a phone in Arabic, with a target framework picked', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => { localStorage.setItem('gaigk.lang', 'ar'); localStorage.setItem('gaigk.target.v1', 'nist_ai_rmf'); });
  await page.reload();
  await page.locator('button[data-action="samples"]').click();
  await page.locator('table.register a').first().click();
  await page.goto(page.url().replace(/\/[a-z]+$/, '/controls'));
  await expect(page.getByTestId('gap-nist')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('launch checklist: voice checks by channel, saved, gated by stage, exported, in English and Arabic', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  const step = (name: string) => page.locator('.stepper').getByRole('link', { name }).click();
  const list = page.getByTestId('launch-checklist');
  await step('Agent brief');
  await expect(list.locator('li')).toHaveCount(11);
  await step('Details');
  await page.getByLabel('How do people reach it?').selectOption('voice');
  await page.getByLabel('Release stage').selectOption('shadow');
  await step('Agent brief');
  await expect(list.locator('li')).toHaveCount(16);
  await expect(page.getByTestId('stage-banner')).toContainText('still open for Shadow (live, nothing committed): 2');
  for (const id of ['LC-REL-01', 'LC-ACT-01']) await list.locator(`select[data-check="${id}"]`).selectOption('complete');
  await expect(page.getByTestId('stage-banner')).toHaveCount(0);
  await list.locator('textarea[data-check="LC-ACT-01"]').fill('Register <b>row 4</b>');
  await page.reload();
  await expect(list.locator('textarea[data-check="LC-ACT-01"]')).toHaveValue('Register <b>row 4</b>');
  await expect(page.locator('[data-block="done"]')).toContainText('2 of 16 checks done');
  await page.getByTestId('lang-toggle').click();
  await expect(list.locator('h3')).toHaveText('قائمة التحقق قبل الإطلاق');
  expect(await list.innerText()).not.toMatch(/\b(lc|stage)\.[a-z]/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await page.locator('.actions').getByRole('link', { name: 'التصدير' }).click();
  const [x] = await Promise.all([page.waitForEvent('download'), page.locator('[data-action="ctl-xlsx"]').click()]);
  const wb = XLSX.read(readFileSync((await x.path())!));
  expect(XLSX.utils.sheet_to_json(wb.Sheets['قائمة التحقق قبل الإطلاق'])).toHaveLength(16);
});

test('operating conditions: saved per action and use case, shown in the brief, tier unchanged', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  const before = await page.locator('.tier-result .tier-badge').first().innerText();
  await page.locator('select[data-action="act-unseen"][data-act="recommend"]').selectOption('session');
  await expect(page.locator('select[data-action="act-unseen"][data-act="decide"]')).toBeDisabled();
  await page.locator('.stepper').getByRole('link', { name: 'Details' }).click();
  await page.getByLabel('What does it have to deal with?').selectOption('speech');
  await page.locator('.stepper').getByRole('link', { name: 'Agent brief' }).click();
  await expect(page.locator('[data-block="authority"] tbody tr').nth(1)).toContainText('One case or call');
  await expect(page.locator('[data-block="constraints"]')).toContainText('Open speech');
  await page.getByTestId('lang-toggle').click();
  await expect(page.locator('[data-block="constraints"]')).toContainText('كلام حر');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  await page.getByTestId('lang-toggle').click();
  await page.locator('.stepper').getByRole('link', { name: 'Risk tier' }).click();
  await expect(page.locator('.tier-result .tier-badge').first()).toHaveText(before);
});

test('not-defensible verdict: an imported setting above the ceiling shows on screen, brief and PDF until accepted', async ({ page }) => {
  const answers = { runtime_ai: 'yes', impact: 'recommend-individuals', data: 'personal', affected: 'public', ai_type: 'agentic', autonomy: 'monitored', oversight: 'exceptions', access: 'record', reversibility: 'hard', usage: 'high', complexity: 'low', readiness: 'medium' };
  const uc = { id: 'nd1', name: 'Refund agent', owner: 'Ops', businessUnit: '', purpose: '', status: 'pilot', notes: '', answers, createdAt: '2026-12-01', updatedAt: '2026-12-01', actions: { decide: { permission: 'allowed' } } };
  await page.locator('[data-action="import-file"]').setInputFiles({ name: 'r.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ format: 'gcc-ai-governance-kit/register', version: 1, useCases: [uc] })) });
  await page.getByRole('link', { name: 'Refund agent' }).click();
  await expect(page.getByTestId('verdict')).toContainText('Decide, approve, refuse');
  await page.locator('.stepper').getByRole('link', { name: 'Agent brief' }).click();
  await expect(page.getByTestId('brief').getByTestId('verdict')).toContainText('Not defensible as designed');
  await page.locator('.stepper').getByRole('link', { name: 'Export' }).click();
  await page.evaluate(() => { window.print = () => {}; });
  await page.locator('[data-action="pdf"]').click();
  await expect(page.locator('#print-root .verdict')).toHaveCount(1);
  await page.locator('.stepper').getByRole('link', { name: 'Risk tier' }).click();
  await page.getByRole('button', { name: 'Accept the limit' }).click();
  await expect(page.getByTestId('verdict')).toHaveCount(0);
  await page.locator('select[data-action="act-unseen"][data-act="classify"]').selectOption('day');
  await expect(page.getByTestId('verdict')).toContainText('Classify or route a request');
});

test('organisation tab: stage from six answers, register roll-up, backup and restore, Arabic on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  await page.locator('select[data-ctl="CTL-MON-04"]').selectOption('gap');
  await page.getByRole('link', { name: 'Organisation', exact: true }).click();
  const stage = page.getByTestId('org-stage').locator('[aria-current]');
  await expect(stage).toHaveText('Starting');
  await page.locator('select[data-org="policy"]').selectOption('yes');
  await expect(stage).toHaveText('Principles agreed');
  await page.locator('textarea[data-org="policy"]').fill('Policy <b>v2</b>');
  await expect(page.getByTestId('org-gaps')).toContainText('CTL-MON-04');
  await expect(page.getByTestId('org-themes').locator('tbody tr')).toHaveCount(6);
  const [f] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup (.json)' }).click()]);
  const saved = JSON.parse(readFileSync((await f.path())!, 'utf8'));
  expect(saved.organisation).toEqual({ policy: { answer: 'yes', note: 'Policy <b>v2</b>' } });
  await page.getByTestId('lang-toggle').click();
  await expect(stage).toHaveText('المبادئ معتمدة');
  expect(await page.getByTestId('org').innerText()).not.toMatch(/\borg\.[a-z]/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  // Restore: a full backup brings the check back; an older file without one leaves it alone.
  await page.evaluate(() => localStorage.clear());
  await page.goto('./');
  await page.reload();
  const restore = (o: object) => page.locator('[data-action="import-file"]').setInputFiles({ name: 'r.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(o)) });
  await restore(saved);
  await expect(page.locator('.toast')).toContainText('Imported 2');
  page.on('dialog', (d) => d.accept());
  await restore({ ...saved, organisation: undefined, useCases: saved.useCases.slice(0, 1) });
  await expect(page.locator('.toast')).toContainText('Imported 1');
  await page.goto('./#/org');
  await expect(page.locator('textarea[data-org="policy"]')).toHaveValue('Policy <b>v2</b>');
});

test('UAE AI decree references show as needing verification, on screen and in the CSV', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Citizen service triage agent' }).click();
  await page.getByRole('link', { name: 'See applicable controls' }).click();
  const chip = page.locator('.ref-chip', { hasText: 'UAE AI Decree' }).first();
  await expect(chip).toContainText('Needs verification');
  await page.locator('select[data-action="ctl-fw"]').selectOption('uae_ai_decree');
  await expect(page.locator('li.control').first()).toBeVisible();
  await page.getByRole('link', { name: 'Export' }).last().click();
  const [csv] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Controls (CSV)' }).click()]);
  expect(readFileSync(await csv.path(), 'utf8')).toContain('(Needs verification)');
});

test('legal-effect answer: optional, tier unchanged, switches on the notice and the decision record', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  const badge = page.locator('.tier-result .tier-badge');
  const before = await badge.textContent();
  const step = (name: string) => page.locator('.stepper').getByRole('link', { name }).click();
  await step('Controls');
  await expect(page.locator('li.control', { hasText: 'Notice inside the decision' })).toHaveCount(0);
  await step('Quick check');
  await page.locator('input[name="legal_effect"][value="yes"]').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(badge).toHaveText(before!);
  await step('Controls');
  await expect(page.locator('li.control', { hasText: 'Notice inside the decision' })).toHaveCount(1);
  await expect(page.locator('li.control', { hasText: 'Decision record for each case' })).toHaveCount(1);
  await step('Agent brief');
  await expect(page.getByTestId('launch-checklist').locator('li')).toHaveCount(12);
  await expect(page.getByTestId('launch-checklist')).toContainText('Decision trace drill');
});

test('discretionary decision: the AI can never act alone on it, kept, marked in the brief and export', async ({ page }) => {
  await page.getByRole('button', { name: 'Load 2 sample use cases' }).click();
  await page.getByRole('link', { name: 'Website FAQ chatbot' }).click();
  const step = (name: string) => page.locator('.stepper').getByRole('link', { name }).click();
  await step('Deep-dive');
  for (const [q, v] of [['usage', 'high'], ['complexity', 'low'], ['readiness', 'high']] as const) await page.locator(`input[name="${q}"][value="${v}"]`).check();
  await step('Risk tier');
  const matrix = page.getByTestId('action-matrix');
  const decide = matrix.locator('select[data-action="act-perm"][data-act="decide"]');
  await expect(decide).toHaveValue('allowed');
  await expect(matrix.locator('input[data-action="act-disc"][data-act="recommend"]')).toHaveCount(0);
  await matrix.locator('input[data-action="act-disc"][data-act="decide"]').check();
  await expect(decide).toHaveValue('approval');
  await expect(matrix.locator('tr[data-act="decide"]')).toContainText('capped: discretionary decision');
  await decide.selectOption('allowed');
  await expect(page.locator('.toast')).toContainText('Not saved');
  await expect(decide).toHaveValue('approval');
  await page.reload();
  await expect(page.getByTestId('action-matrix').locator('input[data-action="act-disc"][data-act="decide"]')).toBeChecked();
  await step('Agent brief');
  await expect(page.locator('main')).toContainText("Using AI is not a delegation of the entity's powers.");
  await expect(page.locator('main')).toContainText('(discretionary decision)');
});
