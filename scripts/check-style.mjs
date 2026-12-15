// 文风检查：按文风规范（STYLE-GUIDE）检查中英文正文、案例字段和英文文档。
// 用法：node scripts/check-style.mjs [--fix] [--list] [--json 文件]
//   默认：报告问题，有错误时退出码为 1；warning 只列出不阻断。
//   --fix：应用可以机械修改的规则并写回文件（不改已批准的文档）。
//   --list：逐条列出 warning（需要人工判断的清单）。
// 不检查：已批准（approved）的文档及其英文版（按 GOV-07 走变更控制）、生成文件、审计记录、CHANGELOG。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { parseFrontmatter } from './lib.mjs';
import { RULES, findIssues, fixText } from './style.mjs';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const FIX = args.includes('--fix');
const LIST = args.includes('--list');
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const DOC_DIRS = { governance: 'GOV', playbooks: 'PB', sops: 'SOP', references: 'REF', frameworks: 'FW', interview: 'INT', templates: 'TPL', forms: 'FORM' };
const DOC_PREFIX = { governance: 'GOV', playbook: 'PB', sop: 'SOP', reference: 'REF', framework: 'FW', interview: 'INT', template: 'TPL', form: 'FORM' };
const SKIP_KEYS = new Set(['id', 'case', 'standards', 'regulations', 'historicalRegulations', 'tags', 'tools', 'metric', 'sourceUrl', 'sources', 'url', 'version', 'status', 'createdAt', 'updatedAt', 'reviewedAt', 'verifiedAt', 'domain', 'stage', 'category', 'failureModes', 'basis', 'decision', 'author', 'technicalReviewer', 'complianceReviewer', 'provenance']);
const HYPE = /权威|宝典|卓越|实战|终极|顶级|经典|全攻略|Ultimate|Definitive|Authoritative/;

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8').replaceAll('\r\n', '\n');
const sources = [];
const docMeta = {};
const approved = new Set();

// 1. 中文文档
for (const dir of Object.keys(DOC_DIRS)) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) continue;
  for (const file of fs.readdirSync(abs).filter((f) => f.endsWith('.md'))) {
    const rel = `${dir}/${file}`; const text = read(rel);
    const { meta } = parseFrontmatter(text, rel);
    docMeta[meta.id] = { ...meta, path: rel };
    if (meta.status === 'approved') { approved.add(meta.id); continue; }
    sources.push({ where: rel, lang: 'zh', kind: 'doc', id: meta.id, text, save: (t) => fs.writeFileSync(path.join(ROOT, rel), t) });
  }
}
// 2. 案例与案例模板
const caseDirs = [];
const walk = (d) => { for (const f of fs.readdirSync(path.join(ROOT, d))) { const p = `${d}/${f}`; if (fs.statSync(path.join(ROOT, p)).isDirectory()) { if (fs.existsSync(path.join(ROOT, p, 'case.json')) || fs.existsSync(path.join(ROOT, p, 'case.md'))) caseDirs.push(p); else walk(p); } } };
walk('cases'); if (fs.existsSync(path.join(ROOT, 'templates'))) walk('templates');
for (const dir of caseDirs) {
  for (const [file, lang] of [['case.md', 'zh'], ['star.md', 'zh'], ['case.en.md', 'en'], ['star.en.md', 'en']]) {
    const rel = `${dir}/${file}`;
    if (fs.existsSync(path.join(ROOT, rel))) sources.push({ where: rel, lang, kind: 'md', dir, text: read(rel), save: (t) => fs.writeFileSync(path.join(ROOT, rel), t) });
  }
  for (const [file, lang] of [['case.json', 'zh'], ['case.en.json', 'en']]) {
    const rel = `${dir}/${file}`;
    if (!fs.existsSync(path.join(ROOT, rel))) continue;
    const raw = read(rel); let obj; try { obj = JSON.parse(raw); } catch { continue; }
    const indent = /^\{\n( +)"/.exec(raw)?.[1].length || 0;
    const strings = [];
    const visit = (o, key) => {
      if (typeof o === 'string') { if (!SKIP_KEYS.has(key)) strings.push(o); return; }
      if (Array.isArray(o)) o.forEach((v) => visit(v, key));
      else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) visit(v, k);
    };
    visit(obj, '');
    // 把所有字段拼成一段文本检查，修改时逐字段替换
    sources.push({
      where: rel, lang, kind: 'json', dir, json: true, text: strings.join('\n'),
      saveFields: () => {
        const fixOne = (s) => fixText(s, lang, { frontMatter: false }).text;
        const walkFix = (o, key) => {
          if (typeof o === 'string') return SKIP_KEYS.has(key) ? o : fixOne(o);
          if (Array.isArray(o)) return o.map((v) => walkFix(v, key));
          if (o && typeof o === 'object') return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, walkFix(v, k)]));
          return o;
        };
        const next = walkFix(obj, '');
        const out = JSON.stringify(next, null, indent || undefined) + (raw.endsWith('\n') ? '\n' : '');
        if (out !== raw) fs.writeFileSync(path.join(ROOT, rel), out);
        return out !== raw;
      }
    });
  }
}
// 3. 英文文档（site/docs-en.js）
const DOCS_EN = 'site/docs-en.js';
let docsEn = null; let docsEnRaw = '';
if (fs.existsSync(path.join(ROOT, DOCS_EN))) {
  docsEnRaw = read(DOCS_EN);
  const ctx = { window: {} }; vm.runInNewContext(docsEnRaw, ctx); docsEn = ctx.window.__DOCS_EN__;
  for (const [id, d] of Object.entries(docsEn)) {
    if (approved.has(id)) continue;
    sources.push({ where: `${DOCS_EN} ${id}`, lang: 'en', kind: 'doc-en', id, text: d.content, saveEn: (t) => { d.content = t; } });
  }
}

const errors = []; const warnings = []; const counts = {};
const report = (sev, where, rule, msg) => { (sev === 'error' ? errors : warnings).push({ where, rule, msg }); counts[rule] = (counts[rule] || 0) + 1; };

if (FIX) {
  const fixed = {}; let files = 0; let enChanged = false;
  for (const s of sources) {
    if (s.json) { const before = s.text; const r = fixText(before, s.lang, { frontMatter: false }); if (r.text !== before && s.saveFields()) { files++; for (const [k, v] of Object.entries(r.counts)) fixed[k] = (fixed[k] || 0) + v; } continue; }
    const r = fixText(s.text, s.lang, { frontMatter: s.kind !== 'doc-en' });
    if (r.text === s.text) continue;
    files++;
    for (const [k, v] of Object.entries(r.counts)) fixed[k] = (fixed[k] || 0) + v;
    if (s.saveEn) { s.saveEn(r.text); enChanged = true; continue; }
    // 中文文档：front matter 的 title 与正文一级标题同样处理
    const t = r.text.replace(/^(---\n[\s\S]*?^title: )"(.*)"$/m, (all, head, title) => `${head}"${fixText(JSON.parse(`"${title}"`), 'zh', { frontMatter: false }).text.replace(/"/g, '\\"')}"`);
    s.save(t);
  }
  for (const s of sources.filter((x) => x.kind === 'doc')) {
    const cur = fs.readFileSync(path.join(ROOT, s.where), 'utf8');
    const t = cur.replace(/^(---\n[\s\S]*?^title: )"(.*)"$/m, (all, head, title) => `${head}"${fixText(JSON.parse(`"${title}"`), 'zh', { frontMatter: false }).text.replace(/"/g, '\\"')}"`);
    if (t !== cur) { fs.writeFileSync(path.join(ROOT, s.where), t); fixed.title = (fixed.title || 0) + 1; }
  }
  if (enChanged) {
    const pre = docsEnRaw.slice(0, docsEnRaw.indexOf('{'));
    const tail = docsEnRaw.slice(docsEnRaw.lastIndexOf('}') + 1);
    fs.writeFileSync(path.join(ROOT, DOCS_EN), pre + JSON.stringify(docsEn) + tail);
  }
  console.log(`已修改 ${files} 个文件：`);
  for (const [k, v] of Object.entries(fixed).sort()) console.log(`  ${k.padEnd(18)} ${v} 处  ${RULES[k] ? RULES[k].title : '文档标题（front matter）'}`);
  process.exit(0);
}

for (const s of sources) {
  for (const i of findIssues(s.text, s.lang, { frontMatter: !s.json && s.kind !== 'doc-en' })) {
    const r = RULES[i.rule];
    report(r.severity || 'error', s.json ? s.where : `${s.where}:${i.line}`, i.rule, `${r.title}：…${i.context.replaceAll('\u0000', '')}…${i.rep !== undefined ? ` → 可自动修改` : ''}`);
  }
}

// 文档级：标题、ID、状态
for (const [id, m] of Object.entries(docMeta)) {
  const text = read(m.path);
  const body = text.replace(/^---\n[\s\S]*?\n---\n/, '');
  const en = docsEn && docsEn[id];
  // 状态说明与 status 不符：已批准文档也查（只读）
  const banners = [[/^> *草稿/m, body], [/^> *Draft\b/m, en ? en.content : '']];
  for (const [re, t] of banners) if (re.test(t.split('\n').slice(0, 6).join('\n')) && m.status !== 'draft') report('error', m.path, 'status-banner', `${RULES['status-banner'].title}：status 是 ${m.status}`);
  if (approved.has(id)) continue;
  const h1 = (body.match(/^# (.+)$/m) || [])[1];
  if (h1 !== m.title) report('error', m.path, 'title-h1', `${RULES['title-h1'].title}：title「${m.title}」，一级标题「${h1 || '无'}」`);
  if (en) { const eh = (en.content.match(/^# (.+)$/m) || [])[1]; if (eh !== en.title) report('error', `${DOCS_EN} ${id}`, 'title-h1', `${RULES['title-h1'].title}：title「${en.title}」，一级标题「${eh || '无'}」`); }
  for (const t of [m.title, en && en.title]) if (t && HYPE.test(t)) report('warning', m.path, 'title-hype', `${RULES['title-hype'].title}：${t}`);
  const want = DOC_PREFIX[m.docType];
  if (!want || !new RegExp(`^${want}-[A-Z0-9]+(-[A-Z0-9]+)*$`).test(id)) report('error', m.path, 'id-prefix', `${RULES['id-prefix'].title}：${id}（docType ${m.docType}）`);
  const prose = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const x of prose.matchAll(/(?<![\w-])(draft|approved|generated|retired)(?![\w-])/g)) report('warning', m.path, 'status-prose', `${RULES['status-prose'].title}：${prose.slice(Math.max(0, x.index - 10), x.index + 18).replace(/\n/g, ' ')}`);
}
// 正文小标题：同样不用宣传性修饰词（问句标题照原话，不查）
for (const s of sources.filter((x) => !x.json)) {
  s.text.split('\n').forEach((l, k) => {
    if (/^#{2,4} /.test(l) && HYPE.test(l) && !/[？?]\s*$/.test(l)) report('warning', `${s.where}:${k + 1}`, 'title-hype', `${RULES['title-hype'].title}：${l.trim()}`);
  });
}
// 案例标题
for (const dir of caseDirs) {
  const p = path.join(ROOT, dir, 'case.json');
  if (!fs.existsSync(p)) continue;
  try { const f = JSON.parse(fs.readFileSync(p, 'utf8')); if (f.title && HYPE.test(f.title)) report('warning', `${dir}/case.json`, 'title-hype', `${RULES['title-hype'].title}：${f.title}`); } catch { /* validate 报 */ }
}
// 视角：案例正文（STAR 段以外、引号以外）出现“我/我们”
for (const s of sources.filter((x) => x.where.endsWith('/case.md'))) {
  const lines = s.text.split('\n'); let inStar = false;
  lines.forEach((l, k) => {
    if (/^##\s/.test(l)) inStar = /STAR/i.test(l);
    if (inStar) return;
    const t = l.replace(/“[^”]*”|"[^"]*"|‘[^’]*’|'[^']*'/g, '');
    if (/我/.test(t)) report('warning', `${s.where}:${k + 1}`, 'zh-pov', `${RULES['zh-pov'].title}：${l.trim().slice(0, 50)}`);
  });
}

const byRule = (list) => Object.entries(list.reduce((a, x) => ((a[x.rule] = (a[x.rule] || 0) + 1), a), {})).sort();
for (const e of errors.slice(0, 200)) console.log(`ERROR ${e.where} [${e.rule}] ${e.msg}`);
if (errors.length > 200) console.log(`……另有 ${errors.length - 200} 条错误`);
if (LIST) for (const w of warnings) console.log(`WARN  ${w.where} [${w.rule}] ${w.msg}`);
console.log(`\n文风检查：${sources.length} 段文本，错误 ${errors.length}，提醒 ${warnings.length}（不检查已批准文档 ${approved.size} 份）`);
for (const [k, v] of byRule(errors)) console.log(`  错误 ${k.padEnd(18)} ${v}`);
for (const [k, v] of byRule(warnings)) console.log(`  提醒 ${k.padEnd(18)} ${v}`);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify({ errors, warnings }, null, 1));
process.exit(errors.length ? 1 : 0);
