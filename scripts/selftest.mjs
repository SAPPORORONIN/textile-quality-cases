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
const editStd = (dir, fn) => { const p = path.join(dir, 'registry', 'standards.json'); const r = JSON.parse(fs.readFileSync(p, 'utf8')); fn(r.standards); fs.writeFileSync(p, JSON.stringify(r)); };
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
  ['标准缺少 edition 字段', (d) => editStd(d, (s) => { delete s['AATCC-61'].edition; }), '缺少字段 edition'],
  ['标准未核实却填了 edition', (d) => editStd(d, (s) => { s['AATCC-22'].verifiedAt = null; delete s['AATCC-22'].sourceUrl; s['AATCC-22'].edition = 'TM22-2024'; }), 'edition 只能在对照官方目录页核实后填写'],
  ['标准有链接但没有核实日期', (d) => editStd(d, (s) => { s['AATCC-173'].verifiedAt = null; s['AATCC-173'].sourceUrl = 'https://example.org/tm173'; }), '有 sourceUrl 但没有 verifiedAt'],
  ['标准 edition 为空字符串', (d) => editStd(d, (s) => { s['AATCC-61'].edition = ' '; }), 'edition 须为非空字符串或 null'],
  ['缺陷图谱出现分类表没有的失效模式', (d) => { const p = path.join(d, 'registry', 'defect-map.json'); const m = JSON.parse(fs.readFileSync(p, 'utf8')); m.entries.push({ id: 'made-up', kind: 'product', matrixRows: [] }); fs.writeFileSync(p, JSON.stringify(m)); }, 'made-up：不是分类表 failureModes 里的失效模式'],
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
  ['简版 STAR 写承担却没有比例', (d) => { editJson(d, (f) => { f.ledger.allocation = '染厂 70%、品牌 30%'; }); editMd(d, (t) => t.replace('## 一、案例背景', '## 一、案例背景\n\n染厂 70%、品牌 30%。') + '\n损失由染厂承担。\n'); }, '没有写出台账的比例'],
  ['正文引用未登记的 16 CFR', (d) => editMd(d, (t) => t.replace('## 一、案例背景', '## 一、案例背景\n\n参照 16 CFR 1632。')), '没有登记在 case.json 的 regulations 中'],
];

// 英文检查（check-en.mjs）：在整库副本里把英文文档的一个链接改成纯文本，应报中英链接不一致
const enChecks = [
  ['中英文档链接不一致', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('[GOV-07](doc:GOV-07)', 'GOV-07')); }, '中英文档链接不一致'],
  ['英文题库缺少固定结构', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('**Common follow-ups**', '**Follow-ups**')); }, '英文 Q1：缺少固定结构'],
  ['英文本人经历题示例缺少替换提示', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('**What to replace**', '**Replace**')); }, '英文 P1：示例答案缺少固定结构「What to replace」'],
  ['英文本人经历题示例缺少虚构说明', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('> Fictional example, not anyone', '> Not anyone')); }, '英文 P1：示例答案的第一行要以“Fictional example”说明是虚构的'],
  ['英文检测矩阵少一行', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('| Non-chlorine bleach | AATCC 172 | Peroxide bleaches | Color change ≥ 4 |\\n', '')); }, '中英文检测矩阵的表格形状不一致'],
  ['英文检测矩阵同一行编号不同', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('| Non-chlorine bleach | AATCC 172 |', '| Non-chlorine bleach | AATCC 173 |')); }, '（非氯漂 / Non-chlorine bleach）项目和方法里的编号不一致'],
  ['英文本人经历题示例出现案例中没有的数字', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('I led 8 QA engineers', 'I led 137 QA engineers')); }, '英文 P1：示例答案的数字在所引案例（APP-012）中找不到：137'],
  ['英文本人经历题示例的 million 数字按倍数核对', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('about 6 million units a year. In one quarter', 'about 9 million units a year. In one quarter')); }, '英文 P1：示例答案的数字在所引案例（APP-012）中找不到：9 million'],
  ['英文本人经历题示例的 thousand 数字按倍数核对', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('I led 8 QA engineers', 'I led 8 QA engineers and 7 thousand line workers')); }, '英文 P1：示例答案的数字在所引案例（APP-012）中找不到：7 thousand'],
  ['英文本人经历题示例数字写进替换提示后不报', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('I led 8 QA engineers', 'I led 137 QA engineers').replace('team size (8 is an example figure)', 'team size (137 is an example figure)')); }, null],
  ['英文打分表控制点名称与英文目录不一致', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('[Red line] Compliance evidence for materials | ✓', '[Red line] Material compliance evidence | ✓')); }, '英文：F-04.3：控制点名称应与 SOP-BASE-02 一致'],
  ['英文送测申请单正文写了注册表里没有的标准', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('for attachment strength see snaps in 6.2', 'for attachment strength see snaps in 6.2 or ASTM D9999')); }, '英文：正文里的“ASTM D9999”在标准或法规注册表中找不到'],
  ['英文送测申请单编号与中文不一致', (d) => { const p = path.join(d, 'site', 'docs-en.js'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('`ASTM-D5035`', '`ASTM-D5034`')); }, 'FORM-TEST-REQ: 中英文引用的注册表编号不一致'],
];

// dist/ 检查（check-dist.mjs）：index.html 的 dist/ 缓存键要按文件内容生成，在整库副本里注入错误
const distChecks = [
  ['dist 缓存键过期', (d) => { const p = path.join(d, 'index.html'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/dist\/catalog\.js\?v=[0-9a-f]+/, 'dist/catalog.js?v=00000000')); }, 'catalog.js 应为 ?v='],
  ['缺陷图谱的案例数改了没有重新构建', (d) => { const p = path.join(d, SAMPLE, 'case.json'); const f = JSON.parse(fs.readFileSync(p, 'utf8')); f.failureModes.push('noise'); fs.writeFileSync(p, JSON.stringify(f)); }, '、docs'],
  ['dist 缺少缓存键', (d) => { const p = path.join(d, 'index.html'); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/dist\/docs-en-gen\.js\?v=[0-9a-f]+/, 'dist/docs-en-gen.js')); }, 'docs-en-gen.js 应为 ?v=']
];

// 面试题库与题目→案例对照表（validate.mjs）：依赖整套题库和讲稿，在整库副本里注入错误
const editFile = (dir, rel, fn) => { const p = path.join(dir, rel); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };
const editMap = (dir, fn) => editFile(dir, 'registry/interview-map.json', (t) => { const m = JSON.parse(t); fn(m); return JSON.stringify(m); });
const editDm = (dir, fn) => editFile(dir, 'registry/defect-map.json', (t) => { const m = JSON.parse(t); fn(m); return JSON.stringify(m); });
const dmEntry = (m, id) => m.entries.find((e) => e.id === id);
const fullChecks = [
  ['缺陷图谱漏了失效模式', (d) => editDm(d, (m) => { m.entries = m.entries.filter((e) => e.id !== 'noise'); }), 'noise：分类表里的失效模式在缺陷图谱里没有条目'],
  ['缺陷图谱引用检测矩阵里没有的行', (d) => editDm(d, (m) => { dmEntry(m, 'pilling').matrixRows = ['起球（洗后）']; }), '检测矩阵里找不到第一列为“起球（洗后）”的行'],
  ['检测矩阵改了项目名后缺陷图谱报错', (d) => editFile(d, 'references/testing-matrix.md', (t) => t.replace('| 吸水 |', '| 吸水性 |')), 'absorbency：检测矩阵里找不到第一列为“吸水”的行'],
  ['缺陷图谱 kind 非法', (d) => editDm(d, (m) => { dmEntry(m, 'fit').kind = 'design'; }), 'fit：kind 应为'],
  ['体系与过程问题挂了检测方法', (d) => editDm(d, (m) => { dmEntry(m, 'lab-measurement').matrixRows = ['颜色评定']; }), 'lab-measurement：体系与过程问题不挂检测方法'],
  ['缺陷图谱说明缺英文', (d) => editDm(d, (m) => { delete dmEntry(m, 'print-durability').note.en; }), 'print-durability：note 须同时有中文 zh 和英文 en'],
  ['缺少检测矩阵时报错', (d) => fs.rmSync(path.join(d, 'references', 'testing-matrix.md')), '缺少检测矩阵 REF-TEST-MATRIX，缺陷图谱 REF-DEFECT-MAP 无法生成'],
  ['缺少英文检测矩阵时报错', (d) => editFile(d, 'site/docs-en.js', (t) => t.replace('"REF-TEST-MATRIX":', '"REF-TEST-MATRIX-OLD":')), '缺少英文检测矩阵 REF-TEST-MATRIX'],
  ['缺陷图谱说明链接不存在的文档', (d) => editDm(d, (m) => { dmEntry(m, 'regulatory-children').note.zh += '见 [x](doc:REF-NOPE)。'; }), 'note 链接的文档不存在 doc:REF-NOPE'],
  ['面试题缺少固定结构', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('**常见追问**', '**追问**')), 'Q1：缺少固定结构「常见追问」'],
  ['题库题案例不足', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q3').cases.splice(1); }), 'Q3 需要 2–3 个案例'],
  ['本人经历题配了案例', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'P1').cases.push(['HT-001', 1]); }), 'P1 是本人经历题，不能配案例'],
  ['本人经历题框架部分链接案例', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('1. 团队规模和职责（一句话）；', '1. 团队规模和职责（一句话，见 [APP-012](case:APP-012)）；')), 'P1：本人经历题的答题框架部分不能链接案例'],
  ['本人经历题示例缺少替换提示', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('**替换提示**', '**替换**')), 'P1：示例答案缺少固定结构「替换提示」'],
  ['本人经历题示例没有标明示例', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('> “（示例）我带', '> “我带')), 'P1：示例答案的 30 秒版要以“（示例）”标明是示例'],
  ['本人经历题示例缺少虚构说明', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('> 虚构示例，不是任何人的真实经历；细节可在 [APP-012]', '> 不是任何人的真实经历；细节可在 [APP-012]')), 'P1：示例答案的第一行要以“虚构示例”说明是虚构的'],
  ['本人经历题示例出现案例中没有的数字', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('我带 8 名 QA 工程师', '我带 137 名 QA 工程师')), 'P1：示例答案的数字在所引案例（APP-012）中找不到：137'],
  ['本人经历题示例数字写进替换提示后不报', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('我带 8 名 QA 工程师', '我带 137 名 QA 工程师').replace('团队人数（8 名是示例数字）', '团队人数（137 名是示例数字）')), null],
  ['反问示例缺少示例提问', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('**示例提问**', '**提问**')), 'P5：示例答案缺少固定结构「示例提问」'],
  ['打分表漏了一个控制点', (d) => editFile(d, 'forms/audit-scoring-sheet.md', (t) => t.replace(/^\| F-01\.1 \|.*\n/m, '')), '控制点行与 SOP-BASE-02 不一致：缺少 F-01.1'],
  ['打分表控制点名称与目录不一致', (d) => editFile(d, 'forms/audit-scoring-sheet.md', (t) => t.replace('| F-02.1 | 按岗位培训 |', '| F-02.1 | 岗位培训 |')), 'F-02.1：控制点名称应与 SOP-BASE-02 一致'],
  ['打分表红线项没有打必查', (d) => editFile(d, 'forms/audit-scoring-sheet.md', (t) => t.replace('| F-04.3 | 【红线】材料合规证据 | ✓ |', '| F-04.3 | 【红线】材料合规证据 |  |')), 'F-04.3：红线项的必查栏要写 ✓'],
  ['打分表非必查项打了必查', (d) => editFile(d, 'forms/audit-scoring-sheet.md', (t) => t.replace('| F-01.1 | 文件和样品受控 |  |', '| F-01.1 | 文件和样品受控 | ✓ |')), 'F-01.1：不是红线项，也不在 SOP-BASE-00 的首次评估必查清单里'],
  ['送测申请单引用已作废标准', (d) => editFile(d, 'forms/test-request.md', (t) => t.replace('条样 `ASTM-D5035`', '条样 `ASTM-D5035`、`ASTM-D434`')), 'ASTM-D434 不是有效标准（withdrawn）'],
  ['送测申请单引用未核实标准', (d) => editFile(d, 'forms/test-request.md', (t) => t.replace('条样 `ASTM-D5035`', '条样 `ASTM-D5035`、`ANSI-ASQ-S1`')), 'ANSI-ASQ-S1 尚未核实'],
  ['送测申请单正文写了注册表里没有的标准', (d) => editFile(d, 'forms/test-request.md', (t) => t.replace('有 ISO/IEC 17025 认可', '有 ISO/IEC 17025 和 ISO 9999 认可')), '正文里的“ISO 9999”在标准或法规注册表中找不到'],
  ['送测申请单正文写了已作废标准', (d) => editFile(d, 'forms/test-request.md', (t) => t.replace('有 ISO/IEC 17025 认可', '有 ISO/IEC 17025 认可，能做 ASTM D434')), 'ASTM-D434 不是有效标准（withdrawn）'],
  ['打分表汇总表重复一行', (d) => editFile(d, 'forms/audit-scoring-sheet.md', (t) => t.replace(/^(\| F-01 \|.*\n)/m, '$1$1')), '汇总表有重复的行：F-01'],
  ['送测申请单没有链接检测矩阵', (d) => editFile(d, 'forms/test-request.md', (t) => t.replaceAll('(doc:REF-TEST-MATRIX)', '')), '要链接检测矩阵 REF-TEST-MATRIX'],
  ['讲稿问法行号超出范围', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q1').cases[0][1] = 9; }), '超出范围'],
  ['对照表题号与题库不一致', (d) => editMap(d, (m) => { m.entries.pop(); }), '题号与题库不一致'],
  ['练习案例不是对照表第一个', (d) => editFile(d, 'interview/qa-bank.md', (t) => t.replace('（以 [APP-012](case:APP-012) 练习）', '（以 [SYS-001](case:SYS-001) 练习）')), 'Q1：2 分钟版的练习案例'],
  ['对应案例与对照表不一致', (d) => editMap(d, (m) => { m.entries.find((e) => e.id === 'Q2').cases.reverse(); }), 'Q2：对应案例'],
];
// 文风检查（check-style.mjs）：在沙盒里注入典型写法问题，确认每条规则都会报出；最后确认 --fix 后零错误
const runS = (dir, ...a) => spawnSync(process.execPath, [path.join(dir, 'scripts', 'check-style.mjs'), ...a], { cwd: dir, encoding: 'utf8' });
const editEnMd = (dir, fn) => { const p = path.join(dir, SAMPLE, 'case.en.md'); fs.writeFileSync(p, fn(fs.readFileSync(p, 'utf8'))); };
const putDoc = (dir, { id = 'GOV-99', docType = 'governance', status = 'draft', title = 'x', body = '# x\n' }) => { fs.mkdirSync(path.join(dir, 'governance'), { recursive: true }); fs.writeFileSync(path.join(dir, 'governance', 'x.md'), `---\nid: "${id}"\ntitle: "${title}"\ndocType: "${docType}"\nstatus: "${status}"\nversion: "1.0.0"\n---\n${body}`); };
const zh = (t) => (d) => editMd(d, (x) => x + `\n${t}\n`);
const styleChecks = [
  ['文风基线：样例案例零错误', () => {}, null],
  ['中文用了半角冒号', zh('**原因**: 面料。'), '[zh-colon]'],
  ['中文用了半角括号', zh('设计研发 (PDD) 协同。'), '[zh-paren]'],
  ['中文用了直引号', zh('停留在"出了问题发 8D"的模式。'), '[zh-quote]'],
  ['中文用了半角逗号', zh('面料起球,返工。'), '[zh-punct]'],
  ['汉字与数字之间没有空格', zh('共3批。'), '[zh-space]'],
  ['全角标点后多了空格', zh('## 九、 其他'), '[zh-space-punct]'],
  ['中文弃用术语', zh('在 PP 会议上确认。'), '[zh-term]'],
  ['百分号前有空格', zh('合格率 95 %。'), '[num-percent]'],
  ['金额写成 USD', zh('损失 USD 5,000。'), '[num-money]'],
  ['范围用了连字符', zh('约 3-5 天。'), '[num-range]'],
  ['面积单位没有上标', zh('克重 180 g/m2。'), '[unit-superscript]'],
  ['温度写成 ℃', zh('水温 40℃。'), '[unit-temp]'],
  ['数字与单位之间没有空格', zh('膜厚 0.025mm。'), '[unit-space]'],
  ['英文用了弯引号', (d) => editEnMd(d, (x) => x + '\nThe brand’s fabric.\n'), '[en-quote]'],
  ['英文用了英式拼写', (d) => editEnMd(d, (x) => x + '\nThe colour changed.\n'), '[en-spelling]'],
  ['英文弃用术语', (d) => editEnMd(d, (x) => x + '\nAt the PP meeting.\n'), '[en-term]'],
  ['首件英文写成 first piece', (d) => editEnMd(d, (x) => x + '\nA first-piece check on each shift.\n'), '[en-term]'],
  ['标题与一级标题不一致', (d) => putDoc(d, { body: '# y\n' }), '[title-h1]'],
  ['文档 ID 前缀与类型不符', (d) => putDoc(d, { docType: 'playbook' }), '[id-prefix]'],
  ['英寸符号只提醒、不当引号', zh('缝份由 1/4"加宽到 3/8"。'), 'WARN:zh-quote-inch'],
  ['保留名单：标准原题不改拼写', (d) => editEnMd(d, (x) => x + '\nSee ISO 105-E04 Colour Fastness to Perspiration and the Colour Index.\n'), null],
  ['牌号 18-8 不当范围', zh('扣件用 18-8 不锈钢。'), null],
  ['标准编号年份不当范围', (d) => editEnMd(d, (x) => x + '\nMeets ANSI/ISEA 107-2020 and AS/NZS 4602.1-2011.\n'), null],
  ['TeX 公式里的括号不检查', zh('损失 = $(\\text{实际空运费} - \\text{原定海运费}) \\times 比例$。'), null],
  ['已批准文档还写着草稿', (d) => putDoc(d, { status: 'approved', body: '# x\n\n> 草稿，待评审。\n' }), '[status-banner]']
];
function fullCopy() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'caselib-en-'));
  fs.cpSync(ROOT, dir, { recursive: true, filter: (src) => !/[\\/](\.git|node_modules)$/.test(src) });
  return dir;
}

let failed = 0;
for (const [name, mutate, expect] of styleChecks) {
  const dir = sandbox();
  mutate(dir);
  const r = runS(dir);
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : expect.startsWith('WARN:') ? (r.status === 0 && out.includes(expect.slice(5))) : (r.status === 1 && out.includes(expect));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
{
  // --fix 不改英寸符号和 TeX 公式
  const dir = sandbox();
  const line = '缝份由 1/4"加宽到 3/8"，损失 = $(\\text{空运费} - \\text{海运费}) \\times 比例$。';
  editMd(dir, (x) => x + `\n${line}\n`);
  runS(dir, '--fix');
  const ok = fs.readFileSync(path.join(dir, SAMPLE, 'case.md'), 'utf8').includes(line);
  console.log(`${ok ? 'PASS' : 'FAIL'}  自动修改不碰英寸符号和公式`);
  if (!ok) failed += 1;
  fs.rmSync(dir, { recursive: true, force: true });
}
{
  // --fix：注入所有可自动修改的问题，修改后应零错误
  const dir = sandbox();
  for (const [, mutate, expect] of styleChecks) if (expect && !/title-h1|id-prefix|status-banner/.test(expect)) mutate(dir);
  runS(dir, '--fix');
  const r = runS(dir);
  const ok = r.status === 0;
  console.log(`${ok ? 'PASS' : 'FAIL'}  文风自动修改后零错误`);
  if (!ok) { failed += 1; console.log((r.stdout + r.stderr).split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of enChecks) {
  const dir = fullCopy();
  mutate(dir);
  const r = spawnSync(process.execPath, [path.join(dir, 'scripts', 'check-en.mjs')], { cwd: dir, encoding: 'utf8' });
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : r.status === 1 && out.includes(expect);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of distChecks) {
  const dir = fullCopy();
  mutate(dir);
  const r = spawnSync(process.execPath, [path.join(dir, 'scripts', 'check-dist.mjs')], { cwd: dir, encoding: 'utf8' });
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
  const ok = expect === null ? r.status === 0 : r.status === 1 && out.includes(expect);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.includes('ERROR') || l.includes('错误')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of consistency) {
  const dir = sandbox();
  mutate(dir);
  const r = runC(dir);
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : expect.startsWith('WARN:') ? (r.status === 0 && out.includes(expect.slice(5))) : (r.status === 1 && out.includes(expect));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
for (const [name, mutate, expect] of cases) {
  const dir = sandbox();
  mutate(dir);
  const r = run(dir);
  const out = r.stdout + r.stderr;
  const ok = expect === null ? r.status === 0 : expect.startsWith('WARN:') ? (r.status === 0 && out.includes(expect.slice(5))) : (r.status === 1 && out.includes(expect));
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) { failed += 1; console.log(out.split('\n').filter((l) => l.startsWith('ERROR')).slice(0, 5).join('\n')); }
  fs.rmSync(dir, { recursive: true, force: true });
}
console.log(failed ? `\n${failed} 项自测失败` : '\n全部自测通过');
process.exit(failed ? 1 : 0);
