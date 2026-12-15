// 工厂表单（forms/，docType form）的检查：
// 1. 审核评分表 FORM-AUDIT 的控制点行与 SOP 目录 SOP-BASE-02 逐行一致（编号、顺序、名称含红线标记），
//    “必查”栏的 ✓ 恰好是红线项加上 SOP-BASE-00 写明的首次评估必查项，汇总表覆盖目录里的每份 SOP 和三条原则；
// 2. 送测申请单 FORM-TEST-REQ 里用反引号写的注册表编号必须是有效、已核实的标准，或现行有效的法规，并链接检测矩阵。
// 中文由 validate.mjs 调用，英文由 check-en.mjs 调用。
export const AUDIT_ID = 'FORM-AUDIT';
export const CATALOG_ID = 'SOP-BASE-02';
export const OVERVIEW_ID = 'SOP-BASE-00';
export const TESTREQ_ID = 'FORM-TEST-REQ';
export const MATRIX_DOC = 'REF-TEST-MATRIX';
export const MUST = '✓';

const cells = (line) => line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());
const POINT = /^\| (F-\d\d\.\d+|P-\d) \|/;
const SOP_ROW = /^\| (F-\d\d|P) \|/;
const RED = /^(【红线】|\[Red line\] )/;

// SOP 目录里的控制点（含 P-1 至 P-3），按出现顺序
export function catalogPoints(md) {
  return String(md || '').split('\n').filter((l) => POINT.test(l)).map((l) => { const c = cells(l); return { id: c[0], name: c[1], red: RED.test(c[1]) }; });
}
// SOP 目录总表里的 SOP 编号（F-xx），按出现顺序
export function catalogSops(md) {
  return [...new Set(String(md || '').split('\n').filter((l) => /^\| F-\d\d \|/.test(l)).map((l) => cells(l)[0]))];
}
// SOP-BASE-00 写明的首次评估必查项（红线项之外的部分）：取含“首次评估必查 / Must-check at a first assessment”那一行里的编号
export function mustCheckExtra(md) {
  const line = String(md || '').split('\n').find((l) => /首次评估必查|Must-check at a first assessment/.test(l));
  if (!line) return null;
  const ids = [...line.matchAll(/F-\d\d\.\d+/g)].map((m) => m[0]);
  if (/P-1\s*(至|to)\s*P-3/.test(line)) ids.unshift('P-1', 'P-2', 'P-3');
  return [...new Set(ids)];
}

export function auditRows(md) {
  return String(md || '').split('\n').filter((l) => POINT.test(l)).map((l) => { const c = cells(l); return { id: c[0], name: c[1], must: c[2] }; });
}
export function auditSummary(md) {
  return String(md || '').split('\n').filter((l) => SOP_ROW.test(l)).map((l) => cells(l)[0]);
}

// 返回问题列表（字符串）
export function checkAudit(auditMd, catalogMd, overviewMd) {
  const out = [];
  const pts = catalogPoints(catalogMd);
  const rows = auditRows(auditMd);
  if (!pts.length) return [`${CATALOG_ID} 里没有读到控制点表`];
  const a = pts.map((p) => p.id).join(','), b = rows.map((r) => r.id).join(',');
  if (a !== b) {
    const miss = pts.filter((p) => !rows.some((r) => r.id === p.id)).map((p) => p.id);
    const extra = rows.filter((r) => !pts.some((p) => p.id === r.id)).map((r) => r.id);
    out.push(`控制点行与 ${CATALOG_ID} 不一致：${miss.length ? `缺少 ${miss.join(' ')}；` : ''}${extra.length ? `多出 ${extra.join(' ')}；` : ''}${!miss.length && !extra.length ? '顺序不同' : ''}`.replace(/；$/, ''));
  }
  const byId = new Map(pts.map((p) => [p.id, p]));
  const extra = mustCheckExtra(overviewMd);
  if (extra === null && overviewMd) out.push(`${OVERVIEW_ID} 里找不到首次评估必查的说明`);
  const must = new Set([...pts.filter((p) => p.red).map((p) => p.id), ...(extra || [])]);
  for (const r of rows) {
    const p = byId.get(r.id);
    if (p && p.name !== r.name) out.push(`${r.id}：控制点名称应与 ${CATALOG_ID} 一致：「${p.name}」，现为「${r.name}」`);
    if (r.must !== MUST && r.must !== '') out.push(`${r.id}：必查栏只能写 ${MUST} 或留空`);
    if (p && must.has(r.id) && r.must !== MUST) out.push(`${r.id}：${p.red ? '红线项' : '首次评估必查项'}的必查栏要写 ${MUST}`);
    if (p && !must.has(r.id) && r.must === MUST) out.push(`${r.id}：不是红线项，也不在 ${OVERVIEW_ID} 的首次评估必查清单里，必查栏不写 ${MUST}`);
  }
  const want = [...catalogSops(catalogMd), 'P'].sort().join(',');
  const have = [...new Set(auditSummary(auditMd))].sort().join(',');
  if (want !== have) out.push(`汇总表应逐行列出 ${CATALOG_ID} 的全部 SOP（F-xx）和三条原则（P）`);
  return out;
}

// 送测申请单：反引号里的注册表编号
export function registryIds(md) {
  return [...new Set([...String(md || '').matchAll(/`([A-Z][A-Z0-9]*(?:-[A-Z0-9.]+)+)`/g)].map((m) => m[1]))];
}
export function checkTestReq(md, standards, regulations) {
  const out = [];
  const ids = registryIds(md);
  if (!ids.length) out.push('没有用反引号写出任何注册表编号');
  for (const id of ids) {
    const s = standards[id], r = regulations[id];
    if (s) {
      if (s.status !== 'active') out.push(`${id} 不是有效标准（${s.status}）`);
      else if (!s.verifiedAt) out.push(`${id} 尚未核实，不能写进送测申请单`);
      else if (s.kind === 'terminology') out.push(`${id} 是术语标准，不能当测试方法`);
    } else if (r) {
      if (r.status !== 'in-force') out.push(`${id} 不是现行有效的法规（${r.status}）`);
    } else out.push(`${id} 不在标准或法规注册表中`);
  }
  if (!new RegExp(`\\]\\(doc:${MATRIX_DOC}\\)`).test(md)) out.push(`要链接检测矩阵 ${MATRIX_DOC}`);
  return out;
}
