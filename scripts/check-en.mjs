// 英文版检查：中英对照是否逐块对齐、数字是否齐全、英文里是否残留中文、注册表与标签是否有英文、英文 STAR 讲稿与中文结构是否一致。
// 用法：node scripts/check-en.mjs [--strict] [案例ID ...]   不带案例 ID 时检查全部案例。需先运行构建生成 dist/catalog.json 与 dist/cases-en.js（英文条目来自各案例目录下的 case.en.json 与 case.en.md）。
// 数字缺失默认只报警告（旧译文常写精确值或英文单词）；--strict 时按错误处理，循环新写的案例用 --strict。
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { QA_ID, MAP_FILE, parseQaBank, checkItemStructure, starQuestions } from './interview.mjs';
import { MATRIX_ID, parseMatrix, checkMatrixParity } from './defect-map.mjs';
import { AUDIT_ID, CATALOG_ID, OVERVIEW_ID, TESTREQ_ID, checkAudit, checkTestReq, registryIds } from './forms.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const win = {};
const ctx = vm.createContext({ window: win });
for (const f of ['site/markdown.js', 'dist/cases-en.js', 'site/registry-en.js', 'site/i18n.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^﻿/, ''), ctx, { filename: f });
}
const C = JSON.parse(fs.readFileSync(path.join(root, 'dist/catalog.json'), 'utf8'));
const EN = win.__CASES_EN__, REG = win.__REGISTRY_EN__, I = win.I18N;

const strict = process.argv.includes('--strict');
const ids = process.argv.slice(2).filter((a) => a !== '--strict');
const cases = ids.length ? C.cases.filter((c) => ids.includes(c.id)) : C.cases;
const unknown = ids.filter((id) => !C.cases.some((c) => c.id === id));
const errors = [];
const warnings = [];
const E = (where, msg) => errors.push(`${where}: ${msg}`);
const W = (where, msg) => warnings.push(`${where}: ${msg}`);
unknown.forEach((id) => E(id, '不在 dist/catalog.json 中（是否已构建？）'));

const CJK = /[㐀-鿿！-～　-〿]/;
// "68 万" 与英文 "680,000"、"$0.68M" 视为同一个数
// 先去掉千分位逗号（"1,680,000"、"2,000 万"），再换算单位
const commas = (s) => String(s || '').replace(/(\d),(?=\d{3}(?!\d))/g, '$1');
const wan = (s) => s.replace(/(\d+(?:\.\d+)?)\s*万/g, (_, n) => String(Math.round(parseFloat(n) * 10000)));
// "$1.44M"、"$2.8 million"、"24.5 million"、"$90K" 与 1440000、2800000、24500000、90000 视为同一个数
const mega = (s) => s.replace(/(\d+(?:\.\d+)?)\s*(?:M\b|million\b)/g, (_, n) => String(Math.round(parseFloat(n) * 1e6)));
const kilo = (s) => s.replace(/(\d+(?:\.\d+)?)\s*K\b/g, (_, n) => String(Math.round(parseFloat(n) * 1e3)));
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const words = (s) => String(s || '').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/gi, (w) => String(WORDS[w.toLowerCase()]));
const nums = (s) => (kilo(mega(wan(commas(s)))).match(/\d+(?:\.\d+)?/g) || []);
const tally = (a) => a.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {});

// 全部 71 份英文讲稿完成后改为 true：缺少 star.en.md 即报错
const STAR_EN_REQUIRED = true;
let starEnCount = 0;
const fmVersion = (file) => { const m = fs.existsSync(file) && fs.readFileSync(file, 'utf8').match(/^---\n[\s\S]*?^version:\s*"([^"]+)"/m); return m ? m[1] : null; };
const headings = (md) => (String(md || '').match(/^#{1,4} /gm) || []).map((h) => h.trim()).join('');
function checkStarEn(c, e) {
  const where = `${c.id} star.en.md`;
  if (!e.star) { if (c.star && STAR_EN_REQUIRED) E(where, '缺少英文讲稿'); return; }
  starEnCount++;
  if (!c.star) { E(where, '有英文讲稿但没有中文 star.md'); return; }
  const m = e.starMeta || {};
  if (m.case !== c.id) E(where, `front matter case 应为 ${c.id}`);
  const zhV = fmVersion(path.join(root, c.folder, 'star.md'));
  if (m.version !== zhV) E(where, `front matter version 应等于所依据的中文讲稿版本 ${zhV}（中文讲稿改过后英文需同步）`);
  if (!e.star.startsWith(`# STAR Script: ${c.id} `)) E(where, `标题应以 "# STAR Script: ${c.id} " 开头`);
  if (headings(e.star) !== headings(c.star)) E(where, `标题层级与中文不一致：中文 ${headings(c.star).replace(/ /g, '')} 英文 ${headings(e.star).replace(/ /g, '')}`);
  // 对照模式逐块对齐（与站点 openStar 一致，去掉 H1 后比较）
  const strip = (md) => md.replace(/^#\s+.+\n/, '');
  const bh = win.MD.toBilingualHtml(strip(c.star), strip(e.star));
  const bsec = (bh.match(/bi-sec/g) || []).length, bgap = (bh.match(/bi-gap/g) || []).length;
  if (bsec) E(where, `${bsec} 个章节段落数与中文不一致（对照模式退回整节对照）`);
  if (bgap) E(where, `${bgap} 个章节只有一种语言有`);
  const han = e.star.match(new RegExp(CJK.source, 'g'));
  if (han) E(where, `英文中有中文或全角字符：${[...new Set(han)].join('')}`);
  // 中文讲稿里 10 以上的数字（与 validate 一致，小整数不计）都要在英文中出现
  const a = tally(nums(c.star).filter((x) => !(Number.isInteger(Number(x)) && Number(x) <= 10)));
  const b = tally(nums(words(e.star)));
  const enVals = Object.keys(b).map(Number);
  const rounds = (k) => { const v = Number(k); const z = (String(Math.round(v)).match(/0+$/) || [''])[0].length; if (!Number.isInteger(v) || z < 3) return false; const p = 10 ** z; return enVals.some((x) => x !== v && Math.round(x / p) * p === v && Math.abs(x - v) / v < 0.05); };
  const miss = Object.keys(a).filter((k) => !b[k] && !rounds(k));
  if (miss.length) E(where, `英文缺少数字：${miss.join(' ')}`);
}

for (const c of cases) {
  const e = EN[c.id];
  if (!e) { E(c.id, '缺少英文条目'); continue; }
  for (const k of ['title', 'summary', 'headline', 'product', 'narrative']) if (!e[k]) E(c.id, `英文缺少 ${k}`);
  // 1. 对齐：与站点对照模式使用同一套逻辑
  const html = win.MD.toBilingualHtml(c.narrative, e.narrative || '');
  const sec = (html.match(/bi-sec/g) || []).length, gap = (html.match(/bi-gap/g) || []).length;
  if (sec) E(c.id, `${sec} 个章节段落数不一致（对照模式退回整节对照）`);
  if (gap) E(c.id, `${gap} 个章节只有一种语言有`);
  // 2. 英文里不得残留中文或全角标点
  const enText = JSON.stringify({ t: e.title, s: e.summary, h: e.headline, p: e.product, n: e.narrative, m: e.metricNotes, r: e.reviewNotes, l: e.ledger, d: e.disposition, o: e.order });
  const han = enText.match(new RegExp(CJK.source, 'g'));
  if (han) E(c.id, `英文中有中文或全角字符：${[...new Set(han)].join('')}`);
  // 3. 中文叙述中的每个数字在英文中都出现（英文可多出章节编号等）
  for (const [field, zh, en] of [['narrative', c.narrative, e.narrative], ['summary', c.summary, e.summary]]) {
    const a = tally(nums(zh)), b = tally(nums(words(en)));
    // 中文写约数、英文写精确值时（"约 41 万" 与 "$406,800"），按中文的有效位数舍入后相等也算出现
    const enVals = Object.keys(b).map(Number);
    const rounds = (k) => { const v = Number(k); const z = (String(Math.round(v)).match(/0+$/) || [''])[0].length; if (!Number.isInteger(v) || z < 3) return false; const p = 10 ** z; return enVals.some((x) => x !== v && Math.round(x / p) * p === v && Math.abs(x - v) / v < 0.05); };
    const miss = Object.keys(a).filter((k) => (b[k] || 0) < a[k] && !rounds(k)).map((k) => `${k}×${a[k] - (b[k] || 0)}`);
    if (miss.length) (strict ? E : W)(c.id, `${field} 英文缺少数字：${miss.join(' ')}`);
  }
  // 4. 结构化字段一一对应
  const zhNotes = [...new Set(c.metrics.filter((m) => m.note).map((m) => m.metric))].sort();
  const enNotes = Object.keys(e.metricNotes || {}).sort();
  if (zhNotes.join() !== enNotes.join()) E(c.id, `metricNotes 与中文指标备注不对应：中文 [${zhNotes}] 英文 [${enNotes}]`);
  for (const k of zhNotes) {
    const rowsK = c.metrics.filter((m) => m.metric === k);
    const v = (e.metricNotes || {})[k];
    const distinct = new Set(rowsK.map((m) => m.note || '')).size;
    if (Array.isArray(v)) {
      if (v.length !== rowsK.length) E(c.id, `metricNotes.${k} 是数组，长度应等于该指标的行数 ${rowsK.length}`);
      rowsK.forEach((m, i) => { if (!!m.note !== !!v[i]) E(c.id, `metricNotes.${k}[${i}] 与中文第 ${i + 1} 行备注有无不一致`); });
    } else if (distinct > 1) E(c.id, `指标 ${k} 有多行且备注不同，英文 metricNotes.${k} 须按行写成数组`);
  }
  if (c.ledger && (!e.ledger || (e.ledger.items || []).length !== c.ledger.items.length)) E(c.id, '英文损失台账缺失或条目数不一致');
  if ((c.disposition || []).length && (!e.disposition || e.disposition.length !== c.disposition.length)) E(c.id, '英文处置决策缺失或条目数不一致');
  // 5. 本案用到的注册表条目与分类都有英文
  for (const m of c.metrics) if (!REG.metrics[m.metric]) E(c.id, `指标 ${m.metric} 在 registry-en.js 中没有英文`);
  for (const s of c.standards) if (!REG.standards[s]) E(c.id, `标准 ${s} 在 registry-en.js 中没有英文`);
  for (const r of [...c.regulations, ...(c.historicalRegulations || [])]) if (!REG.regulations[r]) E(c.id, `法规 ${r} 在 registry-en.js 中没有英文`);
  for (const f of c.failureModes) for (const l of ['zh', 'en']) if (!(I.tIn(l, 'tx.failureModes') || {})[f]) E(c.id, `失效模式 ${f} 在 i18n.js 中缺少 ${l} 名称`);
  // 6. 英文 STAR 讲稿（star.en.md）：与中文 star.md 结构一致、无中文、数字齐全
  checkStarEn(c, e);
}
// 注册表里的指标方向都要有显示名称
for (const [k, m] of Object.entries(C.metrics)) for (const l of ['zh', 'en']) if (!(I.tIn(l, 'reg.met.dir') || {})[m.direction]) E(`registry/metrics:${k}`, `方向 ${m.direction} 在 i18n.js 中缺少 ${l} 名称`);

// 文档：每份中文文档都要有英文，中英两版的站内链接（doc: 与 case:）要一一对应（目标与次数相同）
if (!ids.length) {
  const dw = {};
  const dctx = vm.createContext({ window: dw });
  for (const f of ['site/docs-en.js', 'dist/docs-en-gen.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^\uFEFF/, ''), dctx, { filename: f });
  const DOCS_EN = { ...(dw.__DOCS_EN__ || {}), ...(dw.__DOCS_EN_GEN__ || {}) };
  const links = (md) => tally([...String(md || '').matchAll(/\]\((doc|case):([A-Za-z0-9.-]+)/g)].map((m) => `${m[1]}:${m[2]}`));
  for (const d of C.docs) {
    const e = DOCS_EN[d.id];
    if (!e || !e.content) { E(d.id, '文档没有英文版'); continue; }
    const a = links(d.content), b = links(e.content);
    const diff = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => (a[k] || 0) !== (b[k] || 0)).sort();
    if (diff.length) E(d.id, `中英文档链接不一致：${diff.map((k) => `${k} 中文 ${a[k] || 0} 处、英文 ${b[k] || 0} 处`).join('；')}`);
  }
  // 检测矩阵：中英文表格形状一致，英文缺陷图谱才能按位置取到同一行的英文
  const zhMx = C.docs.find((d) => d.id === MATRIX_ID);
  if (zhMx && DOCS_EN[MATRIX_ID]) checkMatrixParity(parseMatrix(zhMx.content), parseMatrix(DOCS_EN[MATRIX_ID].content)).forEach((m) => E(MATRIX_ID, m));
  // 工厂表单：英文评估打分表与英文 SOP 目录逐行一致；英文送测申请单引用的注册表编号与中文相同
  const enAudit = DOCS_EN[AUDIT_ID], enCat = DOCS_EN[CATALOG_ID], enOv = DOCS_EN[OVERVIEW_ID];
  if (enAudit && enCat) checkAudit(enAudit.content, enCat.content, enOv && enOv.content).forEach((m) => E(AUDIT_ID, `英文：${m}`));
  const zhTr = C.docs.find((d) => d.id === TESTREQ_ID), enTr = DOCS_EN[TESTREQ_ID];
  if (enTr) checkTestReq(enTr.content, C.standards, C.regulations || {}).forEach((m) => E(TESTREQ_ID, `英文：${m}`));
  if (zhTr && enTr) {
    const a = registryIds(zhTr.content).sort().join(' '), b = registryIds(enTr.content).sort().join(' ');
    if (a !== b) E(TESTREQ_ID, `中英文引用的注册表编号不一致：中文 ${a}；英文 ${b}`);
  }
  // 英文题库：题号、模块与中文一一对应，每题按英文固定结构写，对应案例与对照表一致
  const zhQa = C.docs.find((d) => d.id === QA_ID);
  const enQa = DOCS_EN[QA_ID];
  if (zhQa && enQa && enQa.content) {
    const a = parseQaBank(zhQa.content), b = parseQaBank(enQa.content);
    const ia = a.items.map((x) => x.id).join(','), ib = b.items.map((x) => x.id).join(',');
    if (ia !== ib) E(QA_ID, `英文题库题号与中文不一致：中文 ${ia}；英文 ${ib}`);
    const ga = a.groups.map((g) => g.items.map((x) => x.id).join(',')).join(' | '), gb = b.groups.map((g) => g.items.map((x) => x.id).join(',')).join(' | ');
    if (ga !== gb) E(QA_ID, `英文题库模块划分与中文不一致：中文 ${ga}；英文 ${gb}`);
    const mp = path.join(root, MAP_FILE);
    const byId = fs.existsSync(mp) ? new Map((JSON.parse(fs.readFileSync(mp, 'utf8')).entries || []).map((e) => [e.id, e.cases || []])) : new Map();
    // 示例答案的数字：在所引案例的中英文叙述和结构化字段中核对
    const caseText = (id) => { const c = C.cases.find((x) => x.id === id); return c ? JSON.stringify(c) + '\n' + ((EN[id] || {}).narrative || '') + '\n' + JSON.stringify(EN[id] || {}) : null; };
    for (const it of b.items) checkItemStructure(it, 'en', byId.get(it.id), caseText).forEach((m) => E(QA_ID, `英文 ${it.id}：${m}`));
    // 对照表引用的讲稿问法在英文讲稿里也要存在（英文对照表按同一行号取问法）
    for (const [qid, list] of byId) for (const [cid, qi] of list) {
      const n = starQuestions((EN[cid] || {}).star).length;
      if (qi > n) E(MAP_FILE, `${qid} 的案例 ${cid}：英文讲稿适用问题只有 ${n} 条，取不到第 ${qi} 条`);
    }
  }
}

for (const x of warnings) console.log('WARN  ' + x);
for (const x of errors) console.log('ERROR ' + x);
console.log(`\n英文检查：${cases.length} 个案例（英文讲稿 ${starEnCount} 份），${errors.length} 个错误，${warnings.length} 个警告${strict ? '（--strict）' : ''}`);
process.exit(errors.length ? 1 : 0);
