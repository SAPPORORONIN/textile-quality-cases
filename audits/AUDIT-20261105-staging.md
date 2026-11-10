# 审计报告：staging 目录 10 案例（验证性复审）

- **审计日期**：2026-11-05
- **审计范围**：staging/HT/HT-013 ~ HT-017、staging/APP/APP-013 ~ APP-017（共 10 案例）
- **背景**：上一轮审计（AUDIT-20261104-staging）发现 Major 6 / Minor 10 / Observation 5，作者已修复全部 Major 和 Minor。本轮为验证性复审。
- **校验器结果**：错误 0，警告 23（均为非 staging 案例的法规核实过期警告；校验器未覆盖 staging/ 目录）
- **发现汇总**：**Critical 0 / Major 2 / Minor 5 / Observation 3**

---

## Major

### F-01 [Major｜已证实] APP-013：A/B 测试结果与效果归因数字自相矛盾

- **位置**：`staging/APP/APP-013_rigid-jeans-fit-inconsistency/case.md:55-58`
- **原文**：「实验组尺码退货率 8.1% vs 对照组 11.0%」；「A/B 测试数据表明尺码指引约贡献 2.9 个百分点降幅中的约 1 个百分点」
- **问题**：A/B 测试设计为 50%/50% 流量分流，唯一变量是页面尺码指引（新版 vs 原版），产品版型对两组应相同。若试验设计正确，两组的差值 2.9 pp（11.0% − 8.1%）即为尺码指引的孤立贡献，不可能仅归因 1 pp。此外，全部改进的总降幅为 3.4 pp（11.2% → 7.8%），文中却写"2.9 个百分点降幅"，与 3.4 pp 不符，也与 A/B 测试差值 2.9 pp 混淆。两处数字同时存在矛盾。
- **依据**：A/B 测试的基本逻辑——控制变量下两组差值即为该变量的效果量。11.0 − 8.1 = 2.9 pp 是尺码指引效果，不是总降幅，也不是可再拆分为"1 pp"的基数。
- **影响**：版型改进 vs 尺码指引的贡献分拆是本案核心方法论结论之一，面试中会被追问。当前写法无法自洽。
- **修正方向**：明确 A/B 测试的实际设计（两组产品版型是否相同），据此重新计算各措施的贡献，保持总降幅、A/B 差值与归因三者一致。

### F-02 [Major｜很可能] APP-014：引用的 ASTM D4907 并非纺织品不透光率标准

- **位置**：`staging/APP/APP-014_crepe-skirt-transparency/case.md:45`；`case.json:22`（standards 字段）
- **原文**：「按 ASTM D4907 测量面料不透光率（D65 光源，单层试样，分光光度计）」
- **问题**：经查询 ASTM 目录，ASTM D4907 的标题为 *Standard Test Method for Nitrocellulose in Finish on Leather*（皮革涂饰硝基纤维素测试），已于 2021 年撤销，与纺织品不透光率无关。纺织品透光/不透光率在 ASTM 体系内没有对应的专用标准号，行业常见做法是使用客户内部方法或参考 AATCC 224。`registry/metrics.json` 中 `opacity-pct` 定义同样引用了此编号，说明错误源头在注册表。
- **依据**：ASTM 标准编号可通过 ASTM Store 或 BSI 检索确认。D4907 = 皮革硝基纤维素，非纺织品不透光率。
- **影响**：面试或评审中若对方查验标准号，会发现引用不存在的方法，削弱案例可信度。叙述中描述的实际测试步骤（分光光度计、D65 光源、单层）是合理的不透光率测试操作，方法本身没有问题，问题仅在标准号。
- **修正方向**：在 `registry/standards.json` 中补登正确的不透光率方法条目（如标注为客户方法，或引用 AATCC 224），同步修正 `metrics.json` 的定义和本案例中的引用。同时 `case.json:22` 中 `"ASTM-D4907"` 在 `registry/standards.json` 中不存在（F-04 同源），需一并修正。

---

## Minor

### F-03 [Minor｜已证实] HT-015 叙述中 failureModes 元数据说明与 case.json 及 taxonomy 矛盾

- **位置**：`staging/HT/HT-015_down-pillow-loft-loss/case.md:101`
- **原文**：「failureModes 标注为"fill-migration"（填充物迁移），实际问题更准确描述为"loft loss"（蓬松度损失），taxonomy 中暂无精确对应项」
- **问题**：该说明中两项事实陈述均与实际不符。(1) case.json 中 failureModes 已标注为 `["loft-loss"]`，而非 `fill-migration`；(2) `registry/taxonomy.json` 中存在 `"loft-loss": "蓬松度不足/塌陷"` 条目。叙述残留了早期草稿的旧文本，未随 JSON 同步更新。
- **修正方向**：删除该说明段落。

### F-04 [Minor｜已证实] HT-017 叙述中 failureModes 元数据说明与 case.json 及 taxonomy 矛盾

- **位置**：`staging/HT/HT-017_waffle-throw-thin-flimsy/case.md:104`
- **原文**：「failureModes 标注为"tear-strength"（撕破强力），因 taxonomy 中无"克重不足/偏薄"分类。实际问题是面料克重不足导致的主观厚实感和耐用性下降」
- **问题**：同 F-03，两项事实陈述均与实际不符。case.json 已标注 `["weight-deficiency"]`，taxonomy 中存在 `"weight-deficiency": "克重/厚实感不足"`。
- **修正方向**：删除该说明段落。

### F-05 [Minor｜很可能] HT-013 未评估纤维素酶生物抛光对面料强力的副作用

- **位置**：`staging/HT/HT-013_percale-sheet-rough-feel/case.md:51-52`（Plan）及 `:62-68`（Check）
- **问题**：纤维素酶生物抛光在去除毛羽同时会水解部分纤维素，通常导致面料拉伸/撕破强力下降 5-15%。对于床单（有接缝受力），强力是关键性能指标。GOV-06 §A 要求评估纠正措施的副作用。案例未提及强力验证。
- **修正方向**：在 Check 部分补充生物抛光前后的关键强力指标，或说明在该处理条件下强力变化及其对产品合格的影响。

### F-06 [Minor｜已证实] 五个 APP 案例 STAR 讲稿引入叙述正文中不存在的数字

- **位置**：
  - `APP-013/case.md:65`：「延后约 8 周」——正文未提及
  - `APP-014/case.md:65`：「面料单价增加约 8%」——正文未提及
  - `APP-015/case.md:72`：「工时增加约 15%」「裁片用料增加约 3%」——正文未提及
  - `APP-016/case.md:73`：「原料和加工成本上升约 10-12%」——正文未提及
  - `APP-017/case.md:70`：「FOB 增加约 6-8%」「生产周期延长约 2 天」——正文仅提及 24 小时松弛工序
- **问题**：GOV-02 §3.7 规定 STAR 讲稿「数字只引用本案已有的数字，不增加新数字」。五个案例的 STAR Result 段均在代价部分引入了正文未出现的成本或工期数字。
- **修正方向**：将这些成本/工期数字补入各案例正文对应段落，使 STAR 数字有出处。

### F-07 [Minor｜已证实] APP-014 case.json 引用标准 ASTM-D4907 在 registry/standards.json 中不存在

- **位置**：`staging/APP/APP-014_crepe-skirt-transparency/case.json:22`
- **问题**：`"standards": ["ASTM-D4907"]` 在注册表中无对应条目，案例移入 `cases/` 后校验器将报错。与 F-02 同源。
- **修正方向**：先在注册表新增正确的不透光率方法条目，再更新 case.json 引用。

---

## Observation

### F-08 [Observation] 十个案例均未给出改善实施过程的时间线

- **位置**：全部 10 个案例的 PDCA 部分
- **问题**：GOV-02 §3.5 要求写出关键节点的大致时间。各案写了观察期，但未交代从立项到措施落地的时长。
- **修正方向**：在 PDCA 各阶段补充大致耗时。

### F-09 [Observation] HT-017 主观厚实感盲测的前后样本量不同且未予说明

- **位置**：`staging/HT/HT-017_waffle-throw-thin-flimsy/case.md:51` 与 `:76`
- **问题**：改善前评分来自 n=20 面板，改善后比较基准 n=30，样本量不同未说明。
- **修正方向**：明确 Check 部分 2.1 的来源面板。

### F-10 [Observation] APP-017 改进后实测缩率 -3.2% 与拟标注洗涤标签声明"2-3%"不完全吻合

- **位置**：`staging/APP/APP-017_cashmere-tee-shrinkage/case.md:57` 与 `:61`
- **问题**：实测经向缩率 -3.2% 略超标签声明"2-3%"上界。案例在遗留事项中已坦承，但标签数字建议留余量。
- **修正方向**：考虑改为"首次洗涤可能有约 3% 缩率"。

---

## 与上轮对比

| 严重度 | 上轮（2026-11-04） | 本轮（2026-11-05） | 变化 |
|--------|-------------------|-------------------|------|
| Critical | 0 | 0 | — |
| Major | 6 | 2 | ↓4（新发现 2 项） |
| Minor | 10 | 5 | ↓5（残留 2 + 新发现 3） |
| Observation | 5 | 3 | ↓2（残留 1 + 新发现 2） |

上轮 6 项 Major 全部修复通过。本轮新增 2 项 Major：APP-013 A/B 归因矛盾（上轮修复 F-01 逻辑时引入）和 APP-014 ASTM D4907 标准号错误（上轮 F-10 修复时引入）。
