// 检查 dist/ 是否与源文件一致：改了源文件却没有重新构建时报错（GOV-07 §4：dist/ 不得手改，改源文件后重新构建）。
// 用法：node scripts/check-dist.mjs
// 也核对 index.html 里 dist/ 脚本的缓存键（?v=）是否按当前文件内容生成，键过期时新内容上线后浏览器仍可能用旧缓存。
// 不比较两类随时间变化的内容：构建时间 builtAt；校验器警告 health.warnings（法规核实是否过期取决于当天日期）。
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';
import { buildCatalog, buildCasesEn, buildDocsEnGen, DIST_SCRIPTS, distKeys } from './build.mjs';

const strip = (c) => JSON.stringify({ ...c, builtAt: null, health: { ...c.health, warnings: null } });
const fail = (msg) => { console.log(`ERROR ${msg}\n运行 npm run build 后把 dist/ 和 index.html 一并提交。`); process.exit(1); };

const jsonPath = path.join(ROOT, 'dist', 'catalog.json');
const jsPath = path.join(ROOT, 'dist', 'catalog.js');
if (!fs.existsSync(jsonPath) || !fs.existsSync(jsPath)) fail('dist/catalog.json 或 dist/catalog.js 不存在');

const onDisk = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const fresh = buildCatalog();
if (strip(onDisk) !== strip(fresh)) {
  const keys = Object.keys(fresh).filter((k) => k !== 'builtAt' && JSON.stringify(k === 'health' ? { ...onDisk.health, warnings: null } : onDisk[k]) !== JSON.stringify(k === 'health' ? { ...fresh.health, warnings: null } : fresh[k]));
  fail(`dist/catalog.json 已过期，与源文件不一致的部分：${keys.join('、')}`);
}

const PREFIX = 'window.__CATALOG__ = ';
const js = fs.readFileSync(jsPath, 'utf8').trim();
if (!js.startsWith(PREFIX) || !js.endsWith(';')) fail('dist/catalog.js 格式不符');
if (JSON.stringify(JSON.parse(js.slice(PREFIX.length, -1))) !== JSON.stringify(onDisk)) fail('dist/catalog.js 与 dist/catalog.json 内容不一致');

const enPath = path.join(ROOT, 'dist', 'cases-en.js');
const EN_PREFIX = 'window.__CASES_EN__ = ';
if (!fs.existsSync(enPath)) fail('dist/cases-en.js 不存在');
const en = fs.readFileSync(enPath, 'utf8').trim();
if (!en.startsWith(EN_PREFIX) || !en.endsWith(';')) fail('dist/cases-en.js 格式不符');
if (en.slice(EN_PREFIX.length, -1) !== JSON.stringify(buildCasesEn())) fail('dist/cases-en.js 已过期，与各案例目录下的 case.en.json / case.en.md 不一致');

const genPath = path.join(ROOT, 'dist', 'docs-en-gen.js');
const GEN_PREFIX = 'window.__DOCS_EN_GEN__ = ';
if (!fs.existsSync(genPath)) fail('dist/docs-en-gen.js 不存在');
const gen = fs.readFileSync(genPath, 'utf8').trim();
if (!gen.startsWith(GEN_PREFIX) || !gen.endsWith(';')) fail('dist/docs-en-gen.js 格式不符');
if (gen.slice(GEN_PREFIX.length, -1) !== JSON.stringify(buildDocsEnGen())) fail('dist/docs-en-gen.js 已过期，英文 STAR 索引与案例不一致');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const keys = distKeys();
const stale = DIST_SCRIPTS.filter((f) => !html.includes(`src="dist/${f}?v=${keys[f]}"`));
if (stale.length) fail(`index.html 中 dist/ 脚本的缓存键过期或缺失：${stale.map((f) => `${f} 应为 ?v=${keys[f]}`).join('、')}`);

console.log(`dist/ 与源文件一致，index.html 缓存键与内容一致（${onDisk.cases.length} 个案例，${onDisk.docs.length} 个文档，版本 ${onDisk.libraryVersion}）`);
