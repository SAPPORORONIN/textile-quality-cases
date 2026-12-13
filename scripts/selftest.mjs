// 校验器自测：在临时副本中注入典型错误，确认每条治理规则都会触发。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const VALIDATOR = path.join(ROOT, 'scripts', 'validate.mjs');
const SAMPLE = 'cases/HT/HT-001_sateen-bedding-tear-slippage';

function sandbox() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'caselib-'));
  fs.cpSync(path.join(ROOT, 'registry'), path.join(dir, 'registry'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'scripts'), path.join(dir, 'scripts'), { recursive: true });
  fs.cpSync(path.join(ROOT, SAMPLE), path.join(dir, SAMPLE), { recursive: true });
  // 沙盒里只有样例案例、没有文档：把讲稿中的 doc: 链接改成纯文本，避免基线报“链接的文档不存在”
  const star = path.join(dir, SAMPLE, 'star.md');
  if (fs.existsSync(star)) fs.writeFileSync(star, fs.readFileSync(star, 'utf8').replace(/\[([^\]]+)\]\(doc:[A-Z0-9.-]+\)/g, '$1'));
  return dir;
}
const run = (dir) => spawnSync(process.execPath, [path.join(dir, 'scripts', 'validate.mjs')], { cwd: dir, encoding: 'utf8' });
const editJson = (dir, fn) => { const p = path.join(dir, SAMPLE, 'case.json'); const f = JSON.parse(fs.readFileSync(p, 'utf8')); fn(f); fs.writeFileSync(p, JSON.stringify(f)); };
const addDoc = (dir, front) => { fs.mkdirSync(path.join(dir, 'governance'), { recursive: true }); fs.writeFileSync(path.join(dir, 'governance', 'x.md'), `---\nid: "GOV-99"\ntitle: "x"\ndocType: "governance"\nversion: "1.0.0"\n${front}\n---\n# x\n`); };
const editStar = (dir, fn) => { const p = path.join(dir, SAMPLE, 'star.md'); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };
const editMd = (dir, fn) => { const p = path.join(dir, SAMPLE, 'case.md'); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };

const cases = [
  ['基线：样例案例零错误', () => {}, null],
  ['引用已撤销标准', (d) => editJson(d, (f) => f.standards.push('ASTM-D434')), '已撤销的标准'],
  ['术语标准当方法', (d) => editJson(d, (f) => f.standards.push('ASTM-D4850')), '术语标准'],
  ['引用已废止法规', (d) => editJson(d, (f) => f.regulations.push('FTC-253')), '已废止的法规'],
  ['未登记指标', (d) => editJson(d, (f) => f.metrics.push({ metric: 'made-up', before: 1, after: 2 })), '未登记的指标'],
  ['等级型指标算 Cpk', (d) => editJson(d, (f) => { f.metrics.find((m) => m.metric === 'dp-grade').cpk = 1.5; }), '不允许计算 Cpk'],
  ['叙述与数字不一致', (d) => editJson(d, (f) => { f.metrics[0].after = 9.87; }), '未在叙述中出现'],
  ['台账加总不符', (d) => editJson(d, (f) => { f.ledger.items.push(['额外', 500000]); }), '加总'],
  ['事故缺少处置', (d) => editJson(d, (f) => { f.disposition = []; }), '必须写处置'],
  ['非法枚举值', (d) => editJson(d, (f) => { f.stage = 'aftersales'; }), 'stage 非法值'],
  ['工具标签没有对应工具页', (d) => { const p = path.join(d, 'registry', 'taxonomy.json'); const x = JSON.parse(fs.readFileSync(p, 'utf8')); delete x.toolPlaybooks['8D']; fs.writeFileSync(p, JSON.stringify(x)); }, '没有对应的方法工具页'],
  ['方法工具页没有互链', (d) => { fs.mkdirSync(path.join(d, 'playbooks'), { recursive: true }); fs.writeFileSync(path.join(d, 'playbooks', 'x.md'), '---\nid: "PB-X"\ntitle: "x"\ndocType: "playbook"\nstatus: "draft"\nversion: "1.0.0"\n---\n# x\n'); }, '没有链接到任何其他文档'],
  ['未评审即 approved', (d) => editJson(d, (f) => { f.review.status = 'approved'; }), '必须有技术评审人'],
  ['真实品牌名', (d) => editMd(d, (t) => t + '\n客户是 Walmart。\n'), '真实企业名'],
  ['绝对化措辞', (d) => editMd(d, (t) => t + '\n上市后零投诉。\n'), '禁用表述'],
  ['失效链接', (d) => editMd(d, (t) => t + '\n见 [x](case:APP-999)。\n'), '链接的案例不存在'],
  ['旧式 .md 路径链接', (d) => editMd(d, (t) => t + '\n见 [x](../foo.md)。\n'), '.md 文件路径'],
  ['缺少必备章节', (d) => editMd(d, (t) => t.replaceAll('处置', '安排')), '必备章节「处置」'],
  ['数字只作为更长数字的一部分出现', (d) => { editJson(d, (f) => { f.metrics[0].after = 876543; }); editMd(d, (t) => t + '\n批号 98765432。\n'); }, '未在叙述中出现'],
  ['拼错的字段名', (d) => editJson(d, (f) => { f.sumary = 'x'; }), '未知字段 sumary'],
  ['缺少作者', (d) => editJson(d, (f) => { delete f.author; }), '缺少字段 author'],
  ['评审人就是作者', (d) => editJson(d, (f) => { f.review.status = 'approved'; f.review.technicalReviewer = f.author; }), '评审人不得是作者'],
  ['已批准案例引用未核实法规', (d) => { editJson(d, (f) => { f.review.status = 'approved'; }); const p = path.join(d, 'registry', 'regulations.json'); const r = JSON.parse(fs.readFileSync(p, 'utf8')); for (const x of Object.values(r.regulations)) x.verifiedAt = null; fs.writeFileSync(p, JSON.stringify(r)); }, '已批准案例所引用法规'],
  ['ID 前缀与领域不符', (d) => editJson(d, (f) => { f.domain = 'apparel'; }), 'ID 前缀与领域不符'],
  ['台账口径不在注册表中', (d) => editJson(d, (f) => { f.ledger.basis = '货值'; }), 'ledger.basis 非法'],
  ['英文文件有拼错的字段名', (d) => { const p = path.join(d, SAMPLE, 'case.en.json'); const f = JSON.parse(fs.readFileSync(p, 'utf8')); f.sumary = 'x'; fs.writeFileSync(p, JSON.stringify(f)); }, 'case.en.json 有未知字段 sumary'],
  ['英文叙述文件缺失', (d) => fs.rmSync(path.join(d, SAMPLE, 'case.en.md')), '缺少 case.en.md'],
  ['讲稿出现案例中没有的数字', (d) => editStar(d, (t) => t + '\n损失约 $2,345,678。\n'), '讲稿中的数字在案例中找不到'],
  ['讲稿缺少必备章节', (d) => editStar(d, (t) => t.replace('## 六、复盘：如果重来', '## 六、其他')), '讲稿缺少章节「复盘」'],
  ['讲稿追问不足', (d) => editStar(d, (t) => t.replace(/### [3-7]\. /g, '- ')), '讲稿追问只有'],
  ['讲稿 case 与案例不一致', (d) => editStar(d, (t) => t.replace('case: "HT-001"', 'case: "HT-002"')), '讲稿的 case 与案例 ID 不一致'],
  ['讲稿中的绝对化措辞', (d) => editStar(d, (t) => t + '\n上市后零投诉。\n'), '禁用表述'],
  ['文档状态非法', (d) => addDoc(d, 'status: "final"'), 'status 非法 final'],
  ['已批准文档修改晚于评审', (d) => addDoc(d, 'status: "approved"\nreviewedAt: "2026-01-01"\nupdatedAt: "2026-02-01"'), '文档修改晚于评审'],
];

// 一致性检查（check-consistency.mjs --strict）：同样在沙盒里注入错误
const runC = (dir) => spawnSync(process.execPath, [path.join(dir, 'scripts', 'check-consistency.mjs'), '--strict'], { cwd: dir, encoding: 'utf8' });
const editEnJson = (dir, fn) => { const p = path.join(dir, SAMPLE, 'case.en.json'); const f = JSON.parse(fs.readFileSync(p, 'utf8')); fn(f); fs.writeFileSync(p, JSON.stringify(f)); };
const consistency = [
  ['一致性基线：样例案例零错误', () => {}, null],
  ['简版 STAR 出现正文没有的数字', (d) => editMd(d, (t) => t + '\n代价约 $8,765,432。\n'), '简版 STAR 中的数字'],
  ['台账金额在正文中找不到', (d) => editJson(d, (f) => { f.ledger.items[0][1] = 654321; f.ledger.totalUsd += 654321 - 643500; }), '台账金额在正文中找不到'],
  ['中英台账金额不同', (d) => editEnJson(d, (f) => { f.ledger.items[0][1] = 1; }), '中英台账第 1 项金额不同'],
  ['简版 STAR 写承担却没有比例', (d) => { editJson(d, (f) => { f.ledger.allocation = '染厂 70%、品牌 30%'; }); editMd(d, (t) => t.replace('## 一、 案例背景', '## 一、 案例背景\n\n染厂 70%、品牌 30%。') + '\n损失由染厂承担。\n'); }, '没有写出台账的比例'],
  ['正文引用未登记的 16 CFR', (d) => editMd(d, (t) => t.replace('## 一、 案例背景', '## 一、 案例背景\n\n参照 16 CFR 1632。')), '没有登记在 case.json 的 regulations 中'],
];

// 英文检查（check-en.mjs）：在整库副本里把英文文档的一个链接改成纯文本，应报中英链接不一致
const enChecks = [
  ['中英文档链接不一致', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('[GOV-07](doc:GOV-07)', 'GOV-07')); }, '中英文档链接不一致'],
  ['英文题库缺少固定结构', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('**Common follow-ups**', '**Follow-ups**')); }, '英文 Q1：缺少固定结构'],
];

// 面试题库与题目→案例对照表（validate.mjs）：依赖整套题库和讲稿，在整库副本里注入错误
const editFile = (dir, rel, fn) => { const p = path.join(dir, rel); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };
const editMap = (dir, fn) => editFile(dir, 'registry/interview-map.json', (t) => { const m = JSON.parse(t); fn(m); return JSON.stringify(m); });
const fullChecks = [
  ['面试题缺少固定结构', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('**常见追问**', '**追问**')), 'Q1：缺少固定结构「常见追问」'],
  ['题库题案例不足', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q3').cases.splice(1); }), 'Q3 需要 2–3 个案例'],
  ['本人经历题配了案例', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'P1').cases.push(['HT-001', 1]); }), 'P1 是只给框架的本人经历题'],
  ['讲稿问法行号超出范围', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q1').cases[0][1] = 9; }), '超出范围'],
  ['对照表题号与题库不一致', (d) => editMap(d, (m) => { m.entries.pop(); }), '题号与题库不一致'],
  ['练习案例不是对照表第一个', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('（以 [APP-012](case:APP-012) 练习）', '（以 [SYS-001](case:SYS-001) 练习）')), 'Q1：2 分钟版的练习案例'],
  ['对应案例与对照表不一致', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q2').cases.reverse(); }), 'Q2：对应案例'],
];
function fullCopy() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'caselib-en-'));
  fs.cpSync(ROOT, dir, { recursive: true, filter: (src) => !/[\\/](\.git|node_modules)$/.test(src) });
  return dir;
}

let failed = 0;
for (const [name, mutate, expect] of enChecks) {
  const dir = fullCopy();
  mutate(dir);
  const r = spawnSync(process.execPath, [path.join(dir, 'scripts', 'check-en.mjs')], { cwd: dir, encoding: 'utf8' });
  const out = r.stdout + r.stderr;
  const ok = r.status === 1 && out.includes(expect);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of fullChecks) {
  const dir = fullCopy();
  mutate(dir);
  const r = run(dir);
  const out = r.stdout + r.stderr;
  const ok = r.status === 1 && out.includes(expect);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.includes('ERROR') || l.includes('错误')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of consistency) {
  const dir = sandbox();
  mutate(dir);
  const r = runC(dir);
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : (r.status === 1 && out.includes(expect));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of cases) {
  const dir = sandbox();
  mutate(dir);
  const r = run(dir);
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : (r.status === 1 && out.includes(expect));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log(failed ? `\n${failed} 项自测失败` : '\n全部自测通过');
process.exit(failed ? 1 : 0);
