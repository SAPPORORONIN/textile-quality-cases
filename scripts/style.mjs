// 文风检查规则（中英文），对应文风规范 GOV-12 草案（docs: STYLE-GUIDE）。
// 每条规则在“遮罩后的文本”上查找：front matter、代码、链接目标、网址、HTML 标签、{{占位符}} 都被换成 \0，
// 位置不变，因此可以在原文的同一位置修改。fix 为 true 的规则可以用 check-style.mjs --fix 自动修改。
export const CJK = '\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff';
export const FWP = '\\u3000-\\u303f\\uff01-\\uff0f\\uff1a-\\uff20\\uff3b-\\uff40\\uff5b-\\uff65“”‘’…—·';
const reC = new RegExp(`[${CJK}]`);
const reCP = new RegExp(`[${CJK}${FWP}]`);
const isC = (ch) => !!ch && reC.test(ch);
const isCP = (ch) => !!ch && reCP.test(ch);
const hasC = (s) => reC.test(s);

export const RULES = {
  // 中文
  'zh-colon': { lang: 'zh', fix: true, title: '中文句子用全角冒号“：”' },
  'zh-paren': { lang: 'zh', fix: true, title: '中文句子用全角括号“（）”，括号里是英文也一样；紧贴编号的条款写法如 15(b) 除外' },
  'zh-paren-formula': { lang: 'zh', fix: false, severity: 'warning', title: '公式里的半角括号：需要人工判断' },
  'zh-quote': { lang: 'zh', fix: true, title: '中文引号用“”，嵌套用‘’；不用直引号和「」' },
  'zh-quote-unpaired': { lang: 'zh', fix: false, severity: 'warning', title: '直引号不成对，需要人工判断' },
  'zh-punct': { lang: 'zh', fix: true, title: '中文句子用全角逗号、分号、问号、感叹号、句号和省略号' },
  'zh-space': { lang: 'zh', fix: true, title: '汉字与英文、数字、$、% 之间空一格' },
  'zh-space-punct': { lang: 'zh', fix: true, title: '全角标点前后不加空格（含“一、”这类序号后）' },
  'zh-term': { lang: 'zh', fix: true, title: '使用术语表的推荐写法' },
  'zh-quote-inch': { lang: 'zh', fix: false, severity: 'warning', title: '数字后的直引号是英寸符号（如 1/4"），不配成引号；需要人工判断' },
  'zh-pov': { lang: 'zh', fix: false, severity: 'warning', title: '案例正文用第三人称；“我/我们”只出现在 STAR 讲稿和引语里' },
  // 英文
  'en-quote': { lang: 'en', fix: true, title: 'English uses straight quotes and apostrophes' },
  'en-spelling': { lang: 'en', fix: true, title: 'US spelling (color, fiber, center, labor, analyze, canceled)' },
  'en-term': { lang: 'en', fix: true, title: 'Use the preferred term from the glossary' },
  // 中英通用
  'num-percent': { lang: '*', fix: true, title: '百分号紧贴数字：5%' },
  'num-money': { lang: '*', fix: true, title: '美元金额写 $12,000：不写 USD 12,000 或 12,000 USD，$ 后不空格' },
  'num-range': { lang: '*', fix: true, title: '数值范围用 en dash（–），两侧不空格：3–5、$0.30–0.50' },
  'unit-superscript': { lang: '*', fix: true, title: '面积单位用上标：g/m²、m²' },
  'unit-temp': { lang: '*', fix: true, title: '温度写 40 °C：数字与 °C 之间空一格，不用 ℃' },
  'unit-space': { lang: '*', fix: true, title: '数字与单位之间空一格：0.025 mm、180 g/m²（%、° 除外）' },
  // 文档级
  'title-h1': { lang: '*', fix: false, title: '文档的一级标题与 front matter 的 title 一致' },
  'title-hype': { lang: '*', fix: false, severity: 'warning', title: '标题不用“权威”“宝典”“卓越”“实战”等宣传性修饰词' },
  'id-prefix': { lang: '*', fix: false, title: '文档 ID 前缀与 docType 对应' },
  'status-banner': { lang: '*', fix: false, title: '正文顶部的“草稿”说明只用于 status 为 draft 的文档' },
  'status-prose': { lang: 'zh', fix: false, severity: 'warning', title: '中文正文写状态用中文（草稿、已批准），字段值写在代码格式里' }
};

// 术语表里会被检查的弃用写法（推荐写法见文风规范的术语表）
export const TERMS = {
  zh: [['PP 会议', '产前会'], ['PP会议', '产前会'], ['PP 会', '产前会']],
  en: [['first pieces', 'first articles'], ['first piece', 'first article'], ['first-piece', 'first-article'], ['First pieces', 'First articles'], ['First piece', 'First article'], ['First-piece', 'First-article'], ['First Piece', 'First Article'], ['non-conforming', 'nonconforming'], ['Non-conforming', 'Nonconforming'], ['PP meetings', 'PPMs'], ['PP meeting', 'PPM'], ['quality-related return rates', 'quality return rates'], ['quality-related return rate', 'quality return rate'], ['Quality-related return rate', 'Quality return rate'], ['in-line inspections', 'inline inspections'], ['in-line inspection', 'inline inspection'], ['In-line inspection', 'Inline inspection']]
};
const SPELL = [
  ['colour', 'color'], ['centre', 'center'], ['fibre', 'fiber'], ['behaviour', 'behavior'], ['favour', 'favor'],
  ['catalogue', 'catalog'], ['programme', 'program'], ['defence', 'defense'], ['modelling', 'modeling'],
  ['cancelled', 'canceled'], ['cancelling', 'canceling'], ['analysed', 'analyzed'], ['analysing', 'analyzing'],
  ['organisation', 'organization'], ['organise', 'organize'], ['organised', 'organized'], ['labour', 'labor']
];
// 保留名单：专有名称和标准原题，不按美式拼写改
export const KEEP = ['International Labour', 'Labour Organisation', 'Labour Organization', 'Colour Index', 'Colour Fastness', 'Colour fastness', 'colour fastness', 'Fibre Diameter', 'Wool Textile Organisation', 'Society of Dyers and Colourists'];
const SPELL_KEEP = new RegExp(KEEP.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'));

export function mask(text, { frontMatter = true } = {}) {
  const blank = (s) => s.replace(/[^\n]/g, '\u0000');
  let m = text;
  if (frontMatter) m = m.replace(/^---\n[\s\S]*?\n---\n/, blank);
  m = m.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, blank);
  m = m.replace(/<!--[\s\S]*?-->/g, blank);
  m = m.replace(/`[^`\n]+`/g, blank);
  m = m.replace(/\]\([^)\s]*\)/g, (s) => ']' + blank(s.slice(1)));
  m = m.replace(/https?:\/\/[^\s)>\]]+/g, blank);
  m = m.replace(/\{\{[^}\n]*\}\}/g, blank);
  // TeX 公式：$$…$$ 和含反斜杠的 $…$（金额里的 $ 不受影响）
  m = m.replace(/\$\$[\s\S]*?\$\$/g, blank);
  m = m.replace(/\$(?=(?:\\.|[^$\\\n])*\\)(?:\\.|[^$\\\n])+\$/g, blank);
  m = m.replace(/<\/?[a-zA-Z][^>\n]*>/g, blank);
  return m;
}

const lineOf = (s, i) => { const a = s.lastIndexOf('\n', i - 1) + 1; let b = s.indexOf('\n', i); if (b < 0) b = s.length; return [a, b]; };
const prevNon = (s, i, skip) => { let k = i - 1; while (k >= 0 && skip.includes(s[k])) k--; return k >= 0 ? s[k] : ''; };
const nextNon = (s, i, skip) => { let k = i; while (k < s.length && skip.includes(s[k])) k++; return k < s.length ? s[k] : ''; };
const keepCase = (from, to) => (from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to);
const STD_BODY = /(?:^|[^A-Za-z])(?:ISO|IEC|EN|ASTM|AATCC|BS|DIN|JIS|GB|GB\/T|FZ\/T|FZ|ANSI|NFPA|TB|CAN|CGSB|ASQ|IWTO|IDFB|SN|NF|UL|ISO\/IEC|CFR|Law|ISEA|ANSI\/ISEA|ANSI\/ASQ|AS\/NZS|AS|NZS|CSA|SAE|IEEE|KS|CNS|ISO\/TR|ISO\/TS|MIL-STD)[  ]$/;

// 每条规则返回 [{ rule, start, end, rep? , text }]；rep 为 undefined 表示只报告不修改
function finders(lang) {
  const C = CJK; const out = [];
  const add = (id, fn) => { const r = RULES[id]; if (r.lang === '*' || r.lang === lang) out.push([id, fn]); };

  add('zh-colon', (m) => {
    const hits = [];
    for (const x of m.matchAll(/[ \t]*:(?!\/\/)[ \t]*/g)) {
      const i = x.index; const colon = i + x[0].indexOf(':');
      const p = prevNon(m, colon, ' \t*'); const n = nextNon(m, colon + 1, ' \t*"\'“');
      if (/[A-Za-z0-9]/.test(p) && /[A-Za-z0-9]/.test(n) && !/[ \t]/.test(x[0])) continue;
      if (isCP(p) || isCP(n)) hits.push([i, i + x[0].length, '：']);
    }
    return hits;
  });
  add('zh-paren', (m) => {
    const hits = [];
    for (const x of m.matchAll(/([ \t]*)\(([^()\n\u0000]*)\)([ \t]*)/g)) {
      const s = x.index; const open = s + x[1].length; const close = open + x[2].length + 1; const e = s + x[0].length;
      const before = m[open - 1] || ''; const after = m[close + 1] || '';
      if (!x[2].trim()) continue;
      if (!x[1] && /[A-Za-z0-9.\])²³]/.test(before)) continue; // 15(b)、CMC(2:1)
      if (!x[3] && after === '(') continue; // (1)(V)(Aiii)
      if (before === ')' || after === ')') continue;
      const p = prevNon(m, open, ' \t*'); const n = nextNon(m, close + 1, ' \t*');
      if (!(hasC(x[2]) || isCP(p) || isCP(n))) continue;
      const [a, b] = lineOf(m, s);
      if (/=|＝/.test(m.slice(a, b)) && hasC(x[2]) && /[−+×÷*/]/.test(x[2])) { hits.push(['zh-paren-formula', s, e]); continue; }
      const lead = !x[1] || s === a || m[s - 1] === '|' ? x[1] : '';
      const trail = !x[3] || e === b || m[e] === '|' ? x[3] : '';
      hits.push([s, e, `${lead}（${x[2]}）${trail}`]);
    }
    return hits;
  });
  add('zh-quote', (m) => {
    const hits = [];
    let pos = 0;
    for (const line of m.split('\n')) {
      const q = [...line.matchAll(/"/g)].map((x) => x.index);
      const inch = q.filter((i) => /\d/.test(line[i - 1] || ''));
      if (inch.length && hasC(line)) { for (const i of inch) hits.push(['zh-quote-inch', pos + i, pos + i + 1]); pos += line.length + 1; continue; }
      if (q.length % 2 && hasC(line)) hits.push(['zh-quote-unpaired', pos + q[0], pos + q[0] + 1]);
      else for (let k = 0; k + 1 < q.length; k += 2) {
        const inner = line.slice(q[k] + 1, q[k + 1]);
        if (inner.includes('\u0000')) continue;
        if (hasC(inner) || isCP(line[q[k] - 1]) || isCP(line[q[k + 1] + 1])) { hits.push([pos + q[k], pos + q[k] + 1, '“']); hits.push([pos + q[k + 1], pos + q[k + 1] + 1, '”']); }
      }
      for (const x of line.matchAll(/(?<![A-Za-z0-9])'([^'\n\u0000]+)'(?![A-Za-z0-9])/g)) if (hasC(x[1])) { hits.push([pos + x.index, pos + x.index + 1, '‘']); hits.push([pos + x.index + x[0].length - 1, pos + x.index + x[0].length, '’']); }
      for (const x of line.matchAll(/[「」『』]/g)) hits.push([pos + x.index, pos + x.index + 1, { '「': '“', '」': '”', '『': '‘', '』': '’' }[x[0]]]);
      pos += line.length + 1;
    }
    return hits;
  });
  add('zh-punct', (m) => {
    const hits = [];
    for (const x of m.matchAll(new RegExp(`(?<=[${C}”’）])([,;!?])[ \\t]*`, 'g'))) hits.push([x.index, x.index + x[0].length, { ',': '，', ';': '；', '!': '！', '?': '？' }[x[1]]]);
    for (const x of m.matchAll(new RegExp(`(?<=[${C}])\\.\\.\\.|\\.\\.\\.(?=[${C}])`, 'g'))) hits.push([x.index, x.index + 3, '……']);
    for (const x of m.matchAll(new RegExp(`(?<=[${C}])\\.(?=[ \\t]*$)`, 'gm'))) hits.push([x.index, x.index + 1, '。']);
    return hits;
  });
  add('zh-space', (m) => {
    const hits = [];
    for (const x of m.matchAll(new RegExp(`[${C}](?=[A-Za-z0-9$])|[A-Za-z0-9%](?=[${C}])`, 'g'))) hits.push([x.index + 1, x.index + 1, ' ']);
    return hits;
  });
  add('zh-space-punct', (m) => {
    const hits = [];
    for (const x of m.matchAll(/(?<=[，。；：、！？（“‘])[ \t]+(?=[^\s|*>#\-\u0000])/g)) hits.push([x.index, x.index + x[0].length, '']);
    for (const x of m.matchAll(/(?<=[^\s|])[ \t]+(?=[，。；：、！？）”’])/g)) hits.push([x.index, x.index + x[0].length, '']);
    return hits;
  });
  add('zh-term', (m) => {
    const hits = [];
    for (const [bad, good] of TERMS.zh) for (const x of m.matchAll(new RegExp(bad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'))) {
      if (hits.some((h) => x.index < h[1] && x.index + bad.length > h[0])) continue;
      if (good === '产前会' && /^议程/.test(m.slice(x.index + bad.length))) continue;
      hits.push([x.index, x.index + bad.length, good]);
    }
    return hits;
  });
  add('en-quote', (m) => [...m.matchAll(/[“”‘’]/g)].map((x) => [x.index, x.index + 1, /[“”]/.test(x[0]) ? '"' : "'"]));
  add('en-spelling', (m) => {
    const hits = [];
    for (const [uk, us] of SPELL) for (const x of m.matchAll(new RegExp(`\\b${uk}(s|ed|ing|-\\w+)?\\b`, 'gi'))) {
      const ctx = m.slice(Math.max(0, x.index - 15), x.index + 30);
      if (SPELL_KEEP.test(ctx)) continue;
      hits.push([x.index, x.index + uk.length, keepCase(x[0], us)]);
    }
    return hits;
  });
  add('en-term', (m) => {
    const hits = [];
    for (const [bad, good] of TERMS.en) for (const x of m.matchAll(new RegExp(`\\b${bad}\\b`, 'g'))) if (!hits.some((h) => x.index < h[1] && x.index + bad.length > h[0])) hits.push([x.index, x.index + bad.length, good]);
    return hits;
  });
  add('num-percent', (m) => [...m.matchAll(/(?<=\d)[ \t]+%/g)].map((x) => [x.index, x.index + x[0].length, '%']));
  add('num-money', (m) => {
    const hits = [];
    for (const x of m.matchAll(/\bUSD[ \t]*(\d[\d,.]*\d|\d)(?![\d\/])/g)) hits.push([x.index, x.index + x[0].length, '$' + x[1]]);
    for (const x of m.matchAll(/(?<![\w.,$])(\d[\d,.]*\d|\d)[ \t]*USD\b(?!\/)/g)) hits.push([x.index, x.index + x[0].length, '$' + x[1]]);
    for (const x of m.matchAll(/\$[ \t]+(?=\d)/g)) hits.push([x.index, x.index + x[0].length, '$']);
    for (const x of m.matchAll(/(\$\d[\d,.]*\d|\$\d)[ \t]*USD\b(?!\/)/g)) hits.push([x.index, x.index + x[0].length, x[1]]);
    return hits;
  });
  add('num-range', (m) => {
    const hits = [];
    for (const x of m.matchAll(/(?<![\w.\/:#\-–])(\$?)(\d+(?:\.\d+)?)(?:[ \t]*([-~～])[ \t]*|[ \t]+–[ \t]+)(\$?)(\d+(?:\.\d+)?)(?![\w\-–]|\.\d|[:\/]\d)/g)) {
      const [all, d1, a, sep, d2, b] = x;
      if (a === b) continue;
      if (sep === '-' && +a > +b) continue; // 18-8 这类牌号，范围不会从大到小
      if (STD_BODY.test(m.slice(Math.max(0, x.index - 12), x.index))) continue;
      if (/^(19|20)\d\d$/.test(a) && /^\d\d$/.test(b) && +b <= 12) continue; // 2026-07
      if (sep === '-' && a.length >= 4 && b.length === 1) continue; // 标准分部编号
      if (sep === '-' && /[ \t]/.test(all)) continue; // “3 - 5” 可能是减法
      hits.push([x.index, x.index + all.length, `${d1}${a}–${d2}${b}`]);
    }
    return hits;
  });
  add('unit-superscript', (m) => [...m.matchAll(/(?<=[\d \t\/(（])(g\/m|cm|mm|m)2(?![\w²])/g)].map((x) => [x.index, x.index + x[0].length, x[1] + '²']));
  add('unit-temp', (m) => {
    const hits = [];
    for (const x of m.matchAll(/(?<=\d)(?:[ \t]*℃|°C(?![A-Za-z])|[ \t]{2,}°C)/g)) hits.push([x.index, x.index + x[0].length, ' °C']);
    for (const x of m.matchAll(/(?<=\d)(?:°F(?![A-Za-z])|[ \t]*℉)/g)) hits.push([x.index, x.index + x[0].length, ' °F']);
    for (const x of m.matchAll(/(?<![\d \t])℃/g)) hits.push([x.index, x.index + 1, '°C']);
    return hits;
  });
  add('unit-space', (m) => [...m.matchAll(/(?<![\w.])\d+(?:\.\d+)?(?=(?:g\/m²|mm|cm|μm|kg|mg|km|mL|ml|lbf|lbs|lb|oz|kN|cN|kPa|MPa|Pa|g|m|N)(?![\w²\/]))/g)].map((x) => [x.index + x[0].length, x.index + x[0].length, ' ']));
  return out;
}

// 在一段文本上找问题。opts.frontMatter=false 表示文本没有 front matter（如 JSON 字段）。
export function findIssues(text, lang, opts = {}) {
  const m = mask(text, opts);
  const issues = [];
  for (const [id, fn] of finders(lang)) for (const h of fn(m)) {
    const rule = typeof h[0] === 'string' ? h[0] : id;
    const [s, e, rep] = typeof h[0] === 'string' ? h.slice(1) : h;
    const [a, b] = lineOf(text, s);
    issues.push({ rule, start: s, end: e, rep: RULES[rule].fix ? rep : undefined, line: text.slice(0, s).split('\n').length, context: text.slice(Math.max(a, s - 14), Math.min(b, e + 14)) });
  }
  return issues;
}

// 只应用可自动修改的规则，逐条规则重新遮罩，直到不再变化
export function fixText(text, lang, opts = {}) {
  const counts = {};
  for (let round = 0; round < 4; round++) {
    let changed = false;
    for (const [id, fn] of finders(lang)) {
      if (!RULES[id].fix) continue;
      const m = mask(text, opts);
      const hits = fn(m).filter((h) => typeof h[0] !== 'string' && h[2] !== undefined)
        .sort((x, y) => y[0] - x[0] || y[1] - x[1]);
      let last = Infinity; let n = 0;
      for (const [s, e, rep] of hits) { if (e > last) continue; if (text.slice(s, e) === rep) continue; text = text.slice(0, s) + rep + text.slice(e); last = s; n++; }
      if (n) { counts[id] = (counts[id] || 0) + n; changed = true; }
    }
    if (!changed) break;
  }
  return { text, counts };
}
