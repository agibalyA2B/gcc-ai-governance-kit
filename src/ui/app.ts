import { applyLang, initialLang, storeLang, t, type Lang } from '../i18n';
import { computeTier, topReasons, aiInScope, type Answers } from '../core/scoring';
import { store } from '../core/store';
import { blankUseCase, sampleUseCases, newId, parseRegister, REGISTER_FORMAT, EU_EXPOSURE, normaliseInputs, type UseCase } from '../core/usecase';
import { setEvidence, type EvidenceStatus } from '../core/evidence';
import { actionMatrix, setAction, type ActionId, type Permission, type Reversible, type Unseen } from '../core/actions';
import { newDeployment } from '../core/products';
import { privateSectorExamples } from '../core/samples';
import { applicableControls } from '../core/controls';
import { FRAMEWORKS, refText, type FrameworkId } from '../core/frameworks';
import { toCsv, toXlsx, download, readTable, type Row } from '../export/tabular';
import { casesFromRows } from '../core/importTable';
import { buildBrief, briefMarkdown, type Audience } from '../core/brief';
import { isStage } from '../core/stage';
import { checkStates, normaliseChannel, setCheck, type CheckStatus } from '../core/checklist';
import { gapCount, nistByFunction, NIST_FUNCTIONS, type GapCount } from '../core/gapcount';
import { normaliseOrg, type OrgAnswer, type OrgItem } from '../core/org';
import * as V from './views';
import { orgReport, orgStageCard, orgView } from './orgView';

const REPO = 'https://github.com/agibalyA2B/gcc-ai-governance-kit';
let lang: Lang = initialLang();
let regFilter = '';
let ctlFw = '';
let ctlVerifiedOnly = false;
let briefAudience: Audience = 'annex';
const showPoints = true;

const app = () => document.getElementById('app')!;
const route = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);

function shell(content: string): string {
  return `<a class="skip" href="#main">${t(lang, 'nav.skip')}</a>
  <header class="header">
    <a class="brand" href="#/"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="#C8A96A" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="16" height="16"/><rect x="6" y="6" width="16" height="16" transform="rotate(45 14 14)"/><circle cx="14" cy="14" r="3"/></svg>${t(lang, 'app.title')}</a>
    <nav class="nav" aria-label="${t(lang, 'nav.primary')}">
      <a href="#/org">${t(lang, 'nav.org')}</a>
      <a href="#/guide">${t(lang, 'nav.guide')}</a>
      <a href="#/scoring">${t(lang, 'nav.scoring')}</a>
      <a href="#/templates">${t(lang, 'nav.templates')}</a>
      <a href="#/about">${t(lang, 'nav.about')}</a>
      <a href="${REPO}" target="_blank" rel="noopener">${t(lang, 'nav.github')}</a>
      <button type="button" class="lang-toggle" data-testid="lang-toggle" lang="${lang === 'ar' ? 'en' : 'ar'}"
        aria-label="${t(lang, 'lang.toggle.label')}">${t(lang, 'lang.toggle')}</button>
    </nav>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer"><p>${t(lang, 'footer.privacy')} · ${t(lang, 'footer.licence')}</p></footer>
  <div id="print-root"></div>
  <div class="toast" role="status" aria-live="polite"></div>`;
}

function toast(msg: string): void {
  const el = document.querySelector<HTMLElement>('.toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}

function stamp(): string { return new Date().toISOString().slice(0, 10); }
function slug(s: string): string { return (s || 'use-case').toLowerCase().replace(/[^a-z0-9؀-ۿ]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40); }

function controlRows(uc: UseCase, fw: FrameworkId[]): Row[] {
  const r = computeTier(uc.answers);
  if (r.tier === 'unacceptable') return [];
  return applicableControls(r.tier, uc.answers, fw).map((c) => {
    const row: Row = {
      [t(lang, 'rep.id')]: c.id,
      [t(lang, 'rep.theme')]: t(lang, `theme.${c.theme}`),
      [t(lang, 'rep.control')]: lang === 'ar' ? c.title_ar : c.title_en,
      [t(lang, 'rep.text')]: lang === 'ar' ? c.control_text_ar : c.control_text_en,
    };
    for (const f of FRAMEWORKS.filter((x) => fw.includes(x.id))) row[f.short] = (c.refs[f.id] ?? []).length ? refText(f.id, c.refs[f.id], t(lang, 'ctl.needs'), '; ') : '';
    row[t(lang, 'rep.status')] = c.verified ? t(lang, 'ctl.verified') : t(lang, 'ctl.needs');
    const e = uc.evidence?.[c.id];
    row[t(lang, 'ev.status')] = e?.status ? t(lang, `ev.${e.status}`) : t(lang, 'ev.unset');
    row[t(lang, 'ev.note')] = e?.note ?? '';
    row[t(lang, 'ctl.sources')] = c.source_urls.join(' ');
    return row;
  });
}

/** One-line summary of the action matrix for the register sheet, grouped by permission. */
function actionSummary(uc: UseCase): string {
  const r = computeTier(uc.answers);
  if (!aiInScope(uc.answers) || !r.quickComplete) return '';
  const rows = actionMatrix(uc.answers, r.tier, uc.actions).rows;
  return (['allowed', 'approval', 'blocked'] as const).map((p) => {
    const ids = rows.filter((x) => x.permission === p).map((x) => t(lang, `act.${x.id}`));
    return ids.length ? `${t(lang, `perm.${p}`)}: ${ids.join('; ')}` : '';
  }).filter(Boolean).join(' | ');
}

/** XLSX sheet for the target-framework gap count (ADR 019); none when no target is picked. */
function gapSheet(uc: UseCase): { name: string; rows: Row[] }[] {
  const target = store.target();
  if (!target) return [];
  const fw = FRAMEWORKS.find((f) => f.id === target)!;
  const row = (label: string, g: GapCount): Row => ({
    [t(lang, 'gap.pick')]: lang === 'ar' ? fw.ar : fw.en, [t(lang, 'gap.fn')]: label, [t(lang, 'gap.controls')]: g.total,
    ...Object.fromEntries((['gap', 'partly', 'unset', 'met', 'na'] as const).map((k) => [t(lang, `ev.${k}`), g[k]])),
  });
  const rows = [row(t(lang, 'reg.filter.all'), gapCount(uc, target, uc.evidence))];
  if (target === 'nist_ai_rmf') { const fns = nistByFunction(uc, uc.evidence); for (const fn of NIST_FUNCTIONS) rows.push(row(t(lang, `nist.${fn}`), fns[fn])); }
  return [{ name: t(lang, 'gap.sheet'), rows }];
}

/** XLSX sheet for the launch checklist (ADR 020); none when the use case gets no brief. */
function launchSheet(uc: UseCase, fw: FrameworkId[]): { name: string; rows: Row[] }[] {
  const r = computeTier(uc.answers);
  if (r.tier === 'unacceptable' || actionMatrix(uc.answers, r.tier).level === 4) return [];
  const applicable = new Set(applicableControls(r.tier, uc.answers, fw).map((c) => c.id));
  const rows = checkStates(uc.channel, uc.checks, uc.evidence, applicable, uc.answers).map(({ item: i, entry, conflicts }): Row => ({
    [t(lang, 'rep.id')]: i.id, [t(lang, 'lc.col.group')]: t(lang, `lc.g.${i.group}`), [t(lang, 'lc.col.check')]: lang === 'ar' ? i.text_ar : i.text_en,
    [t(lang, 'lc.col.evidence')]: lang === 'ar' ? i.evidence_ar : i.evidence_en, [t(lang, 'lc.col.gate')]: t(lang, `stage.${i.gate}`),
    [t(lang, 'ev.status')]: t(lang, `lc.${entry.status || 'unset'}`), [t(lang, 'ev.note')]: entry.note,
    [t(lang, 'gap.controls')]: i.controls.join('; '), [t(lang, 'lc.col.conflict')]: conflicts.join('; '),
  }));
  return [{ name: t(lang, 'lc.sheet'), rows }];
}

function actionRows(uc: UseCase): Row[] {
  const r = computeTier(uc.answers);
  return actionMatrix(uc.answers, r.tier, uc.actions).rows.map((x) => ({
    [t(lang, 'act.col.action')]: `${t(lang, `act.${x.id}`)}${x.discretionary ? ` (${t(lang, 'act.disc.mark')})` : ''}`, [t(lang, 'act.col.rec')]: t(lang, `perm.${x.ceiling}`),
    [t(lang, 'act.col.setting')]: t(lang, `perm.${x.permission}`), [t(lang, 'act.col.limits')]: x.limits,
    [t(lang, 'act.col.unseen')]: x.unseen && x.permission !== 'blocked' ? t(lang, `unseen.${x.unseen}`) : '',
    [t(lang, 'act.col.rev')]: t(lang, `act.rev.${x.reversible || 'unset'}`), [t(lang, 'act.col.approver')]: x.approver,
  }));
}

function registerRows(cases: UseCase[]): Row[] {
  return cases.map((uc) => {
    const r = computeTier(uc.answers);
    return {
      [t(lang, 'uc.name')]: uc.name, [t(lang, 'uc.owner')]: uc.owner, [t(lang, 'uc.businessUnit')]: uc.businessUnit,
      [t(lang, 'uc.purpose')]: uc.purpose, [t(lang, 'uc.status')]: t(lang, `status.${uc.status}`),
      [t(lang, 'reg.product')]: uc.product ?? '', [t(lang, 'uc.deployment')]: uc.deployment ?? '',
      [t(lang, 'reg.type')]: uc.answers.ai_type ? t(lang, `aitype.${uc.answers.ai_type}`) : '',
      [t(lang, 'reg.tier')]: !aiInScope(uc.answers) ? t(lang, 'scope.badge') : r.quickComplete ? t(lang, `tier.${r.tier}`) : t(lang, 'tier.pending'),
      [t(lang, 'tier.points')]: r.points, [t(lang, 'tier.why')]: topReasons(r, lang).join(' | '),
      [t(lang, 'reg.deep')]: r.deepComplete ? t(lang, 'reg.deep.done') : t(lang, 'reg.deep.todo'), [t(lang, 'act.summary')]: actionSummary(uc),
      [t(lang, 'stage.col')]: uc.releaseStage ? t(lang, `stage.${uc.releaseStage}`) : '', [t(lang, 'stage.col.date')]: uc.stageDate ?? '',
      [t(lang, 'reg.updated')]: uc.updatedAt.slice(0, 10),
    };
  });
}

function render(focus = true): void {
  applyLang(lang);
  document.title = t(lang, 'app.title');
  const [page, id, stepRaw] = route();
  let content = '';
  let uc: UseCase | undefined;

  if (!page) content = V.registerView(lang, store.list(), store.frameworks(), store.persistent, regFilter);
  else if (page === 'org') content = orgView(lang, store.org(), store.list(), store.frameworks());
  else if (page === 'guide') content = V.guideView(lang, import.meta.env.BASE_URL);
  else if (page === 'scoring') content = V.scoringView(lang);
  else if (page === 'about') content = V.aboutView(lang);
  else if (page === 'templates') content = V.templatesView(lang, import.meta.env.BASE_URL);
  else if (page === 'new') {
    const fresh = blankUseCase();
    store.save(fresh);
    location.replace(`#/uc/${fresh.id}/details`);
    return;
  } else if (page === 'uc' && id && (uc = store.get1(id))) {
    let step = (V.STEPS as readonly string[]).includes(stepRaw) ? (stepRaw as V.Step) : 'details';
    if (!aiInScope(uc.answers) && step !== 'details') step = 'quick';
    const r = computeTier(uc.answers);
    const body =
      step === 'details' ? V.detailsForm(lang, uc)
      : step === 'quick' ? V.questionsForm(lang, uc, 'quick', showPoints)
      : !r.quickComplete ? `<p class="notice">${t(lang, 'step.locked')}</p><a class="btn" href="#/uc/${uc.id}/quick">${t(lang, 'step.quick')}</a>`
      : step === 'tier' ? V.tierView(lang, uc, r)
      : step === 'deep' ? V.questionsForm(lang, uc, 'deep', showPoints)
      : step === 'controls' ? V.controlsView(lang, uc, r, store.frameworks(), ctlFw, ctlVerifiedOnly, store.target())
      : step === 'brief' ? V.briefView(lang, uc, store.frameworks(), briefAudience)
      : V.exportView(lang, uc);
    content = `<p class="crumb"><a href="#/">${t(lang, 'nav.home')}</a> / ${uc.name ? V.caseBadge(lang, uc, r) : ''} <span>${uc.name ? uc.name.replace(/[<>&]/g, '') : t(lang, 'reg.untitled')}</span></p>
      ${V.stepper(lang, uc, step, r)}${aiInScope(uc.answers) && r.quickComplete ? V.stageBanner(lang, uc, r, store.frameworks()) : ''}${body}`;
  } else content = `<section class="card"><h1 tabindex="-1">${t(lang, 'nf.title')}</h1><a class="btn" href="#/">${t(lang, 'nav.home')}</a></section>`;

  app().innerHTML = shell(content);
  if (focus) (document.querySelector<HTMLElement>('main h1, main h2') ?? document.getElementById('main'))?.focus({ preventScroll: false });
}

function currentUc(): UseCase | undefined { const [page, id] = route(); return page === 'uc' && id ? store.get1(id) : undefined; }

function closeMenus(when: (m: HTMLDetailsElement) => boolean = () => true): void {
  for (const m of document.querySelectorAll<HTMLDetailsElement>('details.menu[open]')) if (when(m)) m.open = false;
}

function onClick(e: Event): void {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-action], .lang-toggle');
  closeMenus((m) => !m.contains(e.target as Node) || !!el);
  if (!el) return;
  if (el.classList.contains('lang-toggle')) {
    lang = lang === 'ar' ? 'en' : 'ar';
    storeLang(lang);
    render(false);
    document.querySelector<HTMLElement>('.lang-toggle')?.focus();
    return;
  }
  const action = el.dataset.action;
  const uc = currentUc();
  switch (action) {
    case 'samples': for (const s of sampleUseCases(lang)) store.save(s); render(); break;
    case 'samples-private': for (const s of privateSectorExamples(lang)) store.save(s); render(); break;
    case 'duplicate': { const src = store.get1(el.dataset.id!); if (src) { store.save({ ...src, id: newId(), name: `${src.name} (${t(lang, 'reg.copy')})`, createdAt: new Date().toISOString() }); render(false); } break; }
    case 'add-deployment': {
      const src = store.get1(el.dataset.id!);
      if (src) {
        if (!src.product) store.save({ ...src, product: src.name });
        const d = newDeployment(src);
        store.save(d);
        location.hash = `#/uc/${d.id}/details`;
      }
      break;
    }
    case 'delete': if (confirm(t(lang, 'reg.confirm.delete'))) { store.remove(el.dataset.id!); render(false); } break;
    case 'clear': if (confirm(t(lang, 'reg.confirm.clear'))) { store.clear(); render(); } break;
    case 'import': document.querySelector<HTMLInputElement>('[data-action="import-file"]')?.click(); break;
    case 'import-table': document.querySelector<HTMLInputElement>('[data-action="import-table-file"]')?.click(); break;
    case 'export-json':
      download(`ai-register-${stamp()}.json`, JSON.stringify({ format: REGISTER_FORMAT, version: 1, kitVersion: __KIT_VERSION__, exportedAt: new Date().toISOString(), useCases: store.list(), organisation: store.org() }, null, 2), 'application/json');
      break;
    case 'export-xlsx':
      download(`ai-register-${stamp()}.xlsx`, toXlsx([{ name: t(lang, 'reg.sheet'), rows: registerRows(store.list()) }], lang === 'ar'), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      break;
    case 'ctl-csv': if (uc) download(`controls-${slug(uc.name)}-${stamp()}.csv`, toCsv(controlRows(uc, store.frameworks())), 'text/csv;charset=utf-8'); break;
    case 'ctl-xlsx': if (uc) download(`controls-${slug(uc.name)}-${stamp()}.xlsx`, toXlsx([{ name: t(lang, 'step.controls'), rows: controlRows(uc, store.frameworks()) }, { name: t(lang, 'act.sheet'), rows: actionRows(uc) }, ...launchSheet(uc, store.frameworks()), ...gapSheet(uc)], lang === 'ar'), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'); break;
    case 'brief-copy':
      if (uc) void copyText(briefMarkdown(buildBrief(uc, lang, store.frameworks(), briefAudience), lang));
      break;
    case 'brief-download':
      if (uc) download(`agent-brief-${briefAudience}-${slug(uc.name)}-${stamp()}.md`, briefMarkdown(buildBrief(uc, lang, store.frameworks(), briefAudience), lang), 'text/markdown;charset=utf-8');
      break;
    case 'act-accept': {
      const id = el.dataset.act as ActionId;
      if (uc) {
        const { ceiling } = actionMatrix(uc.answers, computeTier(uc.answers).tier, uc.actions).rows.find((x) => x.id === id)!;
        store.save({ ...uc, actions: setAction(uc.actions, id, { permission: ceiling }, ceiling) ?? uc.actions });
        render(false);
        document.querySelector<HTMLSelectElement>(`select[data-action="act-perm"][data-act="${id}"]`)?.focus();
      }
      break;
    }
    case 'goto': document.getElementById(el.dataset.target!)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); break;
    case 'print-guide': {
      const g = document.querySelector('.guide');
      if (g) { document.getElementById('print-root')!.innerHTML = g.outerHTML; window.print(); }
      break;
    }
    case 'org-pdf':
      document.getElementById('print-root')!.innerHTML = orgReport(lang, store.org(), store.list(), store.frameworks());
      window.print();
      break;
    case 'pdf':
      if (uc) {
        document.getElementById('print-root')!.innerHTML = V.reportView(lang, uc, computeTier(uc.answers), store.frameworks(), store.target());
        window.print();
      }
      break;
  }
}

function onChange(e: Event): void {
  const el = e.target as HTMLInputElement | HTMLSelectElement;
  if (el.name === 'fw') {
    const checked = [...document.querySelectorAll<HTMLInputElement>('input[name="fw"]:checked')].map((x) => x.value as FrameworkId);
    store.setFrameworks(checked);
    toast(t(lang, 'fw.saved'));
    return;
  }
  if (el.dataset.action === 'brief-aud') {
    briefAudience = el.value as Audience;
    render(false);
    document.querySelector<HTMLInputElement>(`input[name="brief-aud"][value="${briefAudience}"]`)?.focus();
    return;
  }
  if (el.dataset.action === 'filter') { regFilter = el.value; render(false); return; }
  if (el.dataset.action === 'ctl-fw') { ctlFw = el.value; render(false); return; }
  if (el.dataset.action === 'gap-fw') {
    store.setTarget(el.value as FrameworkId | '');
    const uc = currentUc(), box = document.querySelector<HTMLElement>('[data-testid="gap-summary"]');
    if (uc && box) box.innerHTML = V.gapSummary(lang, uc, store.target());
    return;
  }
  if (el.dataset.action === 'ctl-verified') { ctlVerifiedOnly = (el as HTMLInputElement).checked; render(false); return; }
  if (el.dataset.action === 'import-file') { void importFile((el as HTMLInputElement).files?.[0]); return; }
  if (el.dataset.action === 'import-table-file') { void importTableFile((el as HTMLInputElement).files?.[0]); return; }
  if (el.dataset.action === 'ev-status' || el.dataset.action === 'ev-note') { saveEvidence(el); return; }
  if (el.dataset.action === 'org-answer' || el.dataset.action === 'org-note') { saveOrg(el); return; }
  if (['act-perm', 'act-rev', 'act-unseen', 'act-disc'].includes(el.dataset.action ?? '')) { saveAction(el); return; }
  if (el.dataset.action === 'lc-status' || el.dataset.action === 'lc-note') { saveCheck(el); return; }
  const form = el.closest<HTMLFormElement>('form[data-form]');
  const uc = currentUc();
  if (!form || !uc) return;
  if (form.dataset.form === 'details') {
    const fd = new FormData(form);
    store.save({ ...uc, name: String(fd.get('name') ?? '').trim(), owner: String(fd.get('owner') ?? '').trim(), businessUnit: String(fd.get('businessUnit') ?? ''),
      purpose: String(fd.get('purpose') ?? ''), status: String(fd.get('status') ?? 'idea') as UseCase['status'], notes: String(fd.get('notes') ?? ''),
      product: String(fd.get('product') ?? '').trim() || undefined, deployment: String(fd.get('deployment') ?? '').trim() || undefined,
      ...stageFields(uc, String(fd.get('releaseStage') ?? '')), euExposure: euValue(fd.get('euExposure')), channel: normaliseChannel(fd.get('channel')), inputs: normaliseInputs(fd.get('inputs')) });
    if (el.name === 'euExposure') { render(false); document.querySelector<HTMLInputElement>(`input[name="euExposure"][value="${el.value}"]`)?.focus(); }
  } else if (el.type === 'radio') {
    const answers: Answers = { ...uc.answers, [el.name]: el.value };
    store.save({ ...uc, answers });
    if (el.name === 'runtime_ai') {
      render(false);
      document.querySelector<HTMLInputElement>(`input[name="runtime_ai"][value="${el.value}"]`)?.focus();
      return;
    }
    const qs = form.querySelectorAll('fieldset.question');
    const done = [...qs].filter((f) => f.querySelector('input:checked')).length;
    const p = form.querySelector('.progress'); if (p) p.textContent = `${done}/${qs.length}`;
  }
}

const euValue = (v: FormDataEntryValue | null): UseCase['euExposure'] => (EU_EXPOSURE as readonly unknown[]).includes(v) ? (v as UseCase['euExposure']) : undefined;

/** The release stage and its date: the date moves only when the stage changes. */
function stageFields(uc: UseCase, raw: string): Pick<UseCase, 'releaseStage' | 'stageDate'> {
  const releaseStage = isStage(raw) ? raw : undefined;
  if (releaseStage === uc.releaseStage) return { releaseStage, stageDate: uc.stageDate };
  return { releaseStage, stageDate: releaseStage ? stamp() : undefined };
}

/** Saves one control's evidence and refreshes the tally in place, so focus and scroll stay where the user is. */
function saveEvidence(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): void {
  const uc = currentUc();
  const id = el.dataset.ctl;
  if (!uc || !id) return;
  const patch = el.dataset.action === 'ev-status' ? { status: el.value as EvidenceStatus | '' } : { note: el.value };
  const next = { ...uc, evidence: setEvidence(uc.evidence ?? {}, id, patch) };
  store.save(next);
  const li = el.closest<HTMLElement>('li.control');
  if (li && el.dataset.action === 'ev-status') li.dataset.status = el.value;
  const r = computeTier(next.answers);
  const applicable = applicableControls(r.tier, next.answers, store.frameworks());
  const sum = document.querySelector<HTMLElement>('[data-testid="ev-summary"]');
  if (sum) sum.innerHTML = V.evidenceSummaryText(lang, applicable.map((c) => c.id), next.evidence);
  const gap = document.querySelector<HTMLElement>('[data-testid="gap-summary"]');
  if (gap && el.dataset.action === 'ev-status') gap.innerHTML = V.gapSummary(lang, next, store.target());
  const fix = document.querySelector<HTMLElement>('[data-testid="fix-order"]');
  if (fix && el.dataset.action === 'ev-status') fix.innerHTML = V.fixOrderList(lang, applicable, next.evidence);
}

/** Saves one action-matrix edit. A looser permission is refused with a warning; the select goes back to what applies. */
function saveAction(el: HTMLInputElement | HTMLSelectElement): void {
  const uc = currentUc();
  const id = el.dataset.act as ActionId | undefined;
  if (!uc || !id) return;
  const r = computeTier(uc.answers);
  const row = actionMatrix(uc.answers, r.tier, uc.actions).rows.find((x) => x.id === id)!;
  const flag = el instanceof HTMLInputElement && el.dataset.action === 'act-disc';
  // Flagging a discretionary decision tightens an Allowed row to Needs approval in the same step (ADR 028).
  const patch = flag ? { discretionary: el.checked || undefined, ...(el.checked && row.permission === 'allowed' ? { permission: 'approval' as Permission } : {}) }
    : el.dataset.action === 'act-perm' ? { permission: el.value as Permission }
    : el.dataset.action === 'act-rev' ? { reversible: el.value as Reversible }
    : el.dataset.action === 'act-unseen' ? { unseen: el.value as Unseen | '' }
    : { [el.dataset.field === 'approver' ? 'approver' : 'limits']: el.value };
  const next = setAction(uc.actions, id, patch, row.ceiling);
  if (!next) {
    el.value = row.permission;
    toast(t(lang, 'act.loosen.warn').replace('{rec}', t(lang, `perm.${row.ceiling}`)));
    return;
  }
  store.save({ ...uc, actions: Object.keys(next).length ? next : undefined });
  if (el instanceof HTMLSelectElement || flag) {
    const kind = el.dataset.action;
    render(false);
    document.querySelector<HTMLElement>(`[data-action="${kind}"][data-act="${id}"]`)?.focus();
  }
}

/** Saves one launch check. A status change redraws the brief, the banner and any conflict note. */
function saveCheck(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): void {
  const uc = currentUc();
  const id = el.dataset.check;
  if (!uc || !id) return;
  const status = el.dataset.action === 'lc-status';
  store.save({ ...uc, checks: setCheck(uc.checks, id, status ? { status: el.value as CheckStatus | '' } : { note: el.value }) });
  if (!status) return;
  render(false);
  document.querySelector<HTMLSelectElement>(`select[data-action="lc-status"][data-check="${id}"]`)?.focus();
}

/** Saves one entity-check answer or note and refreshes the stage in place. */
function saveOrg(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): void {
  const id = el.dataset.org as OrgItem;
  const org = store.org() ?? {};
  const cur = org[id] ?? { answer: '' as const, note: '' };
  store.setOrg({ ...org, [id]: el.dataset.action === 'org-answer' ? { ...cur, answer: el.value as OrgAnswer | '' } : { ...cur, note: el.value } });
  const box = document.querySelector<HTMLElement>('[data-testid="org-stage"]');
  if (box) box.innerHTML = orgStageCard(lang, store.org());
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast(t(lang, 'br.copied'));
  } catch {
    toast(t(lang, 'br.copy.fail'));
  }
}

function onSubmit(e: Event): void {
  const form = e.target as HTMLFormElement;
  if (!form.dataset.form) return;
  e.preventDefault();
  const uc = currentUc();
  if (!uc) return;
  if (form.dataset.form === 'details') {
    let ok = true;
    for (const k of ['name', 'owner']) {
      const input = form.querySelector<HTMLInputElement>(`[name="${k}"]`)!;
      const err = form.querySelector<HTMLElement>(`#err-${k}`)!;
      const missing = !input.value.trim();
      err.hidden = !missing; input.setAttribute('aria-invalid', String(missing));
      if (missing) { input.setAttribute('aria-describedby', `err-${k}`); if (ok) input.focus(); ok = false; }
    }
    if (ok) location.hash = `#/uc/${uc.id}/quick`;
    return;
  }
  const level = form.dataset.form as 'quick' | 'deep';
  if (level === 'quick' && !uc.answers.runtime_ai) {
    toast(t(lang, 'intake.required'));
    form.querySelector<HTMLInputElement>('input[name="runtime_ai"]')?.focus();
    return;
  }
  const unanswered = [...form.querySelectorAll('fieldset.question')].find((f) => !f.querySelector('input:checked'));
  if (level === 'quick' && unanswered) { toast(t(lang, 'quick.incomplete')); unanswered.querySelector<HTMLInputElement>('input')?.focus(); return; }
  location.hash = level === 'quick' ? `#/uc/${uc.id}/tier` : `#/uc/${uc.id}/tier`;
}

/** Adds imported use cases, asking whether to replace the current register (same rule as a JSON restore). */
function addImported(cases: UseCase[], org?: ReturnType<typeof normaliseOrg>): void {
  const replace = store.list().length ? confirm(t(lang, 'reg.import.replace')) : true;
  // A file without an entity check keeps the current one; a merge never overwrites it.
  if (org && (replace || !store.org())) store.setOrg(org);
  if (replace) store.replaceAll(cases);
  else {
    const existing = new Map(store.list().map((u) => [u.id, u]));
    for (const u of cases) existing.set(u.id, u);
    store.replaceAll([...existing.values()]);
  }
  render();
}

async function importTableFile(file?: File): Promise<void> {
  if (!file) return;
  try {
    const res = casesFromRows(readTable(await file.arrayBuffer()));
    if (!res || !res.cases.length) throw new Error('empty');
    addImported(res.cases);
    toast(t(lang, 'reg.import.table.ok').replace('{n}', String(res.cases.length)).replace('{s}', String(res.skipped.length)).replace('{w}', String(res.warnings.length)));
  } catch {
    toast(t(lang, 'reg.import.table.bad'));
  }
}

async function importFile(file?: File): Promise<void> {
  if (!file) return;
  try {
    const raw = JSON.parse(await file.text());
    const cases = parseRegister(raw);
    if (!cases) throw new Error('schema');
    addImported(cases, normaliseOrg(raw.organisation));
    toast(t(lang, 'reg.import.ok').replace('{n}', String(cases.length)));
  } catch {
    toast(t(lang, 'reg.import.bad'));
  }
}

export function start(): void {
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  document.addEventListener('submit', onSubmit);
  // Evidence notes save as the user types, so closing the tab never loses them.
  document.addEventListener('input', (e) => {
    const el = e.target as HTMLTextAreaElement;
    if (el.dataset?.action === 'ev-note') saveEvidence(el);
    if (el.dataset?.action === 'lc-note') saveCheck(el);
    if (el.dataset?.action === 'org-note') saveOrg(el);
    if (el.dataset?.action === 'act-text') saveAction(el as unknown as HTMLInputElement);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(); });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('afterprint', () => { const p = document.getElementById('print-root'); if (p) p.innerHTML = ''; });
  render(false);
}
