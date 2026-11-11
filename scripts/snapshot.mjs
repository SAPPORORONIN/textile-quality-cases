// 健康度快照：把当前的校验结果与评审、核实进度记入 health/history.json，供季度复盘比较（GOV-00 §6 成功标准、GOV-01 季度健康度复盘）。
// 用法：node scripts/snapshot.mjs          记录今天的快照（同一天重复运行会覆盖当天那一条）
//       node scripts/snapshot.mjs --print  只打印，不写文件
// 只在发布版本或季度复盘时运行；构建不会写这个文件，所以它不随每次构建变化。
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadRegistries, loadDocs } from './lib.mjs';
import { buildCatalog } from './build.mjs';

const file = path.join(ROOT, 'health', 'history.json');
const catalog = buildCatalog();
const reg = loadRegistries();
const today = new Date();
const stale = (d) => !d || (today - new Date(d)) / 86400000 > reg.regulationPolicy.maxAgeDays;
const count = (list, key) => list.reduce((m, x) => ((m[key(x)] = (m[key(x)] || 0) + 1), m), {});
const regs = Object.values(reg.regulations).filter((r) => r.status !== 'rescinded');
const docs = loadDocs();

const snapshot = {
  date: today.toISOString().slice(0, 10),
  libraryVersion: catalog.libraryVersion,
  cases: catalog.cases.length,
  docs: docs.length,
  errors: catalog.health.errors.length,
  warnings: catalog.health.warnings.length,
  caseStatus: catalog.health.reviewStatus,
  docStatus: count(docs, (d) => d.status),
  docsWithoutOwner: docs.filter((d) => !d.owner).length,
  regulations: { inForce: regs.length, unverifiedOrStale: regs.filter((r) => stale(r.verifiedAt)).length, ownerAssigned: catalog.health.regulationOwnerAssigned },
  standards: { total: catalog.health.totalStandards, unverified: catalog.health.unverifiedStandards }
};

if (process.argv.includes('--print')) { console.log(JSON.stringify(snapshot, null, 2)); process.exit(0); }

const history = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { notes: '健康度快照，由 npm run snapshot 追加，不手工修改。每条是某一天的校验结果与评审、核实进度，用于季度复盘比较。', snapshots: [] };
history.snapshots = history.snapshots.filter((s) => s.date !== snapshot.date);
history.snapshots.push(snapshot);
history.snapshots.sort((a, b) => a.date.localeCompare(b.date));
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, JSON.stringify(history, null, 2) + '\n', 'utf8');

const prev = history.snapshots[history.snapshots.length - 2];
const delta = (a, b) => (b === undefined ? '' : `（上次 ${b}）`);
console.log(`已记录 ${snapshot.date} 的快照：${snapshot.cases} 个案例，已批准 ${snapshot.caseStatus.approved}${delta(0, prev?.caseStatus.approved)}，警告 ${snapshot.warnings}${delta(0, prev?.warnings)}，法规未核实或过期 ${snapshot.regulations.unverifiedOrStale}/${snapshot.regulations.inForce}${delta(0, prev?.regulations.unverifiedOrStale)}`);
