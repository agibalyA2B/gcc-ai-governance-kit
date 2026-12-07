import { t, type Lang } from '../i18n';
import { EVIDENCE_STATUSES } from '../core/evidence';
import type { FrameworkId } from '../core/frameworks';
import { ORG_ANSWERS, ORG_ITEMS, ORG_STAGES, orgRollup, orgStage, type OrgCheck, type OrgItem } from '../core/org';
import type { UseCase } from '../core/usecase';
import { esc } from './html';

/** Organisation tab (ADR 023): entity check, readiness stage and evidence counts across the register. */
const ARTEFACT: Partial<Record<OrgItem, string>> = { executive: '#/templates', committee: '#/templates', register: '#/' };

export function orgStageCard(lang: Lang, org: OrgCheck | undefined): string {
  const now = orgStage(org);
  return `<h2>${t(lang, 'org.stage')}</h2><ol class="org-stages">${ORG_STAGES.map((s) => `<li${s === now ? ' aria-current="step"' : ''}>${t(lang, `org.s.${s}`)}</li>`).join('')}</ol>
    <p>${t(lang, `org.n.${now}`)}</p>`;
}

function rollup(lang: Lang, cases: UseCase[], frameworks: FrameworkId[]): string {
  const r = orgRollup(cases, frameworks);
  const cols = [...EVIDENCE_STATUSES, 'unset'] as const;
  return `<h2>${t(lang, 'org.roll.h')}</h2><p class="small muted">${t(lang, 'org.roll.p').replace('{n}', String(r.counted)).replace('{left}', String(r.left))}</p>
    ${r.counted ? `<div class="table-wrap"><table class="gap-table" data-testid="org-themes"><thead><tr><th scope="col">${t(lang, 'org.theme')}</th>${cols.map((k) => `<th scope="col">${t(lang, `ev.${k}`)}</th>`).join('')}</tr></thead>
      <tbody>${r.themes.map((x) => `<tr><th scope="row">${t(lang, `theme.${x.theme}`)}</th>${cols.map((k) => `<td>${x.counts[k]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    <h3>${t(lang, 'org.gaps.h')}</h3>
    ${r.topGaps.length ? `<ol data-testid="org-gaps">${r.topGaps.map((g) => `<li>${esc(lang === 'ar' ? g.control.title_ar : g.control.title_en)} <span class="muted small">(<bdi>${g.control.id}</bdi>) ${t(lang, 'org.gaps.n').replace('{n}', String(g.n))}</span></li>`).join('')}</ol>`
      : `<p class="muted">${t(lang, 'org.gaps.none')}</p>`}`;
}

export function orgView(lang: Lang, org: OrgCheck | undefined, cases: UseCase[], frameworks: FrameworkId[]): string {
  const help = (id: OrgItem) => { const a = t(lang, `org.a.${id}`); return ARTEFACT[id] ? `<a href="${ARTEFACT[id]}">${a}</a>` : a; };
  return `<section class="card org" data-testid="org"><h1 tabindex="-1">${t(lang, 'org.h')}</h1><p class="muted">${t(lang, 'org.intro')}</p>
    <div data-testid="org-stage" aria-live="polite">${orgStageCard(lang, org)}</div>
    <h2>${t(lang, 'org.check.h')}</h2><ul class="controls">${ORG_ITEMS.map((id) => `<li class="control"><strong id="org-${id}">${t(lang, `org.q.${id}`)}</strong>
      <p class="small muted">${t(lang, 'org.help')} ${help(id)}</p>
      <div class="evidence"><label>${t(lang, 'org.answer')}<select data-action="org-answer" data-org="${id}" aria-describedby="org-${id}"><option value="">${t(lang, 'org.unset')}</option>
        ${ORG_ANSWERS.map((a) => `<option value="${a}" ${org?.[id]?.answer === a ? 'selected' : ''}>${t(lang, `org.${a}`)}</option>`).join('')}</select></label>
      <label>${t(lang, 'ev.note')}<textarea data-action="org-note" data-org="${id}" rows="1" maxlength="1000" aria-describedby="org-${id}">${esc(org?.[id]?.note ?? '')}</textarea></label></div></li>`).join('')}</ul>
    ${rollup(lang, cases, frameworks)}
    <div class="actions"><button type="button" class="btn primary" data-action="org-pdf">${t(lang, 'org.pdf')}</button>
      <button type="button" class="btn" data-action="export-json">${t(lang, 'org.backup')}</button></div></section>`;
}

export function orgReport(lang: Lang, org: OrgCheck | undefined, cases: UseCase[], frameworks: FrameworkId[]): string {
  return `<article class="report" aria-hidden="true"><header><h1>${t(lang, 'org.title')}</h1><p>${new Date().toISOString().slice(0, 10)}</p></header>
    ${orgStageCard(lang, org)}
    <h2>${t(lang, 'org.check.h')}</h2><table class="checklist"><tbody>${ORG_ITEMS.map((id) => `<tr><th>${t(lang, `org.q.${id}`)}</th><td>${t(lang, `org.${org?.[id]?.answer || 'unset'}`)}</td><td class="ev-cell">${esc(org?.[id]?.note ?? '')}</td></tr>`).join('')}</tbody></table>
    ${rollup(lang, cases, frameworks)}
    <footer class="small">${t(lang, 'rep.disclaimer')}</footer></article>`;
}
