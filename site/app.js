(() => {
  const C = window.__CATALOG__;
  const { esc, toHtml, toBilingualHtml } = window.MD;
  const { t, tIn, setLang, getLang, init: i18nInit } = window.I18N;
  const $ = (id) => document.getElementById(id);
  if (!C) { document.querySelector('main').innerHTML = `<p>${t('no.catalog')}</p>`; return; }

  const T = C.taxonomy;
  const caseById = new Map(C.cases.map((c) => [c.id, c]));
  const docById = new Map(C.docs.map((d) => [d.id, d]));
  const reviewClass = { approved: 'ok', draft: 'warn', 'technical-review': 'accent', 'compliance-review': 'accent', retired: 'bad' };
  const fmt = (v) => (v === undefined || v === null || v === '' ? '—' : typeof v === 'number' ? v.toLocaleString('en-US') : esc(v));
  const tx = (cat, key) => { const m = t('tx.' + cat); return (m && m[key]) || key; };
  const EN = window.__CASES_EN__ || {};
  const cl = (c, field) => (getLang() === 'en' && EN[c.id] && EN[c.id][field]) || c[field];
  const REG = window.__REGISTRY_EN__ || {};
  const DOCS_EN = Object.assign({}, window.__DOCS_EN__ || {}, window.__DOCS_EN_GEN__ || {});
  const rl = (section, id, field) => { const r = REG[section]; return (getLang() === 'en' && r && r[id] && r[id][field]) || undefined; };
  // ---------- Side-by-side (bilingual) mode ----------
  // The UI language decides the primary text; in side-by-side mode the other language is shown alongside.
  let bi = false;
  try { bi = localStorage.getItem('ql-bi') === '1'; } catch {}
  const isEn = () => getLang() === 'en';
  const pair = (zh, en) => (isEn() ? [en || zh, en ? zh : ''] : [zh, en || '']);
  // Primary text plus (in side-by-side mode) the other language as a muted second line.
  const B = (zh, en, suffix = '') => {
    const [p, s] = pair(zh, en);
    const main = p === undefined || p === null || p === '' ? '—' : esc(p);
    return main + suffix + (bi && s && s !== p ? `<span class="alt" lang="${isEn() ? 'zh-CN' : 'en'}">${esc(s)}</span>` : '');
  };
  const txB = (cat, key) => B((tIn('zh', 'tx.' + cat) || {})[key] || key, (tIn('en', 'tx.' + cat) || {})[key] || key);
  const regEn = (section, id, field) => REG[section] && REG[section][id] && REG[section][id][field];
  const docTitleEn = (d) => (DOCS_EN[d.id] && DOCS_EN[d.id].title) || (REG.docs && REG.docs[d.id] && REG.docs[d.id].title) || '';
  const body = (zhMd, enMd) => {
    const [p, s] = pair(zhMd, enMd);
    if (!bi || !s) return toHtml(p);
    return toBilingualHtml(p, s, isEn()
      ? { pLang: 'en', sLang: 'zh-CN', pLabel: 'English', sLabel: '中文' }
      : { pLang: 'zh-CN', sLang: 'en', pLabel: '中文', sLabel: 'English' });
  };
  const unitMap = { '条': 'pcs', '吨': 'tonnes', '件': 'pcs', '米': 'm', '套': 'sets', '片': 'panels', '张': 'sheets' };
  const tu = (u) => (getLang() === 'en' && unitMap[u]) || u;

  const updateBuildInfo = () => {
    $('buildInfo').textContent = t('build.info', C.libraryVersion, C.builtAt.slice(0, 10), C.cases.length);
  };

  // ---------- i18n ----------
  i18nInit();
  updateBuildInfo();

  const updateBiBtn = () => {
    document.querySelectorAll('[data-action="bi"]').forEach((b) => {
      b.classList.toggle('active', bi); b.setAttribute('aria-pressed', String(bi));
      b.title = t('bi.title'); b.setAttribute('aria-label', t('bi.title'));
    });
    document.querySelectorAll('[data-action="lang"]').forEach((b) => { b.textContent = isEn() ? '中文' : 'EN'; });
    document.body.classList.toggle('bi-mode', bi);
  };
  updateBiBtn();
  const rerenderAll = () => {
    updateBuildInfo();
    updateBiBtn();
    const filterState = ['fDomain', 'fStage', 'fType', 'fFailure', 'fReview'].map((id) => $(id).value);
    renderFilters();
    ['fDomain', 'fStage', 'fType', 'fFailure', 'fReview'].forEach((id, i) => { $(id).value = filterState[i]; });
    renderCases();
    renderRegistry();
    renderHealth();
    renderDocs();
    renderHome();
    if (!$('reader').hidden) { const top = $('readerBody').scrollTop; route(); $('readerBody').scrollTop = top; }
  };
  document.querySelectorAll('[data-action="lang"]').forEach((b) => b.addEventListener('click', () => { setLang(getLang() === 'zh' ? 'en' : 'zh'); rerenderAll(); }));
  document.querySelectorAll('[data-action="bi"]').forEach((b) => b.addEventListener('click', () => {
    bi = !bi;
    try { localStorage.setItem('ql-bi', bi ? '1' : '0'); } catch {}
    rerenderAll();
  }));

  // ---------- Tabs and routing ----------
  // Top-level tabs follow what readers use them for; old tab names in saved links still work.
  const TABS = ['home', 'cases', 'tools', 'sops', 'regs', 'frameworks', 'interview', 'about'];
  const TAB_ALIAS = { registry: 'regs', governance: 'about', playbooks: 'tools' };
  let currentTab = null;
  const showTab = (name) => {
    document.querySelectorAll('#tabs button').forEach((b) => {
      const on = b.dataset.tab === name;
      b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on));
      if (on) try { b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch {}
    });
    document.querySelectorAll('.tab').forEach((s) => { s.hidden = s.id !== `tab-${name}`; });
    if (currentTab && currentTab !== name) window.scrollTo(0, 0);
    currentTab = name;
  };
  $('tabs').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) location.hash = `tab=${b.dataset.tab}`; });

  // "#tab=cases&stage=production" style hashes; a bare "#case=APP-001" still works.
  const parseHash = () => {
    const o = {};
    decodeURIComponent(location.hash.slice(1)).split('&').forEach((part) => { const i = part.indexOf('='); if (i > 0) o[part.slice(0, i)] = part.slice(i + 1); });
    return o;
  };
  const CASE_FILTERS = { domain: 'fDomain', stage: 'fStage', type: 'fType', failure: 'fFailure', review: 'fReview' };
  const route = () => {
    const p = parseHash();
    if (p.case && caseById.has(p.case)) return openCase(p.case);
    if (p.doc && docById.has(p.doc)) return openDoc(p.doc);
    if (p.star && caseById.has(p.star) && caseById.get(p.star).star) return openStar(p.star);
    closeReader(false);
    let tab = TAB_ALIAS[p.tab] || p.tab;
    if (!TABS.includes(tab)) tab = 'home';
    if (tab === 'cases' && Object.keys(CASE_FILTERS).some((k) => k in p)) {
      $('q').value = '';
      Object.entries(CASE_FILTERS).forEach(([k, id]) => { $(id).value = p[k] || ''; });
      renderCases();
    }
    if (tab === 'regs' && ['standards', 'regulations', 'metrics'].includes(p.reg)) {
      regView = p.reg; document.querySelectorAll('[data-reg]').forEach((x) => x.classList.toggle('active', x.dataset.reg === regView)); renderRegistry();
    }
    lastTab = tab;
    showTab(tab);
  };
  window.addEventListener('hashchange', route);

  // ---------- Case list ----------
  const fill = (id, label, entries) => {
    $(id).innerHTML = `<option value="">${t('filter.all', label)}</option>` + entries.map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join('');
  };
  const renderFilters = () => {
    fill('fDomain', t('filter.domain'), Object.keys(T.domains).map((k) => [k, tx('domains', k)]));
    fill('fStage', t('filter.stage'), Object.keys(T.stages).map((k) => [k, tx('stages', k)]));
    fill('fType', t('filter.type'), Object.keys(T.caseTypes).map((k) => [k, tx('caseTypes', k)]));
    const usedFailures = [...new Set(C.cases.flatMap((c) => c.failureModes))];
    fill('fFailure', t('filter.failure'), usedFailures.map((k) => [k, tx('failureModes', k)]));
    fill('fReview', t('filter.review'), Object.keys(T.reviewStatuses).map((k) => [k, tx('reviewStatuses', k)]));
  };
  renderFilters();

  const card = (c) => `
    <button class="card" data-case="${c.id}">
      <div class="badges">
        <span class="badge accent">${c.id}</span>
        <span class="badge">${esc(tx('domains', c.domain))}</span>
        <span class="badge">${esc(tx('stages', c.stage))}</span>
        <span class="badge">${esc(tx('caseTypes', c.caseType))}</span>
        <span class="badge ${reviewClass[c.review.status] || ''}">${esc(tx('reviewStatuses', c.review.status))}</span>
      </div>
      <h3>${B(c.title, EN[c.id] && EN[c.id].title)}</h3>
      <div class="headline">${esc(cl(c, 'headline'))}</div>
      <p>${esc(cl(c, 'summary'))}</p>
    </button>`;

  const renderCases = () => {
    const q = $('q').value.trim().toLowerCase();
    const f = { domain: $('fDomain').value, stage: $('fStage').value, caseType: $('fType').value, failure: $('fFailure').value, review: $('fReview').value };
    const list = C.cases.filter((c) => (!f.domain || c.domain === f.domain) && (!f.stage || c.stage === f.stage) && (!f.caseType || c.caseType === f.caseType)
      && (!f.failure || c.failureModes.includes(f.failure)) && (!f.review || c.review.status === f.review)
      && (!q || [c.id, c.title, c.summary, c.product, ...(EN[c.id] ? [EN[c.id].title, EN[c.id].summary, EN[c.id].product] : []), ...c.standards, ...c.failureModes.flatMap((x) => [(tIn('zh', 'tx.failureModes') || {})[x], (tIn('en', 'tx.failureModes') || {})[x]])].join(' ').toLowerCase().includes(q)));
    $('caseGrid').innerHTML = list.map(card).join('') || `<p class="muted">${t('no.match')}</p>`;
    $('caseCount').textContent = `${list.length} / ${C.cases.length}`;
  };
  ['q', 'fDomain', 'fStage', 'fType', 'fFailure', 'fReview'].forEach((id) => $(id).addEventListener('input', renderCases));
  $('caseGrid').addEventListener('click', (e) => { const b = e.target.closest('[data-case]'); if (b) location.hash = `case=${b.dataset.case}`; });

  // ---------- Tool tags, case lists on tool pages, and "cited by" ----------
  // Tag → tool page comes from taxonomy.toolPlaybooks; both lists are built from existing data, so nothing is maintained by hand.
  const TP = T.toolPlaybooks || {};
  const toolChip = (tag) => (TP[tag] && docById.has(TP[tag]) ? `<a class="chip" href="#doc=${esc(TP[tag])}">${esc(tag)}</a>` : `<span class="badge">${esc(tag)}</span>`);
  const citedBy = new Map();
  for (const d of C.docs) {
    for (const m of d.content.matchAll(/\]\(doc:([A-Za-z0-9-]+)\)/g)) {
      if (m[1] === d.id) continue;
      if (!citedBy.has(m[1])) citedBy.set(m[1], new Set());
      citedBy.get(m[1]).add(d.id);
    }
  }
  const NO_CITED_BY = ['governance', 'template'];
  const docFooter = (d) => {
    let html = '';
    if (d.docType === 'playbook') {
      const tags = Object.keys(TP).filter((k) => TP[k] === d.id);
      const list = C.cases.filter((c) => c.review.status !== 'retired' && c.tools.some((x) => tags.includes(x)));
      if (list.length) {
        const groups = Object.keys(T.domains).map((dm) => [dm, list.filter((c) => c.domain === dm)]).filter(([, l]) => l.length);
        html += `<details class="backlinks"><summary>${t('doc.casesUsing', list.length)}</summary>${groups.map(([dm, l]) => `<h4>${txB('domains', dm)}</h4><ul>${l.map((c) => `<li><a href="#case=${esc(c.id)}">${esc(c.id)}</a> ${B(c.title, EN[c.id] && EN[c.id].title)} <span class="muted">${c.tools.filter((x) => tags.includes(x)).map(esc).join(' · ')}</span></li>`).join('')}</ul>`).join('')}</details>`;
      }
    }
    if (!NO_CITED_BY.includes(d.docType) && citedBy.has(d.id)) {
      const ids = [...citedBy.get(d.id)].filter((x) => docById.has(x)).sort();
      if (ids.length) html += `<details class="backlinks"><summary>${t('doc.citedBy', ids.length)}</summary><ul>${ids.map((x) => { const r = docById.get(x); return `<li><a href="#doc=${esc(x)}">${esc(x)}</a> ${B(r.title, docTitleEn(r))}</li>`; }).join('')}</ul></details>`;
    }
    return html ? `<hr>${html}` : '';
  };

  // ---------- Reader ----------
  let lastTab = 'home';
  const openReader = (meta, titleHtml, html) => {
    $('readerMeta').innerHTML = meta; $('readerTitle').innerHTML = titleHtml; $('readerBody').innerHTML = html;
    $('reader').classList.toggle('bi-wide', bi && html.includes('class="bi"'));
    $('reader').hidden = false; $('readerBody').scrollTop = 0; document.body.style.overflow = 'hidden';
  };
  const closeReader = (updateHash = true) => {
    if ($('reader').hidden) return;
    $('reader').hidden = true; document.body.style.overflow = '';
    if (updateHash) location.hash = `tab=${lastTab}`;
  };
  $('readerClose').addEventListener('click', () => closeReader());
  $('reader').addEventListener('click', (e) => { if (e.target.id === 'reader') closeReader(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeReader(); });

  const factsHtml = (c) => {
    const e = EN[c.id] || {};
    const m = C.metrics;
    const mth = t('fact.metrics.th');
    const rows = c.metrics.map((x, i) => {
      const d = m[x.metric] || { label: x.metric, unit: '' };
      const show = (k) => fmt(x.display?.[k] ?? (k === 'after' && x.afterQualifier ? x.afterQualifier + ' ' + x[k] : x[k]));
      const mUnit = rl('metrics', x.metric, 'unit') || d.unit;
      const nv = e.metricNotes && e.metricNotes[x.metric];
      // 同一指标有多行时，英文备注按行顺序写成数组
      const enNote = Array.isArray(nv) ? nv[c.metrics.slice(0, i).filter((y) => y.metric === x.metric).length] : nv;
      const note = x.note || enNote ? B(x.note, enNote) : '—';
      return `<tr><td>${B(d.label, regEn('metrics', x.metric, 'label'), x.headline ? ' ★' : '')}</td><td>${show('baseline')}</td><td>${show('before')}</td><td>${show('after')}</td><td>${fmt(x.target)}</td><td>${esc(mUnit)}</td><td>${note}</td></tr>`;
    }).join('');
    const cOrderUnit = (isEn() && e.order && e.order.unit) || tu((c.order && c.order.unit) || '');
    const std = c.standards.map((s) => { const r = C.standards[s]; return `<span class="badge ${r.status === 'withdrawn' ? 'bad' : r.verifiedAt ? 'ok' : ''}" title="${esc(rl('standards', s, 'title') || r.title)}">${esc(r.code.startsWith(r.org) ? r.code : r.org + ' ' + r.code)}</span>`; }).join('') || '<span class="muted">—</span>';
    const regs = [...c.regulations, ...(c.historicalRegulations || [])].map((s) => { const r = C.regulations[s]; const rTitle = (isEn() && regEn('regulations', s, 'title')) || r.title; return `<span class="badge ${r.status === 'rescinded' ? 'bad' : r.verifiedAt ? 'ok' : 'warn'}" title="${esc(rTitle)}">${esc(r.citation)}${r.status === 'rescinded' ? ` (${t('reg.status.rescinded')})` : r.verifiedAt ? '' : ` (${t('reg.toVerify')})`}</span>`; }).join('') || '<span class="muted">—</span>';
    let html = `<div class="facts">
      <div class="factline"><span>${t('fact.product')}：${B(c.product, e.product)}</span>${c.order ? `<span>${t('fact.order')}：${fmt(c.order.quantity)} ${esc(cOrderUnit)}${c.order.fobUsd ? ` · FOB $${c.order.fobUsd}` : ''}</span>` : ''}<span>${t('fact.provenance')}：${esc(tx('provenance', c.provenance))}</span><span>${t('fact.version')} ${esc(c.version)} · ${t('fact.updated')} ${esc(c.updatedAt)}</span></div>
      ${c.tools.length ? `<div class="factline"><span>${t('fact.tools')}：</span><span class="chips">${c.tools.map(toolChip).join('')}</span></div>` : ''}
      <div class="factline"><span>${t('fact.failureModes')}：</span>${c.failureModes.map((x) => `<span class="badge">${txB('failureModes', x)}</span>`).join('')}</div>
      <div class="factline"><span>${t('fact.standards')}：</span>${std}</div>
      <div class="factline"><span>${t('fact.regulations')}：</span>${regs}</div>
      <h2>${t('fact.metrics.title')}</h2>
      <div class="table-wrap"><table><thead><tr>${mth.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
    if (c.ledger) {
      const eLedger = e.ledger || {};
      const [lBasis] = pair(c.ledger.basis, eLedger.basis);
      const eItems = eLedger.items || [];
      html += `<h2>${t('fact.ledger')}（${esc(lBasis)}）</h2><div class="table-wrap"><table><tbody>${c.ledger.items.map(([k, v], i) => `<tr><td>${B(k, eItems[i] && eItems[i][0])}</td><td>$${fmt(v)}</td></tr>`).join('')}<tr><th>${t('fact.ledger.total')}</th><th>$${fmt(c.ledger.totalUsd)}</th></tr></tbody></table></div><p class="muted">${t('fact.ledger.borne')}：${B(c.ledger.allocation, eLedger.allocation)}</p>`;
    }
    if (c.disposition?.length) {
      const dth = t('fact.disposition.th');
      const eDisp = e.disposition || [];
      html += `<h2>${t('fact.disposition')}</h2><div class="table-wrap"><table><thead><tr>${dth.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.disposition.map((d, i) => `<tr><td>${B(d.scope, eDisp[i] && eDisp[i].scope)}</td><td>${fmt(d.quantity)} ${esc(tu(d.unit))}</td><td>${txB('dispositionDecisions', d.decision)}</td><td>${B(d.rationale, eDisp[i] && eDisp[i].rationale)}</td></tr>`).join('')}</tbody></table></div>`;
    }
    const r = c.review;
    const [rNotes] = pair(r.notes || '', e.reviewNotes);
    html += `<p class="muted">${t('fact.review')}：${esc(tx('reviewStatuses', r.status))}；${t('fact.techReviewer')}：${fmt(r.technicalReviewer)}；${t('fact.compReviewer')}：${fmt(r.complianceReviewer)}；${esc(rNotes || '')}</p></div><hr>`;
    return html;
  };

  function openCase(id) {
    const c = caseById.get(id);
    const meta = `<span class="badge accent">${c.id}</span> <span class="badge">${esc(tx('domains', c.domain))}</span> <span class="badge">${esc(tx('stages', c.stage))}</span> <span class="badge">${esc(tx('caseTypes', c.caseType))}</span> <span class="badge warn">${t('case.illustrative')}</span>${c.star ? ` <a class="badge ok" href="#star=${c.id}">${t('case.star')} →</a>` : ''}`;
    const eCase = EN[c.id] || {};
    openReader(meta, B(c.title, eCase.title), factsHtml(c) + body(c.narrative, eCase.narrative));
  }
  // STAR 讲稿：有 star.en.md 时英文界面显示英文，对照模式中英并排；没有英文时英文界面附一行说明
  function openStar(id) {
    const c = caseById.get(id);
    const eStar = EN[c.id] && EN[c.id].star;
    const meta = `<span class="badge accent">${c.id}</span> <span class="badge">${t('case.star')}</span> <span class="badge warn">${t('case.illustrative')}</span> <a class="badge" href="#case=${c.id}">← ${t('case.backToCase')}</a>`;
    const strip = (md) => md.replace(/^#\s+.+\n/, '');
    openReader(meta, `${t('case.star')}${isEn() ? ': ' : '：'}${B(c.title, EN[c.id] && EN[c.id].title)}`, (isEn() && !eStar ? `<p class="muted">${t('star.zhOnly')}</p>` : '') + body(strip(c.star), eStar ? strip(eStar) : undefined));
  }
  function openDoc(id) {
    const d = docById.get(id);
    const strip = (md) => (md ? md.replace(/^#\s+.+\n/, '') : md);
    openReader(`<span class="badge accent">${esc(d.id)}</span> <span class="badge">${esc(d.docType)}</span> <span class="badge ${d.status === 'approved' ? 'ok' : 'warn'}">${esc(tx('docStatuses', d.status))}</span> <span class="muted">${esc(d.path)}</span>`, B(d.title, docTitleEn(d)), body(strip(d.content), strip(DOCS_EN[d.id] && DOCS_EN[d.id].content)) + docFooter(d));
  }

  // ---------- Registries ----------
  let regView = 'standards';
  const renderRegistry = () => {
    const q = $('regQ').value.trim().toLowerCase();
    const match = (o) => !q || JSON.stringify(o).toLowerCase().includes(q);
    const usedStd = {}; const usedReg = {};
    C.cases.forEach((c) => { c.standards.forEach((s) => { usedStd[s] = (usedStd[s] || 0) + 1; }); c.regulations.forEach((s) => { usedReg[s] = (usedReg[s] || 0) + 1; }); });
    let html = '';
    if (regView === 'standards') {
      const th = t('reg.std.th');
      html = `<div class="table-wrap"><table><thead><tr>${th.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${Object.entries(C.standards).filter(([k, v]) => match([k, v])).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v.org)} ${esc(v.code)}</td><td>${B(v.title, regEn('standards', k, 'title'))}</td><td>${esc(rl('standards', k, 'kind') || v.kind)}</td><td><span class="badge ${v.status === 'withdrawn' ? 'bad' : 'ok'}">${v.status === 'withdrawn' ? t('reg.status.withdrawn', v.withdrawnYear) : t('reg.status.active')}</span></td><td>${v.edition ? esc(v.edition) : '—'}</td><td>${v.verifiedAt ? (v.sourceUrl ? `<a href="${esc(v.sourceUrl)}" target="_blank" rel="noopener">${esc(v.verifiedAt)}</a>` : esc(v.verifiedAt)) : `<span class="badge warn">${t('reg.unverified')}</span>`}</td><td>${usedStd[k] || 0}</td><td>${v.notes ? B(v.notes, regEn('standards', k, 'notes')) : '—'}</td></tr>`).join('')}</tbody></table></div>`;
    } else if (regView === 'regulations') {
      const th = t('reg.regs.th');
      html = `<div class="table-wrap"><table><thead><tr>${th.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${Object.entries(C.regulations).filter(([k, v]) => match([k, v])).map(([k, v]) => { const re = (REG.regulations && REG.regulations[k]) || {}; const enReqs = re.requirements || []; return `<tr><td>${esc(v.citation)}<br><span class="muted">${esc(k)} · ${esc(v.agency)}</span></td><td>${B(v.title, re.title)}</td><td>${B(v.appliesTo, re.appliesTo)}</td><td><ul>${v.requirements.map((r, i) => `<li>${B(r, enReqs[i])}</li>`).join('')}</ul>${(v.sources || []).map((s) => `<a href="${esc(s)}" target="_blank" rel="noopener">${t('reg.regs.source')}</a>`).join(' ')}</td><td><span class="badge ${v.status === 'rescinded' ? 'bad' : 'ok'}">${v.status === 'rescinded' ? t('reg.status.rescinded') : t('reg.status.inforce')}</span></td><td>${v.verifiedAt ? esc(v.verifiedAt) : `<span class="badge warn">${t('reg.toVerify')}</span>`}</td><td>${usedReg[k] || 0}</td></tr>`; }).join('')}</tbody></table></div>`;
    } else {
      const th = t('reg.met.th');
      const dir = t('reg.met.dir');
      html = `<div class="table-wrap"><table><thead><tr>${th.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${Object.entries(C.metrics).filter(([k, v]) => match([k, v])).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${B(v.label, regEn('metrics', k, 'label'))}</td><td>${esc(rl('metrics', k, 'unit') || v.unit)}</td><td>${esc(v.type)}</td><td>${dir[v.direction]}</td><td>${v.cpkAllowed ? t('reg.met.cpk.yes') : `<span class="badge warn">${t('reg.met.cpk.no')}</span>`}</td><td>${B(v.definition, regEn('metrics', k, 'definition'))}</td></tr>`).join('')}</tbody></table></div>`;
    }
    $('regBody').innerHTML = html;
  };
  document.querySelectorAll('[data-reg]').forEach((b) => b.addEventListener('click', () => {
    regView = b.dataset.reg; document.querySelectorAll('[data-reg]').forEach((x) => x.classList.toggle('active', x === b)); renderRegistry();
  }));
  $('regQ').addEventListener('input', renderRegistry);

  // ---------- Governance health ----------
  const translateMsg = (msg) => {
    if (getLang() !== 'en') return msg;
    return msg
      .replace(/没有来源链接（([^）]+)）/, 'No source link ($1)')
      .replace(/所引用法规 (.+?) 未核实或已超过 (\d+) 天/, 'Referenced regulation $1 unverified or older than $2 days');
  };
  const translateCitation = (c) => {
    if (getLang() !== 'en') return c;
    const re = REG.regulations;
    if (re) { for (const [k, v] of Object.entries(re)) { if (C.regulations[k] && C.regulations[k].citation === c && v.title) return v.title; } }
    const citMap = { '各州填充物法规': 'State Stuffed Article Laws' };
    return citMap[c] || c;
  };
  const renderHealth = () => {
    const H = C.health;
    const unverStd = H.unverifiedStandards;
    const uvth = t('health.unverified.th');
    $('health').innerHTML = `
      <h2>${t('health.title')}</h2>
      <div class="stats">
        <div class="stat"><span class="muted">${t('health.errors')}</span><b>${H.errors.length}</b></div>
        <div class="stat"><span class="muted">${t('health.warnings')}</span><b>${H.warnings.length}</b></div>
        <div class="stat"><span class="muted">${t('health.approved')}</span><b>${H.reviewStatus.approved || 0} / ${C.cases.length}</b></div>
        <div class="stat"><span class="muted">${t('health.unreg')}</span><b>${H.unverifiedRegulations.length} / ${H.totalRegulations}</b></div>
        <div class="stat"><span class="muted">${t('health.unstd')}</span><b>${unverStd} / ${H.totalStandards}</b></div>
        <div class="stat"><span class="muted">${t('health.owner')}</span><b>${H.regulationOwnerAssigned ? t('health.owner.yes') : t('health.owner.no')}</b></div>
      </div>
      <h3>${t('health.unverified.title')}</h3>
      <div class="table-wrap"><table><thead><tr>${uvth.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${H.unverifiedRegulations.filter((r) => r.referencedBy).sort((a, b) => b.referencedBy - a.referencedBy).map((r) => `<tr><td>${esc(translateCitation(r.citation))}</td><td>${r.referencedBy}</td></tr>`).join('') || `<tr><td colspan="2">${t('health.unverified.none')}</td></tr>`}</tbody></table></div>
      <details><summary>${t('health.warnings.summary', H.warnings.length)}</summary><ul class="warnlist">${H.warnings.map((w) => `<li><code>${esc(w.where)}</code> ${esc(translateMsg(w.msg))}</li>`).join('')}</ul></details>
      ${H.errors.length ? `<h3>${t('health.errors.title')}</h3><ul class="warnlist">${H.errors.map((w) => `<li><code>${esc(w.where)}</code> ${esc(translateMsg(w.msg))}</li>`).join('')}</ul>` : ''}`;
  };
  renderHealth();

  const docCard = (d) => `<button class="card" data-doc="${esc(d.id)}"><div class="badges"><span class="badge accent">${esc(d.id)}</span><span class="badge ${d.status === 'approved' ? 'ok' : 'warn'}">${esc(tx('docStatuses', d.status))}</span></div><h3>${B(d.title, docTitleEn(d))}</h3></button>`;
  // Documents grouped by what readers use them for; any document not listed lands under "Other" in its tab.
  const DOC_GROUPS = {
    toolsList: { types: ['playbook'], groups: [['grp.tools.solve', ['PB-8D', 'PB-RCA', 'PB-PARETO', 'PB-PDCA', 'PB-DMAIC']], ['grp.tools.prevent', ['PB-FMEA', 'PB-QCP']], ['grp.tools.stats', ['PB-AQL', 'PB-MSA', 'PB-SPC', 'PB-DOE']]] },
    sopsList: { types: ['sop', 'form'], groups: [['grp.sops.base', ['SOP-BASE-00', 'SOP-BASE-01', 'SOP-BASE-02', 'SOP-BASE-03', 'SOP-F01', 'SOP-F02', 'SOP-F03', 'SOP-F04', 'SOP-F05', 'SOP-F06', 'SOP-F07', 'SOP-F08', 'SOP-F09', 'SOP-F10', 'SOP-F11', 'SOP-F12', 'SOP-F13', 'SOP-F14', 'SOP-F15', 'SOP-F16', 'SOP-F17', 'SOP-F18', 'SOP-F19', 'SOP-F20', 'SOP-F21', 'SOP-F22', 'SOP-F23', 'SOP-F24']], ['grp.sops.forms', ['FORM-AUDIT', 'FORM-CAP', 'FORM-CONCESSION', 'FORM-TEST-REQ']], ['grp.sops.proc', ['SOP-PPM', 'SOP-IQC', 'SOP-8D', 'SOP-RCL']], ['grp.sops.collab', ['SOP-DFQ', 'SOP-FABRIC', 'SOP-SOURCING', 'SOP-COMPLIANCE']]] },
    refList: { types: ['reference'], groups: [['grp.regs.guides', ['REF-US-REGS', 'REF-CPSIA', 'REF-TEST-MATRIX', 'REF-DEFECT-MAP']]] },
    fwList: { types: ['framework'], groups: [['grp.frameworks', ['FW-QMM', 'FW-SQA', 'FW-COQ', 'FW-QDA']]], noTitle: true },
    intList: { types: ['interview'], groups: [['grp.int.main', ['INT-QA-BANK', 'INT-QUESTION-MAP', 'INT-STAR-INDEX', 'INT-CONFLICT']], ['grp.int.rule', ['GOV-08']]] },
    aboutList: { types: ['governance', 'template'], groups: [['grp.about.gov', null, 'governance'], ['grp.about.tpl', null, 'template']] },
  };
  const renderDocs = () => {
    Object.entries(DOC_GROUPS).forEach(([el, cfg]) => {
      const placed = new Set();
      const blocks = cfg.groups.map(([key, ids, type]) => {
        const docs = ids ? ids.filter((id) => docById.has(id)).map((id) => docById.get(id))
          : C.docs.filter((d) => d.docType === type).sort((a, b) => a.id.localeCompare(b.id));
        docs.forEach((d) => placed.add(d.id));
        return [key, docs];
      });
      const rest = C.docs.filter((d) => cfg.types.includes(d.docType) && !placed.has(d.id)).sort((a, b) => a.id.localeCompare(b.id));
      if (rest.length) blocks.push(['grp.other', rest]);
      $(el).innerHTML = blocks.filter(([, docs]) => docs.length).map(([key, docs]) =>
        `${cfg.noTitle && blocks.length === 1 ? '' : `<h2 class="group-title">${esc(t(key))}</h2>`}<div class="doclist">${docs.map(docCard).join('')}</div>`).join('');
    });
  };
  renderDocs();

  // ---------- Home: two reading paths and the product lifecycle map ----------
  const SHORT = {
    'SOP-DFQ': ['设计质量前置 DFQ', 'Design for quality (DFQ)'], 'SOP-SOURCING': ['验厂与供应商准入', 'Factory audit and supplier approval'],
    'SOP-FABRIC': ['面料风险前置拦截', 'Fabric risk control'], 'SOP-PPM': ['产前会', 'Pre-production meeting'],
    'SOP-IQC': ['面辅料来料检验', 'Incoming inspection'], 'SOP-COMPLIANCE': ['合规与进关', 'Compliance and customs'],
    'SOP-8D': ['客户投诉与 8D', 'Complaints and 8D'], 'SOP-RCL': ['召回与市场纠正', 'Recall and corrective action'],
    'SOP-F04': ['化学品与限用物质', 'Chemicals and restricted substances'], 'SOP-F12': ['中期检验', 'Inline inspection'],
    'SOP-F14': ['尾查、终检与放行', 'Final inspection and release'], 'SOP-F16': ['送检与报告审核', 'Testing and report review'],
    'SOP-F13': ['断针与利器管控', 'Needles and sharp tools'], 'SOP-F17': ['包装、标签与出货', 'Packing, labels and shipment'], 'SOP-F24': ['变更控制', 'Change control'], 'SOP-F18': ['标识与追溯', 'Identification and traceability'],
    'SOP-F06': ['订单与合同评审', 'Order and contract review'], 'SOP-F11': ['裁剪控制', 'Cutting control'], 'SOP-F15': ['不合格品与返工', 'Nonconforming product and rework'], 'SOP-F21': ['颜色管理', 'Color management'],
    'SOP-F01': ['文件、样品与记录', 'Documents, samples and records'], 'SOP-F02': ['培训与判定校准', 'Training and judgment calibration'], 'SOP-F03': ['检测设备校准', 'Equipment calibration'], 'SOP-F05': ['面辅料厂与外发厂', 'Suppliers and subcontractors'],
    'SOP-F07': ['打样与样品批核', 'Sampling and sample approval'], 'SOP-F08': ['流程图与控制计划', 'Flow chart and control plan'], 'SOP-F09': ['产前评审与试产', 'Pre-production review and trial run'], 'SOP-F10': ['来料检验与放行', 'Incoming inspection and release'],
    'SOP-F19': ['客诉与纠正措施', 'Complaints and corrective action'], 'SOP-F20': ['质量目标与改进', 'Quality objectives and improvement'], 'SOP-F22': ['设备与工艺参数', 'Equipment and process parameters'], 'SOP-F23': ['现场环境与仓储', 'Workplace and storage'],
    'PB-FMEA': ['FMEA', 'FMEA'], 'PB-QCP': ['控制计划', 'Control plan'], 'PB-DOE': ['DOE 实验设计', 'DOE'],
    'PB-AQL': ['AQL 抽检', 'AQL sampling'], 'PB-SPC': ['SPC 与 Cpk', 'SPC and Cpk'], 'PB-MSA': ['MSA 测量系统分析', 'MSA'],
    'PB-8D': ['8D', '8D'], 'PB-RCA': ['鱼骨图与 5-Why', 'Fishbone and 5-Why'], 'PB-DMAIC': ['DMAIC', 'DMAIC'],
    'PB-PARETO': ['帕累托分析', 'Pareto analysis'], 'PB-PDCA': ['PDCA', 'PDCA'],
  };
  const LIFECYCLE = [
    ['development', ['SOP-SOURCING', 'SOP-F05', 'SOP-F06', 'SOP-DFQ', 'SOP-F01', 'SOP-F07', 'SOP-FABRIC', 'SOP-F21', 'SOP-F08', 'SOP-PPM', 'SOP-F09', 'SOP-F24'], ['PB-FMEA', 'PB-QCP', 'PB-DOE']],
    ['production', ['SOP-IQC', 'SOP-F10', 'SOP-F04', 'SOP-F02', 'SOP-F03', 'SOP-F22', 'SOP-F11', 'SOP-F12', 'SOP-F13', 'SOP-F15'], ['PB-QCP', 'PB-AQL', 'PB-SPC', 'PB-MSA']],
    ['shipment', ['SOP-F14', 'SOP-F16', 'SOP-F23', 'SOP-F17', 'SOP-COMPLIANCE'], ['PB-AQL']],
    ['post-market', ['SOP-8D', 'SOP-F19', 'SOP-RCL', 'SOP-F18', 'SOP-F20'], ['PB-8D', 'PB-RCA', 'PB-PARETO', 'PB-PDCA', 'PB-DMAIC']],
  ];
  const chip = (id) => {
    if (!docById.has(id)) return '';
    const [zh, en] = SHORT[id] || [docById.get(id).title, docTitleEn(docById.get(id))];
    return `<a class="chip" href="#doc=${esc(id)}">${B(zh, en)}</a>`;
  };
  const step = (href, key, arg) => {
    const [title, desc] = t(key);
    return `<li><a href="${href}"><b>${esc(title)}</b><span>${esc(typeof desc === 'function' ? desc(arg) : desc)}</span></a></li>`;
  };
  const renderHome = () => {
    const nStar = C.cases.filter((c) => c.star).length;
    const nType = (ty) => C.docs.filter((d) => d.docType === ty).length;
    const stat = (href, n, key) => `<a class="hstat" href="${href}"><b>${n}</b><span>${esc(t(key))}</span></a>`;
    const stageCount = (st) => C.cases.filter((c) => c.stage === st).length;
    $('home').innerHTML = `
      <div class="home-hero">
        <h1>${esc(t('home.title'))}</h1>
        <p class="lead">${esc(t('home.lead'))}</p>
        <div class="home-stats">
          ${stat('#tab=cases', C.cases.length, 'home.stat.cases')}
          ${stat('#doc=INT-STAR-INDEX', nStar, 'home.stat.star')}
          ${stat('#tab=tools', nType('playbook'), 'home.stat.tools')}
          ${stat('#tab=sops', nType('sop'), 'home.stat.sops')}
          ${stat('#tab=regs&reg=standards', Object.keys(C.standards).length, 'home.stat.std')}
          ${stat('#tab=regs&reg=regulations', Object.keys(C.regulations).length, 'home.stat.reg')}
        </div>
      </div>
      <div class="routes">
        <section class="route-card">
          <h2>${esc(t('home.route.int'))}</h2>
          <p class="muted">${esc(t('home.route.int.desc'))}</p>
          <ol class="route-steps numbered">
            ${step('#tab=frameworks', 'home.int.1')}${step('#doc=INT-QA-BANK', 'home.int.2')}${step('#doc=INT-STAR-INDEX', 'home.int.3', nStar)}${step('#doc=INT-CONFLICT', 'home.int.4')}${step('#doc=GOV-08', 'home.int.5')}
          </ol>
        </section>
        <section class="route-card">
          <h2>${esc(t('home.route.daily'))}</h2>
          <p class="muted">${esc(t('home.route.daily.desc'))}</p>
          <ul class="route-steps">
            ${step('#tab=tools', 'home.daily.1')}${step('#tab=sops', 'home.daily.2')}${step('#doc=SOP-BASE-00', 'home.daily.base')}${step('#tab=regs', 'home.daily.3')}${step('#tab=cases', 'home.daily.4')}
          </ul>
        </section>
      </div>
      <h2 class="group-title">${esc(t('home.map.title'))}</h2>
      <p class="tab-intro">${esc(t('home.map.desc'))}</p>
      <ol class="lifecycle">
        ${LIFECYCLE.map(([st, sops, tools], i) => `
          <li class="stage">
            <div class="stage-head"><span class="stage-no">${i + 1}</span><h3>${txB('stages', st)}</h3></div>
            <div class="stage-row"><span class="stage-label">${esc(t('home.map.sops'))}</span><div class="chips">${sops.map(chip).join('')}</div></div>
            <div class="stage-row"><span class="stage-label">${esc(t('home.map.tools'))}</span><div class="chips">${tools.map(chip).join('')}</div></div>
            <a class="stage-cases" href="#tab=cases&stage=${esc(st)}">${esc(t('home.map.cases', stageCount(st)))}</a>
          </li>`).join('')}
      </ol>`;
  };
  renderHome();
  document.querySelector('main').addEventListener('click', (e) => { const b = e.target.closest('button[data-doc]'); if (b) location.hash = `doc=${b.dataset.doc}`; });

  renderCases(); renderRegistry(); route();

  // Mark scrollable table wrappers for mobile scroll-hint gradient
  const markScrollable = () => document.querySelectorAll('.table-wrap').forEach(el => {
    el.classList.toggle('scrollable', el.scrollWidth > el.clientWidth + 2);
    el.addEventListener('scroll', () => el.classList.toggle('scrollable', el.scrollLeft < el.scrollWidth - el.clientWidth - 2), { passive: true });
  });
  new MutationObserver(markScrollable).observe(document.body, { childList: true, subtree: true });
})();
