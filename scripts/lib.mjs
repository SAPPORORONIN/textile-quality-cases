import fs from 'node:fs';
import path from 'node:path';

export const ROOT = process.cwd();
export const DOC_DIRS = ['governance', 'playbooks', 'sops', 'references', 'frameworks', 'interview', 'templates', 'forms'];
export const DOC_TYPES = ['governance', 'playbook', 'sop', 'reference', 'framework', 'interview', 'template', 'form'];

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const rel = (abs) => path.relative(ROOT, abs).replaceAll(path.sep, '/');

export function loadRegistries() {
  return {
    taxonomy: readJson('registry/taxonomy.json'),
    standards: readJson('registry/standards.json').standards,
    regulations: readJson('registry/regulations.json').regulations,
    regulationPolicy: readJson('registry/regulations.json').reviewPolicy,
    metrics: readJson('registry/metrics.json').metrics,
    editorial: readJson('registry/editorial-rules.json'),
    caseSchema: readJson('registry/case-schema.json')
  };
}

export function parseFrontmatter(text, file) {
  const body = text.replaceAll('\r\n', '\n');
  if (!body.startsWith('---\n')) throw new Error(`Missing front matter: ${file}`);
  const end = body.indexOf('\n---\n', 4);
  if (end < 0) throw new Error(`Unclosed front matter: ${file}`);
  const meta = {};
  for (const line of body.slice(4, end).split('\n')) {
    if (!line.trim()) continue;
    const i = line.indexOf(':');
    if (i < 0) throw new Error(`Invalid front matter line in ${file}: ${line}`);
    const value = line.slice(i + 1).trim();
    try { meta[line.slice(0, i).trim()] = JSON.parse(value); } catch { meta[line.slice(0, i).trim()] = value; }
  }
  return { meta, content: body.slice(end + 5) };
}

export function loadCases() {
  const out = [];
  const base = path.join(ROOT, 'cases');
  for (const prefix of fs.readdirSync(base)) {
    const prefixDir = path.join(base, prefix);
    if (!fs.statSync(prefixDir).isDirectory()) continue;
    for (const folder of fs.readdirSync(prefixDir)) {
      const dir = path.join(prefixDir, folder);
      if (!fs.statSync(dir).isDirectory()) continue;
      const jsonPath = path.join(dir, 'case.json');
      const mdPath = path.join(dir, 'case.md');
      const item = { folder: rel(dir), folderName: folder, prefix, jsonPath: rel(jsonPath), mdPath: rel(mdPath), errors: [] };
      try { item.facts = JSON.parse(fs.readFileSync(jsonPath, 'utf8')); } catch (e) { item.errors.push(`case.json 无法解析: ${e.message}`); }
      try { item.narrative = fs.readFileSync(mdPath, 'utf8').replaceAll('\r\n', '\n'); } catch { item.errors.push('缺少 case.md'); item.narrative = ''; }
      // STAR 讲稿：star.md（可选，带 front matter）
      const starPath = path.join(dir, 'star.md');
      item.star = null;
      if (fs.existsSync(starPath)) {
        item.starPath = rel(starPath);
        try { item.star = parseFrontmatter(fs.readFileSync(starPath, 'utf8'), item.starPath); } catch (e) { item.errors.push(`star.md: ${e.message}`); }
      }
      // 英文讲稿：star.en.md（可选，带 front matter；version 记翻译所依据的中文讲稿版本）
      const starEnPath = path.join(dir, 'star.en.md');
      item.starEn = null;
      if (fs.existsSync(starEnPath)) {
        item.starEnPath = rel(starEnPath);
        try { item.starEn = parseFrontmatter(fs.readFileSync(starEnPath, 'utf8'), item.starEnPath); } catch (e) { item.errors.push(`star.en.md: ${e.message}`); }
      }
      item.reviews = fs.readdirSync(dir).filter((f) => /^review-\d{8}\.md$/.test(f));
      // 英文译文：case.en.json（结构化字段）+ case.en.md（叙述），两个文件要么都有要么都没有
      const enJsonPath = path.join(dir, 'case.en.json');
      const enMdPath = path.join(dir, 'case.en.md');
      item.en = null;
      if (fs.existsSync(enJsonPath) || fs.existsSync(enMdPath)) {
        item.en = {};
        try { item.en.facts = JSON.parse(fs.readFileSync(enJsonPath, 'utf8')); } catch (e) { item.errors.push(`case.en.json 缺失或无法解析: ${e.message}`); }
        try { item.en.narrative = fs.readFileSync(enMdPath, 'utf8').replaceAll('\r\n', '\n'); } catch { item.errors.push('有 case.en.json 但缺少 case.en.md'); }
      }
      out.push(item);
    }
  }
  return out.sort((a, b) => (a.facts?.id || '').localeCompare(b.facts?.id || ''));
}

export function loadDocs() {
  const docs = [];
  for (const dir of DOC_DIRS) {
    const abs = path.join(ROOT, dir);
    if (!fs.existsSync(abs)) continue;
    for (const file of fs.readdirSync(abs)) {
      if (!file.endsWith('.md')) continue;
      const p = path.join(abs, file);
      const { meta, content } = parseFrontmatter(fs.readFileSync(p, 'utf8'), rel(p));
      docs.push({ ...meta, path: rel(p), content });
    }
  }
  return docs;
}

export function headlineText(facts, metrics) {
  if (facts.headlineText) return facts.headlineText;
  const h = (facts.metrics || []).find((m) => m.headline);
  if (!h) return '';
  const def = metrics[h.metric] || { label: h.metric, unit: '' };
  const fmt = (v, q) => (v === undefined || v === null ? '—' : `${q || ''}${v}`);
  return `${def.label} ${fmt(h.before)} ➔ ${fmt(h.after, h.afterQualifier)}${def.unit ? (def.unit === '%' ? '%' : ' ' + def.unit) : ''}`;
}

export function resolvePath(caseIndex, metrics, ref) {
  const [id, ...parts] = ref.split('.');
  const facts = caseIndex.get(id);
  if (!facts) return undefined;
  if (parts.length === 1 && parts[0] === 'headline') return headlineText(facts, metrics);
  if (parts[0] === 'metrics' && parts.length === 3) {
    const m = (facts.metrics || []).find((x) => x.metric === parts[1]);
    return m ? m[parts[2]] : undefined;
  }
  let cur = facts;
  for (const p of parts) { if (cur == null) return undefined; cur = cur[p]; }
  return cur;
}

export function numberVariants(v) {
  if (typeof v !== 'number') return [String(v)];
  const out = new Set();
  const abs = Math.abs(v);
  const add = (s) => { out.add(s); if (v < 0) { out.add('-' + s); out.add('−' + s); } };
  add(String(abs));
  add(abs.toLocaleString('en-US'));
  if (Number.isInteger(abs)) add(abs.toFixed(1));
  if (abs >= 1e6) { add((abs / 1e6).toFixed(2) + 'M'); add((abs / 1e6).toFixed(1) + 'M'); add(String(abs / 1e6) + 'M'); }
  if (abs >= 1e4) { add(String(abs / 1e4) + ' 万'); add(String(abs / 1e4) + '万'); }
  return [...out].filter((s) => !(v < 0) || s.startsWith('-') || s.startsWith('−'));
}

// 数字按完整数字匹配：前面不能紧接数字、小数点或千分位逗号，后面不能紧接数字或“.5”“,000”这样的延续。
// 这样 3 不会被 33、1.3 或 3,000 满足。
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function appearsIn(text, variants) {
  return variants.some((v) => new RegExp(`(^|[^0-9.,])${escapeRe(v)}(?![0-9]|[.,][0-9])`, 'm').test(text));
}

export const PLACEHOLDER = /\{\{([A-Z]+-\d{3}(?:\.[A-Za-z0-9-]+)+)\}\}/g;
export const LINK = /\]\((case|doc|star):([A-Z0-9.-]+)\)/g;

// 从文本中取出数字（用于 STAR 讲稿“只引用本案已有数字”的检查）。
// 支持千分位、“万”、M、K 和英文 million、thousand（如“6 million”按 6,000,000、“25 thousand”按 25,000）；
// 每个数字带上按显示精度允许的舍入误差（“约 89 万”可以对应 886,000，“1.55 million”可以对应 1,553,000）。
const MULT = { '万': 1e4, M: 1e6, K: 1e3, k: 1e3, million: 1e6, thousand: 1e3 };
export function extractNumbers(text) {
  const clean = String(text || '')
    .replace(/\]\([^)]*\)/g, ']')            // 链接目标
    .replace(/\b[A-Z]{2,}-\d+\b/g, ' ');      // GOV-08、SYS-003 这类编号
  const out = [];
  for (const m of clean.matchAll(/(?<![\d.])(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?\s*(万|million(?![A-Za-z])|thousand(?![A-Za-z])|M(?![A-Za-z])|K(?![A-Za-z])|k(?![A-Za-z]))?/g)) {
    const raw = m[1].replaceAll(',', '') + (m[2] || '');
    const mult = MULT[m[3]] || 1;
    const dec = m[2] ? m[2].length - 1 : 0;
    out.push({ text: m[0].trim(), value: parseFloat(raw) * mult, tol: (Math.pow(10, -dec) * mult) / 2, small: !m[2] && !m[3] && parseFloat(raw) <= 10 });
  }
  return out;
}
