// 面试层的共用解析：题库（INT-QA-BANK）的模块与题目、讲稿“适用问题”表、题目→案例对照表（INT-QUESTION-MAP）的生成与检查。
// 不读文件：调用方传入文本与数据，供 build、validate、check-en 共用。
import { extractNumbers } from './lib.mjs';

export const QA_ID = 'INT-QA-BANK';
export const MAP_ID = 'INT-QUESTION-MAP';
export const MAP_FILE = 'registry/interview-map.json';

// 每类题目的固定结构标记（按顺序出现）。Q 为题库题、B 为行为题、P 为本人经历题（框架加可选的示例答案，见 OWN_EXAMPLE）。
export const MARKERS = {
  zh: {
    case: ['**30 秒版**', '**2 分钟版（STAR）**', '**常见追问**', '**对应案例**'],
    own: ['**面试官想听什么**', '**答题框架**', '**准备素材**', '**避坑**']
  },
  en: {
    case: ['**30-second version**', '**2-minute version (STAR)**', '**Common follow-ups**', '**Matching cases**'],
    own: ['**What the interviewer listens for**', '**Answer framework**', '**What to prepare**', '**Pitfalls**']
  }
};
export const kindOf = (id) => (id.startsWith('P') ? 'own' : 'case');

// 本人经历题在框架之后可以附一份标明“示例”的参考答案（虚构，细节借用示例案例）。
// 有 30 秒版时按 30 秒版、2 分钟版、常见追问、替换提示、对应案例的顺序写；反问题没有故事，按示例提问、替换提示写。
export const OWN_EXAMPLE = {
  zh: { start: '**示例答案**', note: '> 虚构示例', short: '**30 秒版（示例）**', long: '**2 分钟版（示例）**', followups: '**常见追问**', replace: '**替换提示**', cases: '**对应案例**', questions: '**示例提问**', tag: '（示例）', ownFigure: '示例数字' },
  en: { start: '**Example answer**', note: '> Fictional example', short: '**30-second version (example)**', long: '**2-minute version (example)**', followups: '**Common follow-ups**', replace: '**What to replace**', cases: '**Matching cases**', questions: '**Example questions**', tag: '(Example)', ownFigure: 'example figure' }
};

function checkOwnExample(body, lang, frameEnd) {
  const X = OWN_EXAMPLE[lang];
  const probs = [];
  const ex = body.indexOf(X.start);
  const frame = ex < 0 ? body : body.slice(0, ex);
  if (/\]\(case:/.test(frame)) probs.push('本人经历题的答题框架部分不能链接案例，案例只能写在示例答案里');
  if (ex < 0) return probs;
  if (ex < frameEnd) probs.push('示例答案应放在答题框架之后');
  const tail = body.slice(ex);
  const note = tail.split('\n').slice(1).find((l) => l.trim()) || '';
  if (!note.startsWith(X.note)) probs.push(`示例答案的第一行要以“${X.note.slice(2)}”说明是虚构的（GOV-08）`);
  const seq = tail.includes(X.short) ? [X.short, X.long, X.followups, X.replace, X.cases] : [X.questions, X.replace];
  let pos = -1;
  const at = {};
  for (const m of seq) {
    const i = tail.indexOf(m, pos + 1);
    if (i < 0) { probs.push(`示例答案缺少固定结构「${m.replaceAll('*', '')}」或顺序不对`); continue; }
    at[m] = i;
    pos = i;
  }
  if (at[X.short] !== undefined) {
    const quote = tail.slice(at[X.short]).split('\n').slice(1).find((l) => l.trim()) || '';
    if (!quote.includes(X.tag)) probs.push(`示例答案的 30 秒版要以“${X.tag}”标明是示例`);
  }
  if (at[X.followups] !== undefined && at[X.replace] > at[X.followups]) {
    const n = tail.slice(at[X.followups], at[X.replace]).split('\n').filter((l) => /^\d+\.\s/.test(l)).length;
    if (n < 2 || n > 3) probs.push(`示例答案的常见追问应为 2–3 条，现有 ${n} 条`);
  }
  if (at[X.replace] !== undefined) {
    const end = at[X.cases] !== undefined ? at[X.cases] : tail.length;
    if (!tail.slice(at[X.replace], end).split('\n').some((l) => /^-\s/.test(l))) probs.push('替换提示至少要列一条');
  }
  if (at[X.cases] !== undefined && !/\]\(case:[A-Z]+-\d{3}\)/.test(tail.slice(at[X.cases]).split('\n')[0])) probs.push('示例答案的对应案例至少链接一个案例');
  return probs;
}

// 示例答案的数字：有 30 秒版的示例答案，从“示例答案”到“替换提示”之前出现的数字，都要能在示例答案链接的案例里找到。
// 口径同 STAR 讲稿“只引用本案已有数字”（validate checkStar）：按完整数字匹配，允许按显示精度舍入，10 以内的整数不查。
// 案例里没有、示例自己加的数字，要在替换提示里写在含“示例数字”（英文 example figure）的那一条，这一条里的数字不再报。
// 不查的部分：结构标记行（如“30 秒版”）、题号引用（Q10、B3）。英文 million、thousand 按倍数换算（“6 million”按 6,000,000 核对，不再当作 10 以内的整数跳过）。
// caseText(id) 返回该案例可核对的全部文本（叙述加结构化字段），案例不存在时返回 null。
export function checkOwnExampleNumbers(body, lang, caseText) {
  const X = OWN_EXAMPLE[lang];
  const ex = body.indexOf(X.start);
  if (ex < 0) return [];
  const tail = body.slice(ex);
  const r = tail.indexOf(X.replace);
  if (!tail.includes(X.short) || r < 0) return [];
  const cited = [...new Set([...tail.matchAll(/\]\(case:([A-Z]+-\d{3})\)/g)].map((m) => m[1]))];
  if (!cited.length) return [];
  const probs = [];
  const known = [];
  for (const id of cited) {
    const t = caseText(id);
    if (t == null) { probs.push(`示例答案引用的案例 ${id} 找不到，无法核对数字`); continue; }
    known.push(...extractNumbers(t).map((x) => x.value));
  }
  const replace = tail.slice(r).split(X.cases)[0];
  const lower = X.ownFigure.toLowerCase();
  const declared = replace.split('\n').filter((l) => l.toLowerCase().includes(lower)).flatMap((l) => extractNumbers(l).map((x) => x.value));
  const text = tail.slice(0, r).split('\n').filter((l) => !/^\*\*[^*]+\*\*\s*$/.test(l.trim())).join('\n').replace(/\b[QBP]\d{1,2}\b/g, ' ');
  const missing = new Set();
  for (const x of extractNumbers(text)) {
    if (x.small) continue;
    const ok = (v) => Math.abs(v - x.value) <= x.tol + 1e-9;
    if (!known.some(ok) && !declared.some(ok)) missing.add(x.text);
  }
  if (missing.size) probs.push(`示例答案的数字在所引案例（${cited.join('、')}）中找不到：${[...missing].join('、')}；换成案例里的数字，或在替换提示里写明是“${X.ownFigure}”`);
  return probs;
}

// 题库：## 开头为模块，### Q1: / ### B1: / ### P1: 开头为题目
export function parseQaBank(md) {
  const groups = [];
  const items = [];
  let cur = null;
  for (const line of String(md || '').replaceAll('\r\n', '\n').split('\n')) {
    const g = line.match(/^##\s+(.+?)\s*$/);
    if (g && !line.startsWith('###')) { groups.push({ title: g[1], items: [] }); cur = null; continue; }
    const q = line.match(/^###\s+([QBP]\d+)[:：]\s*(.+?)\s*$/);
    if (q) {
      cur = { id: q[1], title: q[2], body: [] };
      items.push(cur);
      if (groups.length) groups[groups.length - 1].items.push(cur);
      continue;
    }
    if (/^#{1,3}\s/.test(line)) { cur = null; continue; }
    if (cur) cur.body.push(line);
  }
  for (const it of items) it.body = it.body.join('\n');
  return { groups: groups.filter((x) => x.items.length), items };
}

// 讲稿“适用问题”表（中文 ## 一、适用问题；英文 ## 1. Questions this answers）：返回每行第一列的问法（带引号原样）
export function starQuestions(content) {
  const lines = String(content || '').replaceAll('\r\n', '\n').split('\n');
  const start = lines.findIndex((l) => /^##\s/.test(l) && (l.includes('适用问题') || /Questions this answers/i.test(l)));
  if (start < 0) return [];
  const out = [];
  for (let k = start + 1; k < lines.length && !/^##\s/.test(lines[k]); k++) {
    const m = lines[k].match(/^\|\s*([“"].*?[”"])\s*\|/);
    if (m) out.push(m[1]);
  }
  return out;
}

// 题目正文的结构检查；返回问题清单（字符串），中英文共用
// caseText 可选：传入时，本人经历题的示例答案还要核对数字（见 checkOwnExampleNumbers）
export function checkItemStructure(item, lang, mapCases, caseText) {
  const probs = [];
  const kind = kindOf(item.id);
  const marks = MARKERS[lang][kind];
  let pos = -1;
  for (const m of marks) {
    const i = item.body.indexOf(m, pos + 1);
    if (i < 0) { probs.push(`缺少固定结构「${m.replaceAll('*', '')}」或顺序不对`); continue; }
    pos = i;
  }
  if (kind === 'own') return probs.concat(checkOwnExample(item.body, lang, pos), caseText ? checkOwnExampleNumbers(item.body, lang, caseText) : []);
  // 2 分钟版标题行里“以 X 练习”的案例必须是对照表的第一个案例
  const sm = item.body.indexOf(marks[1]);
  if (sm >= 0 && mapCases && mapCases.length) {
    const practice = (item.body.slice(sm).split('\n')[0].match(/\]\(case:([A-Z]+-\d{3})\)/) || [])[1];
    if (practice !== mapCases[0][0]) probs.push(`2 分钟版的练习案例（${practice || '无'}）应是 ${MAP_FILE} 的第一个案例（${mapCases[0][0]}）`);
  }
  const fu = item.body.indexOf(marks[2]), mc = item.body.indexOf(marks[3]);
  if (fu >= 0 && mc > fu) {
    const n = item.body.slice(fu, mc).split('\n').filter((l) => /^\d+\.\s/.test(l)).length;
    if (n < 2 || n > 3) probs.push(`常见追问应为 2–3 条，现有 ${n} 条`);
  }
  if (mc >= 0 && mapCases) {
    const line = item.body.slice(mc).split('\n')[0];
    const got = [...line.matchAll(/\]\(case:([A-Z]+-\d{3})\)/g)].map((m) => m[1]);
    const want = mapCases.map((x) => x[0]);
    if (got.join(',') !== want.join(',')) probs.push(`对应案例（${got.join('、') || '无'}）与 ${MAP_FILE} 不一致（${want.join('、')}）`);
  }
  return probs;
}

// 对照表数据本身与题库、讲稿的一致性；cases 为 Map(id → { title, retired, questions: [...] })
export function checkMap(map, qaItems, cases) {
  const probs = [];
  const entries = map.entries || [];
  const ids = entries.map((e) => e.id);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) probs.push(`题号重复：${[...new Set(dup)].join('、')}`);
  const qa = qaItems.map((x) => x.id);
  if (qa.join(',') !== ids.join(',')) probs.push(`题号与题库不一致：题库 ${qa.join(',')}；对照表 ${ids.join(',')}`);
  for (const e of entries) {
    const list = e.cases || [];
    if (kindOf(e.id) === 'own') { if (list.length) probs.push(`${e.id} 是本人经历题，不能配案例（示例答案引用的案例只写在题库里）`); continue; }
    if (list.length < 2 || list.length > 3) probs.push(`${e.id} 需要 2–3 个案例，现有 ${list.length} 个`);
    for (const [cid, qi] of list) {
      const c = cases.get(cid);
      if (!c) { probs.push(`${e.id} 的案例 ${cid} 不存在或没有讲稿`); continue; }
      if (c.retired) probs.push(`${e.id} 的案例 ${cid} 已退役`);
      if (!Number.isInteger(qi) || qi < 1 || qi > c.questions.length) probs.push(`${e.id} 的案例 ${cid} 讲稿问法序号 ${qi} 超出范围（共 ${c.questions.length} 条）`);
    }
  }
  return probs;
}

const TEXT = {
  zh: {
    title: '面试题目与案例对照表',
    intro: (qa, gov) => `> 本页由构建脚本根据 \`${MAP_FILE}\`、[面试题库](doc:${qa}) 的题目和各案例讲稿的“适用问题”表自动生成，不手工维护。每道题列出 2–3 个最合适的案例，第一个是题库里 2 分钟版用的练习案例；“讲稿里的问法”是该讲稿适用问题表里最贴近这道题的一行。示例案例只用来练结构和数字口径，面试时按 [面试使用规范](doc:${gov}) 换成你自己的经历。`,
    head: '| 题目 | 案例 | 讲稿 | 讲稿里的问法 |',
    script: '讲稿',
    own: '用你本人的经历回答；题库给答题框架和标明“示例”的参考答案',
    count: (q, b, p, n) => `共 ${q + b + p} 题：题库题 ${q} 道、行为题 ${b} 道、本人经历题 ${p} 道；涉及 ${n} 个案例。`
  },
  en: {
    title: 'Interview Question-to-Case Map',
    intro: (qa, gov) => `> This page is generated by the build script from \`${MAP_FILE}\`, the questions in the [Interview Question Bank](doc:${qa}) and the "Questions this answers" table in each case's script; it is not maintained by hand. Each question lists the 2–3 best-fitting cases; the first is the practice case used for the 2-minute version in the question bank. "How the script asks it" is the row of that script's question table that fits the question best. Illustrative cases are only for practising structure and how figures are stated; in an interview, replace them with your own experience, as the [Interview Use Policy](doc:${gov}) requires.`,
    head: '| Question | Case | Script | How the script asks it |',
    script: 'Script',
    own: 'Answer with your own experience; the question bank gives a framework and a reference answer marked as an example',
    count: (q, b, p, n) => `${q + b + p} questions: ${q} bank questions, ${b} behavioural questions and ${p} own-experience questions, drawing on ${n} cases.`
  }
};

// 生成对照表 Markdown。qa 为该语言题库的 parseQaBank 结果；cases 为 Map(id → { title, questions })
export function buildMapDoc(lang, map, qa, cases) {
  const T = TEXT[lang];
  const byId = new Map((map.entries || []).map((e) => [e.id, e]));
  const cell = (s) => String(s).replaceAll('|', '\\|');
  const all = qa.items.map((x) => x.id);
  const used = new Set((map.entries || []).flatMap((e) => (e.cases || []).map((c) => c[0])));
  const lines = [`# ${T.title}`, '', T.intro(QA_ID, 'GOV-08'), '', T.count(all.filter((x) => x[0] === 'Q').length, all.filter((x) => x[0] === 'B').length, all.filter((x) => x[0] === 'P').length, used.size), ''];
  for (const g of qa.groups) {
    lines.push(`## ${g.title}`, '', T.head, '| :--- | :--- | :--- | :--- |');
    for (const it of g.items) {
      const q = `**${it.id}** ${cell(it.title)}`;
      const list = (byId.get(it.id) || {}).cases || [];
      if (!list.length) { lines.push(`| ${q} | — | — | ${T.own} |`); continue; }
      list.forEach(([cid, qi], k) => {
        const c = cases.get(cid) || { title: '', questions: [] };
        lines.push(`| ${k ? '' : q} | [${cid} ${cell(c.title)}](case:${cid}) | [${T.script}](star:${cid}) | ${cell(c.questions[qi - 1] || '—')} |`);
      });
    }
    lines.push('');
  }
  return { title: T.title, content: lines.join('\n') + '\n' };
}
