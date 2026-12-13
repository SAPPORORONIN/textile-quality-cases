// 缺陷图谱（REF-DEFECT-MAP）的共用逻辑：解析检测矩阵的表格、检查 registry/defect-map.json、按案例统计并生成中英文页面。
// 不读文件：调用方传入文本与数据，供 build、validate、check-en 共用。
// 案例数与排名只由各案例 case.json 的 failureModes 统计，不手工填写；检测方法只引用检测矩阵 REF-TEST-MATRIX 已有的行，不另写一套。

export const DM_ID = 'REF-DEFECT-MAP';
export const DM_FILE = 'registry/defect-map.json';
export const MATRIX_ID = 'REF-TEST-MATRIX';
export const DM_KINDS = ['product', 'process'];

// 检测矩阵的表格：按出现顺序返回每张表所在的二级标题和每行的前两列（第一列是项目，第二列是方法）。
export function parseMatrix(md) {
  const lines = String(md || '').replaceAll('\r\n', '\n').split('\n');
  const tables = [];
  let heading = '';
  const cells = (l) => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((x) => x.trim());
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^##\s/.test(l)) { heading = l.replace(/^##\s+/, '').trim(); continue; }
    if (l.trim().startsWith('|') && /^\s*\|\s*:?-{3,}/.test(lines[i + 1] || '')) {
      const rows = [];
      let j = i + 2;
      for (; j < lines.length && lines[j].trim().startsWith('|'); j++) {
        const c = cells(lines[j]);
        rows.push({ label: c[0] || '', method: c[1] || '' });
      }
      tables.push({ heading, section: heading.replace(/^(?:[一二三四五六七八九十]+、|\d+\.\s*)/, ''), rows });
      i = j - 1;
    }
  }
  return tables;
}

// 在中文矩阵里按第一列文字找行，返回 [表序号, 行序号] 的列表（正常情况恰好一个）。
export function findRow(tables, label) {
  const out = [];
  tables.forEach((t, ti) => t.rows.forEach((r, ri) => { if (r.label === label) out.push([ti, ri]); }));
  return out;
}

// 检查 registry/defect-map.json：每个失效模式恰好一条、kind 合法、引用的矩阵行存在且唯一、说明中英文都有。
// zhTables 为 null 时（如自测沙盒里没有检测矩阵）不查矩阵行；docIds 为 null 时不查说明里的文档链接。
export function checkDefectMap(dmap, failureModes, zhTables, docIds) {
  const probs = [];
  const entries = Array.isArray(dmap?.entries) ? dmap.entries : null;
  if (!entries) return ['缺少 entries 列表'];
  const seen = new Set();
  for (const e of entries) {
    const where = e?.id || '(无 id)';
    if (!e?.id || !(e.id in failureModes)) { probs.push(`${where}：不是分类表 failureModes 里的失效模式`); continue; }
    if (seen.has(e.id)) probs.push(`${e.id}：重复出现`);
    seen.add(e.id);
    for (const k of Object.keys(e)) if (!['id', 'kind', 'matrixRows', 'note'].includes(k)) probs.push(`${e.id}：未知字段 ${k}`);
    if (!DM_KINDS.includes(e.kind)) probs.push(`${e.id}：kind 应为 ${DM_KINDS.join(' 或 ')}`);
    if (!Array.isArray(e.matrixRows)) { probs.push(`${e.id}：matrixRows 应为列表（没有对应方法就留空）`); continue; }
    if (new Set(e.matrixRows).size !== e.matrixRows.length) probs.push(`${e.id}：matrixRows 有重复`);
    if (e.kind === 'process' && e.matrixRows.length) probs.push(`${e.id}：体系与过程问题不挂检测方法`);
    if (zhTables) for (const label of e.matrixRows) {
      const n = findRow(zhTables, label).length;
      if (n === 0) probs.push(`${e.id}：检测矩阵里找不到第一列为“${label}”的行`);
      else if (n > 1) probs.push(`${e.id}：检测矩阵里第一列为“${label}”的行不止一行，无法确定引用哪一行`);
    }
    if (e.note !== undefined) {
      if (!e.note || typeof e.note.zh !== 'string' || !e.note.zh.trim() || typeof e.note.en !== 'string' || !e.note.en.trim()) probs.push(`${e.id}：note 须同时有中文 zh 和英文 en`);
      else if (docIds) for (const t of [e.note.zh, e.note.en]) for (const m of t.matchAll(/\]\(doc:([A-Z0-9.-]+)\)/g)) if (!docIds.has(m[1])) probs.push(`${e.id}：note 链接的文档不存在 doc:${m[1]}`);
    }
  }
  for (const id of Object.keys(failureModes)) if (!seen.has(id)) probs.push(`${id}：分类表里的失效模式在缺陷图谱里没有条目`);
  return probs;
}

// 中英文检测矩阵的表格形状要一致（表数、每张表的行数），英文页面才能按位置取到同一行；
// 并逐行核对前两列（项目、方法）里的数字（标准编号、条款号、温度等）中英文相同，确认同一位置是同一行。
const numsOf = (r) => (`${r.label} ${r.method}`.match(/\d+(?:\.\d+)?/g) || []).join(' ');
export function checkMatrixParity(zhTables, enTables) {
  const a = zhTables.map((t) => t.rows.length).join(','), b = enTables.map((t) => t.rows.length).join(',');
  if (a !== b) return [`中英文检测矩阵的表格形状不一致（每张表的行数）：中文 ${a}；英文 ${b}`];
  const probs = [];
  zhTables.forEach((t, i) => t.rows.forEach((r, j) => {
    const e = enTables[i].rows[j];
    if (numsOf(r) !== numsOf(e)) probs.push(`中英文检测矩阵第 ${i + 1} 张表第 ${j + 1} 行（${r.label} / ${e.label}）项目和方法里的编号不一致：中文 ${numsOf(r) || '无'}；英文 ${numsOf(e) || '无'}`);
  }));
  return probs;
}

// 统计：未退役案例按失效模式计数。cases 为 [{ id, failureModes, retired }]。
export function countCases(cases) {
  const by = new Map();
  for (const c of cases) if (!c.retired) for (const f of c.failureModes || []) { if (!by.has(f)) by.set(f, []); by.get(f).push(c.id); }
  for (const list of by.values()) list.sort();
  return by;
}

// 排名：按案例数从多到少；案例数相同按分类表顺序，名次并列（1、2、2、4）。
export function rankEntries(entries, counts, order) {
  const sorted = [...entries].sort((x, y) => (counts.get(y.id)?.length || 0) - (counts.get(x.id)?.length || 0) || order.indexOf(x.id) - order.indexOf(y.id));
  let rank = 0, prev = null;
  return sorted.map((e, i) => { const n = counts.get(e.id)?.length || 0; if (n !== prev) { rank = i + 1; prev = n; } return { ...e, n, rank }; });
}

const T = {
  zh: {
    title: '缺陷图谱：失效模式、案例与检测方法',
    intro: (file, mx, gov) => `> 本页由构建脚本根据 \`${file}\`、各案例 \`case.json\` 的失效模式标签和[检测标准矩阵](doc:${mx})自动生成，不手工维护。案例数按标签统计：一个案例可以有多个失效模式，所以各行相加多于案例总数；已退役的案例不计。“检测方法”摘自检测矩阵对应行的方法一列，判定值、方法版本和试样要求以检测矩阵、标准注册表和客户手册为准。失效模式标签的维护规则见[分类体系与注册表维护](doc:${gov})。全部案例为示例案例。`,
    summary: (nModes, nCases, nProd, nProdMapped, nProc) => `共 ${nModes} 个失效模式，涉及 ${nCases} 个案例。产品与材料缺陷 ${nProd} 个，其中 ${nProdMapped} 个在检测矩阵中有对应方法；体系与过程问题 ${nProc} 个。`,
    h1: '## 一、产品与材料缺陷排名',
    h2: '## 二、体系与过程问题排名',
    h2note: '这些问题靠流程、数据和供应商管理发现与改进，不挂检测方法。',
    h3: '## 三、检测矩阵中没有对应方法的产品与材料缺陷',
    h3none: '产品与材料缺陷在检测矩阵中都有对应方法。',
    h4: '## 四、各失效模式的案例与检测方法',
    thProd: ['排名', '失效模式', '案例数', '检测矩阵中的项目'],
    thProc: ['排名', '失效模式', '案例数'],
    none: '无对应方法',
    sep: '、',
    caseLine: (n, links) => `- **案例（${n} 个）**：${links || '暂无'}`,
    methodHead: '- **检测方法**：',
    noMethod: '- **检测方法**：检测矩阵中没有对应的测试方法。',
    process: '- **检测方法**：体系与过程问题，不挂检测方法。',
    note: (t) => `- **说明**：${t}`,
    gapItem: (name, n) => `- ${name}（${n} 个案例）`,
    mode: (name, id) => `${name}（${id}）`,
    related: (mx, gov) => ['## 相关文档', '', `- [检测标准矩阵](doc:${mx})：各检测项目的方法要点和常见参考值`, `- [分类体系与注册表维护](doc:${gov})：失效模式标签的维护规则`]
  },
  en: {
    title: 'Defect Map: Failure Modes, Cases and Test Methods',
    intro: (file, mx, gov) => `> This page is generated by the build script from \`${file}\`, the failure-mode tags in each case's \`case.json\` and the [Test Methods Quick Reference](doc:${mx}); it is not maintained by hand. Case counts are by tag: one case can carry several failure modes, so the rows add up to more than the number of cases; retired cases are not counted. "Test methods" quotes the method column of the matching test-matrix row; acceptance values, method editions and specimen requirements follow the test matrix, the standards registry and the customer manual. Maintenance rules for failure-mode tags are in [Taxonomy and Registries](doc:${gov}). All cases are illustrative.`,
    summary: (nModes, nCases, nProd, nProdMapped, nProc) => `${nModes} failure modes across ${nCases} cases. ${nProd} are product and material defects, ${nProdMapped} of which have a matching method in the test matrix; ${nProc} are system and process issues.`,
    h1: '## 1. Product and material defects, ranked',
    h2: '## 2. System and process issues, ranked',
    h2note: 'These issues are found and improved through processes, data and supplier management; no test method is attached.',
    h3: '## 3. Product and material defects with no matching method in the test matrix',
    h3none: 'Every product and material defect has a matching method in the test matrix.',
    h4: '## 4. Cases and test methods by failure mode',
    thProd: ['Rank', 'Failure mode', 'Cases', 'Test-matrix rows'],
    thProc: ['Rank', 'Failure mode', 'Cases'],
    none: 'No matching method',
    sep: '; ',
    caseLine: (n, links) => `- **Cases (${n})**: ${links || 'None yet'}`,
    methodHead: '- **Test methods**:',
    noMethod: '- **Test methods**: the test matrix has no matching test method.',
    process: '- **Test methods**: a system and process issue; no test method is attached.',
    note: (t) => `- **Note**: ${t}`,
    gapItem: (name, n) => `- ${name} (${n} ${n === 1 ? 'case' : 'cases'})`,
    mode: (name, id) => `${name} (${id})`,
    related: (mx, gov) => ['## Related documents', '', `- [Test Methods Quick Reference](doc:${mx}): method essentials and common reference values for each test`, `- [Taxonomy and Registries](doc:${gov}): maintenance rules for failure-mode tags`]
  }
};

// 生成页面。labels：失效模式 ID → 该语言名称；cases：[{ id, title, failureModes, retired }]（title 为该语言标题）；
// zhTables：中文检测矩阵（按第一列文字定位行）；langTables：该语言的检测矩阵（按同一位置取行的文字）。
export function buildDefectMapDoc(lang, { dmap, order, labels, cases, zhTables, langTables }) {
  const X = T[lang];
  const counts = countCases(cases);
  const titleOf = new Map(cases.map((c) => [c.id, c.title]));
  // 两组各自排名
  const prod = rankEntries(dmap.entries.filter((e) => e.kind === 'product'), counts, order);
  const proc = rankEntries(dmap.entries.filter((e) => e.kind === 'process'), counts, order);
  const ranked = [...prod, ...proc];
  const name = (e) => X.mode(labels[e.id] || e.id, e.id);
  const rowOf = (label) => { const [p] = findRow(zhTables, label); if (!p) return null; const t = langTables[p[0]]; const r = t && t.rows[p[1]]; return r ? { ...r, section: t.section } : null; };
  const rowLabels = (e) => e.matrixRows.map((l) => rowOf(l)?.label || l).join(X.sep);
  const nCases = new Set([...counts.values()].flat()).size;
  const lines = [`# ${X.title}`, '', X.intro(DM_FILE, MATRIX_ID, 'GOV-09'), '', X.summary(ranked.length, nCases, prod.length, prod.filter((e) => e.matrixRows.length).length, proc.length), ''];
  const table = (th, rows) => [`| ${th.join(' | ')} |`, `| ${th.map((h, i) => (i === 0 || i === 2 ? ':---:' : ':---')).join(' | ')} |`, ...rows.map((r) => `| ${r.join(' | ')} |`), ''];
  lines.push(X.h1, '', ...table(X.thProd, prod.map((e) => [e.rank, name(e), e.n, e.matrixRows.length ? rowLabels(e) : X.none])));
  lines.push(X.h2, '', X.h2note, '', ...table(X.thProc, proc.map((e) => [e.rank, name(e), e.n])));
  const gaps = prod.filter((e) => !e.matrixRows.length);
  lines.push(X.h3, '', ...(gaps.length ? gaps.map((e) => X.gapItem(labels[e.id] || e.id, e.n)) : [X.h3none]), '');
  lines.push(X.h4, '');
  for (const e of [...prod, ...proc]) {
    lines.push(`### ${name(e)}`, '');
    const ids = counts.get(e.id) || [];
    lines.push(X.caseLine(ids.length, ids.map((id) => `[${id} ${titleOf.get(id) || ''}](case:${id})`).join(X.sep)));
    if (e.kind === 'process') lines.push(X.process);
    else if (!e.matrixRows.length) lines.push(X.noMethod);
    else {
      lines.push(X.methodHead);
      for (const l of e.matrixRows) { const r = rowOf(l); lines.push(r ? `  - ${r.label}：${r.method}`.replace('：', lang === 'zh' ? '：' : ': ') : `  - ${l}`); }
    }
    if (e.note) lines.push(X.note(e.note[lang]));
    lines.push('');
  }
  lines.push(...X.related(MATRIX_ID, 'GOV-09'));
  return { title: X.title, content: lines.join('\n') + '\n' };
}
