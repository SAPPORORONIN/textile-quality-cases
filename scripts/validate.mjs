import { loadRegistries, loadCases, loadDocs, numberVariants, appearsIn, resolvePath, extractNumbers, PLACEHOLDER, LINK, DOC_TYPES } from './lib.mjs';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from './lib.mjs';
import { QA_ID, MAP_FILE, parseQaBank, starQuestions, checkMap, checkItemStructure } from './interview.mjs';
import { DM_ID, DM_FILE, MATRIX_ID, parseMatrix, checkDefectMap } from './defect-map.mjs';
import { AUDIT_ID, CATALOG_ID, OVERVIEW_ID, TESTREQ_ID, checkAudit, checkTestReq } from './forms.mjs';

const TODAY = new Date();
const daysSince = (d) => (d ? Math.floor((TODAY - new Date(d)) / 86400000) : Infinity);
const GENERATED_DOCS = ['INT-STAR-INDEX', 'INT-QUESTION-MAP', 'REF-DEFECT-MAP'];
// STAR 讲稿 star.md 的必备章节（GOV-02 §3.7）；按出现顺序检查标题行
const STAR_SECTIONS = ['适用问题', '30 秒版', '2 分钟版', 'Situation', 'Task', 'Action', 'Result', '追问', '易错', '复盘'];
const STAR_MIN_FOLLOWUPS = 5;
// 全部案例补齐讲稿后改为 true：缺少 star.md 由警告升级为错误
const STAR_REQUIRED = false;

export function validate() {
  const reg = loadRegistries();
  const cases = loadCases();
  const docs = loadDocs();
  const errors = [];
  const warnings = [];
  const E = (where, msg) => errors.push({ where, msg });
  const W = (where, msg) => warnings.push({ where, msg });
  const tx = reg.taxonomy;
  const caseIndex = new Map();
  const docIds = new Set([...docs.map((d) => d.id), ...GENERATED_DOCS]);
  const schema = reg.caseSchema;
  const prefixes = Object.values(tx.domainPrefixes);
  const idPattern = new RegExp(`^(${prefixes.join('|')})-\\d{3}$`);
  // 字段清单检查：required 的键必须存在，清单之外的键报错
  const checkKeys = (where, label, obj, name) => {
    const def = schema.objects[name];
    for (const k of def.required) if (!(k in obj)) E(where, `${label}缺少字段 ${k}`);
    for (const k of Object.keys(obj)) if (!def.required.includes(k) && !def.optional.includes(k)) E(where, `${label}有未知字段 ${k}（未在 registry/case-schema.json 登记）`);
  };

  // ---------- 注册表 ----------
  for (const [id, s] of Object.entries(reg.standards)) {
    for (const k of ['org', 'code', 'title', 'kind', 'status']) if (!s[k]) E(`registry/standards:${id}`, `缺少字段 ${k}`);
    if (!tx.standardStatuses.includes(s.status)) E(`registry/standards:${id}`, `status 非法: ${s.status}`);
    if (s.verifiedAt && !s.sourceUrl) W(`registry/standards:${id}`, '已标记核实但没有 sourceUrl');
    // 未核实的条目不加 sourceUrl：官方页打不开时不以转载、缓存或镜像代替（GOV-04）
    if (s.sourceUrl && !s.verifiedAt) E(`registry/standards:${id}`, '有 sourceUrl 但没有 verifiedAt：未核实的条目不加 sourceUrl');
    // edition：现行版本，照录官方目录页的编号；未核实或查不到为 null，不得猜测（GOV-04、GOV-09）
    if (!('edition' in s)) E(`registry/standards:${id}`, '缺少字段 edition（未核实或查不到填 null）');
    else if (s.edition !== null && (typeof s.edition !== 'string' || !s.edition.trim())) E(`registry/standards:${id}`, 'edition 须为非空字符串或 null');
    else if (s.edition && (!s.verifiedAt || !s.sourceUrl)) E(`registry/standards:${id}`, 'edition 只能在对照官方目录页核实后填写（需要 verifiedAt 与 sourceUrl）');
  }
  for (const [id, r] of Object.entries(reg.regulations)) {
    for (const k of ['jurisdiction', 'agency', 'citation', 'title', 'status']) if (!r[k]) E(`registry/regulations:${id}`, `缺少字段 ${k}`);
    if (!tx.regulationStatuses.includes(r.status)) E(`registry/regulations:${id}`, `status 非法: ${r.status}`);
    if (!r.sources?.length) W(`registry/regulations:${id}`, '没有来源链接（GOV-04）');
  }
  for (const [id, m] of Object.entries(reg.metrics)) {
    for (const k of ['label', 'type', 'direction', 'definition']) if (m[k] === undefined) E(`registry/metrics:${id}`, `缺少字段 ${k}`);
    if (m.type === 'ordinal' && m.cpkAllowed) E(`registry/metrics:${id}`, '等级型指标不得允许 Cpk');
  }

  // ---------- 案例 ----------
  const seenLegacy = new Set();
  for (const c of cases) {
    const where = c.folder;
    c.errors.forEach((e) => E(where, e));
    const f = c.facts;
    if (!f) continue;
    if (!idPattern.test(f.id || '')) E(where, `ID 格式错误: ${f.id}`);
    if (tx.domainPrefixes[f.domain] && !(f.id || '').startsWith(tx.domainPrefixes[f.domain] + '-')) E(where, `ID 前缀与领域不符：${f.domain} 应使用 ${tx.domainPrefixes[f.domain]}-`);
    if (f.schemaVersion !== schema.schemaVersion) E(where, `schemaVersion 应为 ${schema.schemaVersion}: ${f.schemaVersion}`);
    checkKeys(where, '', f, 'case');
    (f.metrics || []).forEach((m) => { checkKeys(where, `指标 ${m.metric} `, m, 'metric'); if (m.display) checkKeys(where, `指标 ${m.metric}.display `, m.display, 'metric.display'); });
    if (f.order) checkKeys(where, 'order ', f.order, 'order');
    if (f.ledger) checkKeys(where, 'ledger ', f.ledger, 'ledger');
    (f.disposition || []).forEach((d) => checkKeys(where, `处置「${d.scope}」`, d, 'disposition'));
    if (f.review) checkKeys(where, 'review ', f.review, 'review');
    if (c.en?.facts) checkKeys(where, 'case.en.json ', c.en.facts, 'en');
    if (caseIndex.has(f.id)) E(where, `ID 重复: ${f.id}`);
    caseIndex.set(f.id, f);
    if (!c.folderName.startsWith(f.id + '_')) E(where, '目录名必须以 ID 开头');
    if (!c.folderName.startsWith(c.prefix + '-')) E(where, `目录前缀 ${c.prefix} 与 ID 不一致`);
    if (f.legacyId) { if (seenLegacy.has(f.legacyId)) E(where, `legacyId 重复 ${f.legacyId}`); seenLegacy.add(f.legacyId); }
    for (const k of ['title', 'summary', 'author', 'domain', 'product', 'stage', 'caseType', 'provenance', 'review', 'version', 'updatedAt']) if (!f[k]) E(where, `缺少字段 ${k}`);
    const en = (field, value, set) => { if (!(value in set)) E(where, `${field} 非法值: ${value}`); };
    en('domain', f.domain, tx.domains); en('stage', f.stage, tx.stages); en('caseType', f.caseType, tx.caseTypes);
    en('provenance', f.provenance, tx.provenance); en('review.status', f.review?.status, tx.reviewStatuses);
    (f.failureModes || []).forEach((v) => en('failureModes', v, tx.failureModes));
    (f.disciplines || []).forEach((v) => en('disciplines', v, tx.disciplines));
    (f.tools || []).forEach((v) => { if (!tx.tools.includes(v)) E(where, `tools 非法值: ${v}`); });
    if (!f.failureModes?.length) E(where, 'failureModes 至少一项');

    for (const s of f.standards || []) {
      const st = reg.standards[s];
      if (!st) E(where, `引用了未登记的标准 ${s}`);
      else if (st.status === 'withdrawn') E(where, `引用了已撤销的标准 ${s}（${st.withdrawnYear}）`);
      else if (st.kind === 'terminology') E(where, `${s} 是术语标准，不能作为方法引用`);
    }
    for (const r of f.regulations || []) {
      const rg = reg.regulations[r];
      if (!rg) { E(where, `引用了未登记的法规 ${r}`); continue; }
      if (rg.status === 'rescinded') E(where, `引用了已废止的法规 ${r}，请移入 historicalRegulations`);
      if (daysSince(rg.verifiedAt) > reg.regulationPolicy.maxAgeDays) {
        // GOV-01：已批准案例所引用的法规必须在有效期内核实过；未批准的只提醒
        if (f.review?.status === 'approved') E(where, `已批准案例所引用法规 ${r} 未核实或已超过 ${reg.regulationPolicy.maxAgeDays} 天（GOV-01）`);
        else W(where, `所引用法规 ${r} 未核实或已超过 ${reg.regulationPolicy.maxAgeDays} 天`);
      }
    }
    for (const r of f.historicalRegulations || []) if (!reg.regulations[r]) E(where, `historicalRegulations 未登记: ${r}`);

    // 指标
    const ms = f.metrics || [];
    if (!ms.length) E(where, 'metrics 至少一项');
    const heads = ms.filter((m) => m.headline);
    if (heads.length > 1) E(where, '只能有一个 headline 指标');
    if (!heads.length && !f.headlineText) E(where, '需要一个 headline 指标或 headlineText');
    for (const m of ms) {
      const def = reg.metrics[m.metric];
      if (!def) { E(where, `未登记的指标 ${m.metric}`); continue; }
      if (m.cpk !== undefined && !def.cpkAllowed) E(where, `${m.metric} 不允许计算 Cpk（GOV-03）`);
      for (const field of ['baseline', 'before', 'after']) {
        if (m[field] === undefined || m[field] === null) continue;
        const display = m.display?.[field];
        const variants = display ? [display] : numberVariants(m[field]);
        if (!appearsIn(c.narrative, variants)) E(where, `指标 ${m.metric}.${field}=${display || m[field]} 未在叙述中出现（数字不一致？）`);
      }
    }

    // 台账与处置
    const type = tx.caseTypes[f.caseType] || {};
    if (type.requiresLedger && !f.ledger) E(where, '质量事故必须有损失台账 ledger');
    if (f.ledger) {
      const L = f.ledger;
      if (!tx.ledgerBases.includes(L.basis)) E(where, `ledger.basis 非法: ${L.basis}`);
      const sum = (L.items || []).reduce((a, [, v]) => a + v, 0);
      if (Math.abs(sum - L.totalUsd) > L.totalUsd * reg.editorial.numberChecks.ledgerSumTolerance) E(where, `损失台账加总 ${sum} ≠ 合计 ${L.totalUsd}`);
      if (!L.allocation) W(where, '损失台账未写承担方 allocation');
      if (!appearsIn(c.narrative, numberVariants(L.totalUsd))) W(where, `损失合计 ${L.totalUsd} 未在叙述中出现`);
    }
    if (type.requiresDisposition && !(f.disposition || []).length) E(where, '质量事故必须写处置 disposition');
    for (const d of f.disposition || []) {
      if (!(d.decision in tx.dispositionDecisions)) E(where, `处置决策非法: ${d.decision}`);
      if (!d.rationale) E(where, `处置缺少理由: ${d.scope}`);
    }
    if (f.order?.quantity && !appearsIn(c.narrative, numberVariants(f.order.quantity))) W(where, `订单数量 ${f.order.quantity} 未在叙述中出现`);

    // 叙述结构与措辞
    const markerLines = c.narrative.split('\n').filter((l) => l.startsWith('#') || l.includes('**'));
    for (const mk of type.requiredMarkers || []) if (!markerLines.some((l) => l.includes(mk))) E(where, `叙述缺少必备章节「${mk}」（GOV-02）`);
    scanText(where, c.narrative + '\n' + JSON.stringify(f), reg, E, W, true);

    // STAR 讲稿
    if (!c.star) (STAR_REQUIRED ? E : W)(where, '缺少 STAR 讲稿 star.md（GOV-02 §3.7）');
    else checkStar(c, reg, E, W);

    // 评审
    if (f.review?.status === 'approved') {
      if (!f.review.technicalReviewer) E(where, 'approved 案例必须有技术评审人');
      for (const role of ['technicalReviewer', 'complianceReviewer']) if (f.review[role] && f.review[role] === f.author) E(where, `评审人不得是作者（${role} = ${f.author}，GOV-01）`);
      if ((f.regulations || []).length && !f.review.complianceReviewer) E(where, '引用法规的 approved 案例必须有合规评审人');
      if (!c.reviews.length) E(where, 'approved 案例必须有评审记录文件 review-YYYYMMDD.md');
    }
  }

  // ---------- 文档 ----------
  const seenDoc = new Set();
  for (const d of docs) {
    for (const k of ['id', 'title', 'docType', 'status', 'version']) if (!d[k]) E(d.path, `front matter 缺少 ${k}`);
    if (seenDoc.has(d.id)) E(d.path, `文档 ID 重复 ${d.id}`); seenDoc.add(d.id);
    if (!DOC_TYPES.includes(d.docType)) E(d.path, `docType 非法 ${d.docType}`);
    if (d.status && !tx.docStatuses.includes(d.status)) E(d.path, `status 非法 ${d.status}`);
    if (d.status === 'approved') {
      if (!d.reviewedAt) E(d.path, 'approved 文档必须有 reviewedAt');
      else if (d.updatedAt && d.updatedAt > d.reviewedAt) E(d.path, `文档修改晚于评审（updatedAt ${d.updatedAt} > reviewedAt ${d.reviewedAt}）：重新批准后更新 reviewedAt，或把状态改回 draft（GOV-07）`);
    }
    const h1 = d.content.match(/^#\s+(.+)$/m)?.[1]?.trim();
    if (h1 !== d.title) E(d.path, 'title 与 H1 不一致');
    if (d.docType !== 'governance') scanText(d.path, d.content, reg, E, W, false);
  }

  // ---------- 工具标签与方法工具页 ----------
  // 每个 tools 标签都要在 taxonomy.toolPlaybooks 里对应一份方法工具页；站点据此在案例页显示工具、在工具页列出案例
  const tp = tx.toolPlaybooks || {};
  const docById = new Map(docs.map((d) => [d.id, d]));
  // 没有加载任何方法工具页时（如自测沙盒）只检查对照表是否完整，不检查目标页
  const havePlaybooks = docs.some((d) => d.docType === 'playbook');
  for (const v of tx.tools) {
    const id = tp[v];
    if (!id) E('registry/taxonomy.json', `工具标签 ${v} 没有对应的方法工具页（toolPlaybooks）`);
    else if (havePlaybooks && docById.get(id)?.docType !== 'playbook') E('registry/taxonomy.json', `工具标签 ${v} 对应的 ${id} 不是方法工具页`);
  }
  for (const k of Object.keys(tp)) if (!tx.tools.includes(k)) E('registry/taxonomy.json', `toolPlaybooks 里的 ${k} 不在 tools 枚举中`);

  // ---------- 文档互链 ----------
  // 方法工具、SOP、参考、框架、面试文档、工厂表单：至少链出一份其他文档，也至少被一份其他文档链入（治理与模板不要求）
  const LINKED_TYPES = ['playbook', 'sop', 'reference', 'framework', 'interview', 'form'];
  const outDocs = new Map(docs.map((d) => [d.id, new Set([...d.content.matchAll(LINK)].filter((m) => m[1] === 'doc' && m[2] !== d.id).map((m) => m[2]))]));
  const inCount = new Map();
  for (const set of outDocs.values()) for (const t of set) inCount.set(t, (inCount.get(t) || 0) + 1);
  for (const d of docs) {
    if (!LINKED_TYPES.includes(d.docType) || GENERATED_DOCS.includes(d.id)) continue;
    if (!outDocs.get(d.id).size) E(d.path, '没有链接到任何其他文档：至少补一条相关文档链接');
    if (!inCount.get(d.id)) E(d.path, '没有任何其他文档链接到本文：在相关文档里补一条链接');
  }

  // ---------- 工厂表单 ----------
  // 审核评分表的控制点行与 SOP 目录逐行一致、必查标记与红线和首次评估必查清单一致；送测申请单只写有效且已核实的方法和现行法规
  const auditDoc = docs.find((d) => d.id === AUDIT_ID);
  if (auditDoc) {
    const cat = docById.get(CATALOG_ID), ov = docById.get(OVERVIEW_ID);
    if (!cat) E(auditDoc.path, `缺少 ${CATALOG_ID}，无法核对控制点`);
    else checkAudit(auditDoc.content, cat.content, ov ? ov.content : '').forEach((m) => E(auditDoc.path, m));
  }
  const trDoc = docs.find((d) => d.id === TESTREQ_ID);
  if (trDoc) checkTestReq(trDoc.content, reg.standards, reg.regulations).forEach((m) => E(trDoc.path, m));

  // ---------- 面试题库与题目→案例对照表 ----------
  // 题库在时才检查：题号与 registry/interview-map.json 一一对应；题库题、行为题有 2–3 个带讲稿的案例，问法行号有效；每题按固定结构写；本人经历题不配案例，框架部分不链接案例，示例答案按固定结构写、数字能在所引案例中找到
  const qaDoc = docs.find((d) => d.id === QA_ID);
  if (qaDoc) {
    const mapPath = path.join(ROOT, MAP_FILE);
    if (!fs.existsSync(mapPath)) E(qaDoc.path, `缺少 ${MAP_FILE}`);
    else {
      let imap = null;
      try { imap = JSON.parse(fs.readFileSync(mapPath, 'utf8')); } catch (e) { E(MAP_FILE, `无法解析: ${e.message}`); }
      if (imap) {
        const qa = parseQaBank(qaDoc.content);
        const caseQs = new Map(cases.filter((c) => c.facts && c.star).map((c) => [c.facts.id, { retired: c.facts.review?.status === 'retired', questions: starQuestions(c.star.content) }]));
        checkMap(imap, qa.items, caseQs).forEach((m) => E(MAP_FILE, m));
        const byId = new Map((imap.entries || []).map((e) => [e.id, e.cases || []]));
        const caseById = new Map(cases.filter((c) => c.facts).map((c) => [c.facts.id, c]));
        const caseText = (id) => { const c = caseById.get(id); return c ? c.narrative + '\n' + JSON.stringify(c.facts) : null; };
        for (const it of qa.items) checkItemStructure(it, 'zh', byId.get(it.id), caseText).forEach((m) => E(qaDoc.path, `${it.id}：${m}`));
      }
    }
  }

  // ---------- 缺陷图谱 ----------
  // registry/defect-map.json：分类表里每个失效模式恰好一条，引用的检测矩阵行存在且唯一，说明中英文都有、链接有效。
  // 案例数与排名由构建按 case.json 统计，check-dist 核对生成结果；没有加载检测矩阵时（如自测沙盒）不查矩阵行和链接。
  const dmPath = path.join(ROOT, DM_FILE);
  if (!fs.existsSync(dmPath)) E(DM_FILE, `缺少 ${DM_FILE}（缺陷图谱 ${DM_ID} 的数据）`);
  else {
    let dmap = null;
    try { dmap = JSON.parse(fs.readFileSync(dmPath, 'utf8')); } catch (e) { E(DM_FILE, `无法解析: ${e.message}`); }
    if (dmap) {
      const mx = docs.find((d) => d.id === MATRIX_ID);
      // 加载了参考文档却没有检测矩阵、或英文文档里没有检测矩阵时报错，避免缺陷图谱静默不生成（沙盒里没有参考文档时不查）
      if (!mx && docs.some((d) => d.docType === 'reference')) E(DM_FILE, `缺少检测矩阵 ${MATRIX_ID}，缺陷图谱 ${DM_ID} 无法生成`);
      if (mx) {
        const enPath = path.join(ROOT, 'site', 'docs-en.js');
        let enMx = null;
        try { const w = {}; vm.runInNewContext(fs.readFileSync(enPath, 'utf8').replace(/^\uFEFF/, ''), { window: w }); enMx = (w.__DOCS_EN__ || {})[MATRIX_ID]; } catch { enMx = null; }
        if (!enMx || !enMx.content) E(DM_FILE, `site/docs-en.js 里缺少英文检测矩阵 ${MATRIX_ID}，英文缺陷图谱 ${DM_ID} 无法生成`);
      }
      checkDefectMap(dmap, tx.failureModes, mx ? parseMatrix(mx.content) : null, mx ? docIds : null).forEach((m) => E(DM_FILE, m));
    }
  }

  // ---------- 引用 ----------
  const all = [...cases.map((c) => ({ where: c.mdPath, text: c.narrative })), ...cases.filter((c) => c.star).map((c) => ({ where: c.starPath, text: c.star.content })), ...docs.map((d) => ({ where: d.path, text: d.content }))];
  for (const { where, text } of all) {
    for (const m of text.matchAll(LINK)) {
      if (m[1] === 'case' && !caseIndex.has(m[2])) E(where, `链接的案例不存在 case:${m[2]}`);
      if (m[1] === 'doc' && !docIds.has(m[2])) E(where, `链接的文档不存在 doc:${m[2]}`);
      if (m[1] === 'star' && !cases.some((c) => c.facts?.id === m[2] && c.star)) E(where, `链接的 STAR 讲稿不存在 star:${m[2]}`);
    }
    for (const m of text.matchAll(PLACEHOLDER)) if (resolvePath(caseIndex, reg.metrics, m[1]) === undefined) E(where, `占位符无法解析 {{${m[1]}}}`);
    if (/\]\([^)]*\.md\)/.test(text)) E(where, '仍有指向 .md 文件路径的链接，请改用 case:/doc: 语法');
  }

  return { errors, warnings, stats: { cases: cases.length, docs: docs.length } };
}

// STAR 讲稿：front matter、必备章节、追问数量、数字只引用本案已有数字、措辞
function checkStar(c, reg, E, W) {
  const where = c.starPath;
  const { meta, content } = c.star;
  const f = c.facts;
  for (const k of ['case', 'version', 'updatedAt']) if (!meta[k]) E(where, `front matter 缺少 ${k}`);
  if (meta.case && meta.case !== f.id) E(where, `讲稿的 case 与案例 ID 不一致：${meta.case} ≠ ${f.id}`);
  const h1 = content.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (!h1 || !h1.startsWith(`STAR 讲稿：${f.id} `)) E(where, `H1 应为「STAR 讲稿：${f.id} 标题」`);
  const lines = content.split('\n');
  const heads = lines.filter((l) => /^#{2,4}\s/.test(l));
  let pos = -1;
  for (const s of STAR_SECTIONS) {
    const i = heads.findIndex((h, k) => k > pos && h.includes(s));
    if (i < 0) E(where, `讲稿缺少章节「${s}」或顺序不对（GOV-02 §3.7）`);
    else pos = i;
  }
  const fu = lines.findIndex((l) => /^##\s/.test(l) && l.includes('追问'));
  if (fu >= 0) {
    const end = lines.findIndex((l, k) => k > fu && /^##\s/.test(l));
    const n = lines.slice(fu + 1, end < 0 ? undefined : end).filter((l) => /^###\s/.test(l)).length;
    if (n < STAR_MIN_FOLLOWUPS) E(where, `讲稿追问只有 ${n} 个，至少 ${STAR_MIN_FOLLOWUPS} 个`);
  }
  // 数字：正文（标题行除外）中的每个数字都要能在 case.md 或 case.json 中找到（允许按显示精度舍入；10 以内的整数不查）
  const known = extractNumbers(c.narrative + '\n' + JSON.stringify(f)).map((x) => x.value);
  const body = lines.filter((l) => !/^#/.test(l)).join('\n');
  const missing = new Set();
  for (const x of extractNumbers(body)) {
    if (x.small) continue;
    if (!known.some((v) => Math.abs(v - x.value) <= x.tol + 1e-9)) missing.add(x.text);
  }
  if (missing.size) E(where, `讲稿中的数字在案例中找不到（GOV-02 §3.7 不得增加新数字）：${[...missing].join('、')}`);
  scanText(where, content, reg, E, W, true);
}

function scanText(where, text, reg, E, W, isCase) {
  for (const rule of reg.editorial.bannedPhrases) {
    const m = text.match(new RegExp(rule.pattern));
    if (m) (rule.severity === 'error' ? E : W)(where, `禁用表述「${m[0]}」：${rule.reason}`);
  }
  if (isCase) {
    const bw = reg.editorial.brandWatchlist;
    for (const name of bw.names) {
      const re = new RegExp(`(^|[^A-Za-z])${name.replace(/[.*+?^${}()|[\]\\']/g, '\\$&')}([^A-Za-z]|$)`);
      if (re.test(text)) E(where, `出现真实企业名「${name}」：${bw.reason}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, warnings, stats } = validate();
  for (const w of warnings) console.log(`WARN  ${w.where}: ${w.msg}`);
  for (const e of errors) console.log(`ERROR ${e.where}: ${e.msg}`);
  console.log(`\n${stats.cases} cases, ${stats.docs} docs — ${errors.length} errors, ${warnings.length} warnings`);
  process.exit(errors.length ? 1 : 0);
}
