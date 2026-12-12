// 一致性检查：同一案例的不同部分（叙述正文、叙述末尾的简版 STAR、case.json、英文版）之间的数字与责任分担是否对得上。
// 用法：node scripts/check-consistency.mjs [--strict] [案例ID ...]   不带案例 ID 时检查全部案例。
// 默认只报警告（存量案例还有待修的不一致，见季度复盘）；--strict 时按错误处理，新写或刚修好的案例用 --strict 验收。
// 检查项：
//  1. 简版 STAR 中的数字必须在正文或 case.json 中出现（简版是摘要，不得引入新事实）
//  2. 台账每一项金额与合计必须在正文中出现（不算简版 STAR）
//  3. 处置数量必须在正文中出现（不算简版 STAR）
//  4. 台账承担方里的百分比必须在正文中出现；简版 STAR 提到“承担/分担”时必须带上这些百分比
//  5. 中英台账逐项金额一致、条目数一致；承担方的百分比一致
//  6. 正文引用的 16 CFR 条款都在 case.json 的 regulations / historicalRegulations 里登记（按注册表条目的 citation 与 requirements 中出现的条款；只说明不适用、只对某类触发或“若受约束”的句子不算引用）
//  7. 疑似真实品牌或商标（editorial-rules.json 的 brandReview，中文与英文叙述都查）
import { loadRegistries, loadCases, extractNumbers } from './lib.mjs';

const strict = process.argv.includes('--strict');
const ids = process.argv.slice(2).filter((a) => a !== '--strict');
const reg = loadRegistries();
const all = loadCases().filter((c) => c.facts);
const cases = ids.length ? all.filter((c) => ids.includes(c.facts.id)) : all;
const errors = [];
const warnings = [];
const report = (id, msg) => (strict ? errors : warnings).push(`${id}: ${msg}`);
for (const id of ids) if (!all.some((c) => c.facts.id === id)) errors.push(`${id}: 案例不存在`);

// 叙述按“## …STAR…”标题切成正文与简版 STAR 两部分
function splitStar(md) {
  const lines = md.split('\n');
  const i = lines.findIndex((l) => /^##\s/.test(l) && /STAR/i.test(l));
  if (i < 0) return { body: md, star: '' };
  const j = lines.findIndex((l, k) => k > i && /^##\s/.test(l));
  return { body: [...lines.slice(0, i), ...(j < 0 ? [] : lines.slice(j))].join('\n'), star: lines.slice(i + 1, j < 0 ? undefined : j).join('\n') };
}
const values = (text) => extractNumbers(text).map((x) => x.value);
const has = (pool, v, tol = 0) => pool.some((x) => Math.abs(x - v) <= Math.max(tol, Math.abs(v) * 0.005) + 1e-9);
const pcts = (s) => [...String(s || '').matchAll(/(\d+(?:\.\d+)?)\s*%/g)].map((m) => parseFloat(m[1])).sort((a, b) => a - b);
// 承担比例：去掉引号里的规格原文（如“100% 精梳长绒棉”），那不是承担比例
const allocPcts = (s) => pcts(String(s || '').replace(/“[^”]*”|"[^"]*"|(^|[\s(])'[^']*'/g, '$1'));
const cfr = (s) => [...String(s || '').matchAll(/16\s*CFR\s*(?:Part\s*)?(\d{3,4})/g)].map((m) => m[1]);

const brands = reg.editorial.brandReview?.names || [];
for (const c of cases) {
  const f = c.facts, id = f.id;
  const { body, star } = splitStar(c.narrative);
  const bodyNums = values(body);
  const known = values(body + '\n' + JSON.stringify({ ...f, summary: undefined }));

  // 1. 简版 STAR 不引入新数字
  if (star) {
    const miss = new Set();
    for (const x of extractNumbers(star)) if (!x.small && !has(known, x.value, x.tol)) miss.add(x.text);
    if (miss.size) report(id, `case.md 简版 STAR 中的数字在正文和 case.json 中找不到：${[...miss].join('、')}`);
  }
  // 2. 台账金额在正文中出现
  if (f.ledger) {
    const miss = (f.ledger.items || []).filter(([, v]) => !has(bodyNums, v)).map(([k, v]) => `${k} ${v}`);
    if (miss.length) report(id, `台账金额在正文中找不到：${miss.join('；')}`);
    if (f.ledger.totalUsd && !has(bodyNums, f.ledger.totalUsd)) report(id, `台账合计 ${f.ledger.totalUsd} 在正文中找不到`);
  }
  // 3. 处置数量在正文中出现
  for (const d of f.disposition || []) if (typeof d.quantity === 'number' && (d.quantity > 10 || !Number.isInteger(d.quantity))) {
    if (!has(bodyNums, d.quantity)) report(id, `处置「${d.scope}」数量 ${d.quantity}${d.unit || ''} 在正文中找不到`);
  }
  // 4. 承担比例
  const allocP = allocPcts(f.ledger?.allocation);
  if (allocP.length) {
    const missP = allocP.filter((p) => !has(values(body), p));
    if (missP.length) report(id, `台账承担方的比例 ${missP.join('%、')}% 在正文中找不到`);
    for (const [label, text] of [['case.md 简版 STAR', star], ['star.md', c.star?.content || '']]) {
      if (!/承担|分担/.test(text)) continue;
      const sp = pcts(text);
      if (!allocP.every((p) => sp.includes(p))) report(id, `${label} 提到承担或分担，但没有写出台账的比例 ${allocP.join('% / ')}%`);
    }
  }
  // 5. 中英台账
  const el = c.en?.facts?.ledger;
  if (f.ledger && el) {
    const zi = f.ledger.items || [], ei = el.items || [];
    if (zi.length !== ei.length) report(id, `中英台账条目数不同：${zi.length} / ${ei.length}`);
    zi.forEach(([, v], k) => { if (ei[k] && ei[k][1] !== v) report(id, `中英台账第 ${k + 1} 项金额不同：${v} / ${ei[k][1]}`); });
    if (el.totalUsd !== undefined && el.totalUsd !== f.ledger.totalUsd) report(id, `中英台账合计不同：${f.ledger.totalUsd} / ${el.totalUsd}`);
    if (allocP.join() !== allocPcts(el.allocation).join()) report(id, `中英台账承担比例不同：[${allocP}] / [${allocPcts(el.allocation)}]`);
  }
  // 6. 16 CFR 引用已登记
  const registered = new Set([...(f.regulations || []), ...(f.historicalRegulations || [])].flatMap((r) => cfr([reg.regulations[r]?.citation, ...(reg.regulations[r]?.requirements || [])].join(' '))));
  // 只说明“不适用 / 只对某类触发 / 若受约束”的句子不算引用
  const citing = body.split(/[。；\n]/).filter((x) => !/不适用|不在.{0,12}范围|只对|若受|不触发|不属于/.test(x)).join('\n');
  const cited = [...new Set(cfr(citing))].filter((p) => !registered.has(p));
  if (cited.length) report(id, `正文引用的 16 CFR ${cited.join('、')} 没有登记在 case.json 的 regulations 中`);
  // 7. 疑似品牌
  for (const name of brands) {
    const re = new RegExp(`(^|[^A-Za-z])${name.replace(/[.*+?^${}()|[\]\\']/g, '\\$&')}([^A-Za-z]|$)`);
    for (const [label, text] of [['case.md', c.narrative], ['case.en.md', c.en?.narrative || ''], ['star.md', c.star?.content || '']]) {
      if (re.test(text)) report(id, `${label} 出现疑似真实品牌或商标「${name}」：${reg.editorial.brandReview.reason}`);
    }
  }
}

for (const x of warnings) console.log('WARN  ' + x);
for (const x of errors) console.log('ERROR ' + x);
console.log(`\n一致性检查：${cases.length} 个案例，${errors.length} 个错误，${warnings.length} 个警告${strict ? '（--strict）' : ''}`);
process.exit(errors.length ? 1 : 0);
