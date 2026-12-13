import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { ROOT, loadRegistries, loadCases, loadDocs, headlineText, resolvePath, PLACEHOLDER } from './lib.mjs';
import { validate } from './validate.mjs';
import { MAP_ID, MAP_FILE, QA_ID, parseQaBank, starQuestions, buildMapDoc } from './interview.mjs';
import { DM_ID, DM_FILE, MATRIX_ID, parseMatrix, buildDefectMapDoc } from './defect-map.mjs';

// index.html 引用的 dist/ 脚本的缓存键（?v=）：按文件内容取 8 位哈希，catalog.js 不计构建时间 builtAt。
// 内容不变键就不变，内容一变浏览器就取新文件。build 写入 index.html，check-dist 核对，不要手改。
export const DIST_SCRIPTS = ['catalog.js', 'cases-en.js', 'docs-en-gen.js'];
export const distKey = (content) => createHash('sha256').update(String(content).replace(/"builtAt":"[^"]*"/, '"builtAt":null')).digest('hex').slice(0, 8);
export const distKeys = () => Object.fromEntries(DIST_SCRIPTS.map((f) => [f, distKey(fs.readFileSync(path.join(ROOT, 'dist', f), 'utf8'))]));
export const stampIndex = (html, keys) => html.replace(/src="dist\/([\w.-]+\.js)(?:\?v=[^"]*)?"/g, (m, f) => (keys[f] ? `src="dist/${f}?v=${keys[f]}"` : m));

const readMap = () => (fs.existsSync(path.join(ROOT, MAP_FILE)) ? JSON.parse(fs.readFileSync(path.join(ROOT, MAP_FILE), 'utf8')) : null);
const readDefectMap = () => (fs.existsSync(path.join(ROOT, DM_FILE)) ? JSON.parse(fs.readFileSync(path.join(ROOT, DM_FILE), 'utf8')) : null);
// 缺陷图谱的输入：案例的失效模式标签（标题取该语言），检测矩阵按中文第一列定位行，按同一位置取该语言的文字
const defectMapInput = (reg, cases, titleOf, labels, zhMatrix, langMatrix) => ({
  dmap: readDefectMap(), order: Object.keys(reg.taxonomy.failureModes), labels,
  cases: cases.map((c) => ({ id: c.facts.id, title: titleOf(c), failureModes: c.facts.failureModes, retired: c.facts.review.status === 'retired' })),
  zhTables: parseMatrix(zhMatrix), langTables: parseMatrix(langMatrix)
});

// 由源文件生成目录对象。build 把它写入 dist/；check-dist 用它判断 dist/ 是否过期；snapshot 取其中的 health。
export function buildCatalog() {
  const reg = loadRegistries();
  const cases = loadCases().filter((c) => c.facts);
  const docs = loadDocs();
  const caseIndex = new Map(cases.map((c) => [c.facts.id, c.facts]));
  const render = (text) => text.replace(PLACEHOLDER, (_, ref) => {
    const v = resolvePath(caseIndex, reg.metrics, ref);
    return v === undefined ? `{{${ref}}}` : (typeof v === 'number' ? v.toLocaleString('en-US') : String(v));
  });

  // 生成的 STAR 索引文档（不手工维护，避免数字重复）
  const domainOrder = Object.keys(reg.taxonomy.domains);
  const starDone = cases.filter((c) => c.star).length;
  const starLines = ['# 案例 STAR 讲稿索引', '', '> 本页由构建脚本根据各案例的 `case.json` 与 `star.md` 自动生成，数字与案例保持一致。使用前请先阅读 [面试使用规范](doc:GOV-08)：示例案例用于学习结构与思路，不能当作本人经历讲述。', '', `每份讲稿包含：适用问题、30 秒版、2 分钟版（STAR）、追问与应答要点、易错点、复盘。已完成 ${starDone} / ${cases.length} 份。`, ''];
  for (const d of domainOrder) {
    const list = cases.filter((c) => c.facts.domain === d && c.facts.review.status !== 'retired');
    if (!list.length) continue;
    starLines.push(`## ${reg.taxonomy.domains[d]}`, '', '| 案例 | 讲稿 | 类型 | 阶段 | 关键结果 | 损失口径 |', '| :--- | :--- | :--- | :--- | :--- | :--- |');
    for (const { facts: f, star } of list) {
      const loss = f.ledger ? `${f.ledger.basis} $${f.ledger.totalUsd.toLocaleString('en-US')}` : '—';
      starLines.push(`| [${f.id} ${f.title}](case:${f.id}) | ${star ? `[讲稿](star:${f.id})` : '—'} | ${reg.taxonomy.caseTypes[f.caseType].label} | ${reg.taxonomy.stages[f.stage].label} | ${headlineText(f, reg.metrics)} | ${loss} |`);
    }
    starLines.push('');
  }
  docs.push({ id: 'INT-STAR-INDEX', title: '案例 STAR 讲稿索引', docType: 'interview', status: 'generated', version: 'auto', path: '(generated)', content: starLines.join('\n') + '\n' });

  // 生成的面试题目→案例对照表：题目取自题库，案例与问法取自对照表数据和各讲稿的“适用问题”表
  const qaDoc = docs.find((d) => d.id === QA_ID);
  const imap = readMap();
  if (qaDoc && imap) {
    const caseQs = new Map(cases.filter((c) => c.star).map((c) => [c.facts.id, { title: c.facts.title, questions: starQuestions(c.star.content) }]));
    const m = buildMapDoc('zh', imap, parseQaBank(qaDoc.content), caseQs);
    docs.push({ id: MAP_ID, title: m.title, docType: 'interview', status: 'generated', version: 'auto', path: '(generated)', content: m.content });
  }

  // 生成的缺陷图谱：失效模式按案例数排序，检测方法引用检测矩阵的行
  const matrixDoc = docs.find((d) => d.id === MATRIX_ID);
  if (matrixDoc && readDefectMap()) {
    const m = buildDefectMapDoc('zh', defectMapInput(reg, cases, (c) => c.facts.title, reg.taxonomy.failureModes, matrixDoc.content, matrixDoc.content));
    docs.push({ id: DM_ID, title: m.title, docType: 'reference', status: 'generated', version: 'auto', path: '(generated)', content: m.content });
  }

  const result = validate();
  const unverified = (obj) => Object.entries(obj).filter(([, v]) => !v.verifiedAt).map(([id]) => id);
  const refCount = {};
  for (const c of cases) for (const r of c.facts.regulations || []) refCount[r] = (refCount[r] || 0) + 1;

  return {
    schemaVersion: 2,
    libraryVersion: JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version,
    builtAt: new Date().toISOString(),
    taxonomy: reg.taxonomy,
    standards: reg.standards,
    regulations: reg.regulations,
    metrics: reg.metrics,
    cases: cases.map((c) => ({ ...c.facts, headline: headlineText(c.facts, reg.metrics), folder: c.folder, narrative: render(c.narrative), star: c.star ? render(c.star.content) : null, reviewRecords: c.reviews })),
    docs: docs.map((d) => ({ ...d, content: render(d.content) })),
    health: {
      errors: result.errors,
      warnings: result.warnings,
      reviewStatus: Object.fromEntries(Object.keys(reg.taxonomy.reviewStatuses).map((s) => [s, cases.filter((c) => c.facts.review.status === s).length])),
      unverifiedRegulations: unverified(reg.regulations).map((id) => ({ id, citation: reg.regulations[id].citation, referencedBy: refCount[id] || 0 })),
      unverifiedStandards: unverified(reg.standards).length,
      totalStandards: Object.keys(reg.standards).length,
      totalRegulations: Object.keys(reg.regulations).length,
      regulationOwnerAssigned: Boolean(reg.regulationPolicy.owner)
    }
  };
}

// 由各案例目录下的 case.en.json 与 case.en.md 生成英文条目，供站点的英文界面与中英对照模式使用。
export function buildCasesEn() {
  const out = {};
  for (const c of loadCases()) {
    if (!c.facts || !c.en?.facts || c.en.narrative === undefined) continue;
    const { title, summary, headline, product, ...rest } = c.en.facts;
    out[c.facts.id] = { title, summary, headline, product, narrative: c.en.narrative, ...rest, ...(c.starEn ? { star: c.starEn.content, starMeta: c.starEn.meta } : {}) };
  }
  return out;
}

// 英文版的 STAR 讲稿索引：与中文版同样由构建生成（标题、关键结果、损失口径取各案例的英文条目，分类名称取 site/i18n.js），避免手工维护的英文索引过期。
export function buildDocsEnGen() {
  const reg = loadRegistries();
  const cases = loadCases().filter((c) => c.facts);
  const en = buildCasesEn();
  const win = {};
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'i18n.js'), 'utf8').replace(/^\uFEFF/, ''), vm.createContext({ window: win }));
  const L = (key) => win.I18N.tIn('en', key) || {};
  const domains = L('tx.domains'), types = L('tx.caseTypes'), stages = L('tx.stages');
  const starDone = cases.filter((c) => c.star).length;
  const lines = ['# Case STAR Talking-Points Index', '', '> This page is generated by the build script from each case\'s `case.json` and `star.md`, so its numbers always match the cases. Read the [Interview Use Policy](doc:GOV-08) first: illustrative cases are for learning structure and reasoning and must not be told as your own experience.', '', `Each script covers: the questions it fits, a 30-second version, a 2-minute version (STAR), follow-up questions with answer points, common mistakes, and a look back. ${starDone} / ${cases.length} complete.`, ''];
  for (const d of Object.keys(reg.taxonomy.domains)) {
    const list = cases.filter((c) => c.facts.domain === d && c.facts.review.status !== 'retired');
    if (!list.length) continue;
    lines.push(`## ${domains[d] || d}`, '', '| Case | Script | Type | Stage | Key result | Loss basis |', '| :--- | :--- | :--- | :--- | :--- | :--- |');
    for (const { facts: f, star } of list) {
      const e = en[f.id] || {};
      const basis = (e.ledger && e.ledger.basis) || (f.ledger && f.ledger.basis);
      const loss = f.ledger ? `${basis} $${f.ledger.totalUsd.toLocaleString('en-US')}` : '—';
      lines.push(`| [${f.id} ${e.title || f.title}](case:${f.id}) | ${star ? `[Script](star:${f.id})` : '—'} | ${types[f.caseType] || f.caseType} | ${stages[f.stage] || f.stage} | ${e.headline || headlineText(f, reg.metrics)} | ${loss} |`);
    }
    lines.push('');
  }
  const out = { 'INT-STAR-INDEX': { title: 'Case STAR Talking-Points Index', content: lines.join('\n') + '\n' } };
  // 英文对照表：题目取自英文题库（site/docs-en.js），问法取自各案例的 star.en.md
  const dw = {};
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'docs-en.js'), 'utf8').replace(/^\uFEFF/, ''), vm.createContext({ window: dw }));
  const qaEn = (dw.__DOCS_EN__ || {})[QA_ID];
  const imap = readMap();
  if (qaEn && imap) {
    const caseQs = new Map(cases.filter((c) => c.starEn).map((c) => [c.facts.id, { title: (en[c.facts.id] || {}).title || c.facts.title, questions: starQuestions(c.starEn.content) }]));
    const m = buildMapDoc('en', imap, parseQaBank(qaEn.content), caseQs);
    out[MAP_ID] = m;
  }
  // 英文缺陷图谱：失效模式名称取 site/i18n.js，案例标题取英文条目，检测方法按同一位置取英文检测矩阵（site/docs-en.js）
  const zhMatrix = loadDocs().find((d) => d.id === MATRIX_ID);
  const enMatrix = (dw.__DOCS_EN__ || {})[MATRIX_ID];
  if (zhMatrix && enMatrix && readDefectMap()) {
    out[DM_ID] = buildDefectMapDoc('en', defectMapInput(reg, cases, (c) => (en[c.facts.id] || {}).title || c.facts.title, L('tx.failureModes'), zhMatrix.content, enMatrix.content));
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const catalog = buildCatalog();
  const casesEn = buildCasesEn();
  fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'dist', 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(ROOT, 'dist', 'catalog.js'), `window.__CATALOG__ = ${JSON.stringify(catalog)};\n`, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'dist', 'cases-en.js'), `window.__CASES_EN__ = ${JSON.stringify(casesEn)};\n`, 'utf8');
  console.log(`Built dist/cases-en.js (${Object.keys(casesEn).length} cases)`);
  fs.writeFileSync(path.join(ROOT, 'dist', 'docs-en-gen.js'), `window.__DOCS_EN_GEN__ = ${JSON.stringify(buildDocsEnGen())};\n`, 'utf8');
  console.log('Built dist/docs-en-gen.js (INT-STAR-INDEX, INT-QUESTION-MAP, REF-DEFECT-MAP)');
  const indexPath = path.join(ROOT, 'index.html');
  const keys = distKeys();
  fs.writeFileSync(indexPath, stampIndex(fs.readFileSync(indexPath, 'utf8'), keys), 'utf8');
  console.log(`Stamped index.html cache keys (${DIST_SCRIPTS.map((f) => `${f}?v=${keys[f]}`).join(', ')})`);
  console.log(`Built dist/catalog (${catalog.cases.length} cases, ${catalog.docs.length} docs, ${catalog.health.errors.length} errors, ${catalog.health.warnings.length} warnings)`);
}
