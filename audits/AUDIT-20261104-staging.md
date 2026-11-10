# 审计报告：staging 目录 10 个新增 CI 案例

- **审计日期**：2026-11-04
- **审计范围**：HT-013, HT-014, HT-015, HT-016, HT-017, APP-013, APP-014, APP-015, APP-016, APP-017（均位于 `staging/` 目录）
- **审计方式**：两个独立 case-auditor 代理分别审计 HT（5个）和 APP（5个），结果合并
- **校验器结果**：staging 目录不在校验器扫描范围内（`loadCases()` 只读取 `cases/` 目录），因此校验器未对这 10 个案例产生任何错误或警告
- **发现汇总**：**Critical 0 / Major 6 / Minor 10 / Observation 5**

---

## Major 发现

### F-01 [Major｜已证实] APP-013 根因分析中臀腰差数据与投诉方向矛盾

- **位置**：`staging/APP/APP-013_rigid-jeans-fit-inconsistency/case.md` 第三节根因分析第 1 条
- **原文**：「版型基码的臀腰差为 25 cm，但目标消费群体（北美女性 25-45 岁）的实际臀腰差中位数约为 28-30 cm。臀围放量过大导致腰部合适时臀部和大腿松垮。」
- **问题**：消费者投诉方向为"腰部合适但臀部和大腿过于宽松"（松），但数字推理方向为紧。若版型臀腰差 25 cm < 人体臀腰差 28-30 cm，消费者按腰围选码后，版型提供的臀围 = 体型腰围 + 25 cm，而身体所需臀围 = 体型腰围 + 28-30 cm，版型臀围偏小 3-5 cm，应当预测臀部偏紧而非偏松。紧接其后的结论"臀围放量过大"同样与 25 < 28-30 的数据方向不符。纠正措施"调整臀腰差从 25 cm 至 28 cm"进一步增大臀围，若臀部本已偏松则增大会加剧问题。
- **影响**：根因分析的核心逻辑链断裂——数据指向的问题（紧）与消费者实际投诉（松）相反，导致整个根因归因不可信，进而影响纠正措施的合理性论证。
- **修正方向**：校对版型臀腰差与人体臀腰差的数值关系，使数字、投诉方向和结论三者一致；若原始消费者投诉确实是臀部偏松，则版型臀腰差应大于人体臀腰差（数字需对调或重新取值）。
- **复核**：已确认 case.md 第 36 行原文存在。

---

### F-02 [Major｜已证实] APP-014 failureModes 标注为"tear-strength"，与案例实际失效模式（透光性）无关

- **位置**：`staging/APP/APP-014_crepe-skirt-transparency/case.json:11-13`
- **原文**：`"failureModes": ["tear-strength"]`
- **问题**：案例全文讨论的是面料遮蔽性/不透光率不足，从未涉及撕破强力测试或撕破失效。taxonomy.json 中无现成的"transparency"或"opacity"失效模式，但选用"tear-strength"属于张冠李戴。GOV-06 要求"标题、分类、阶段与内容一致"。
- **影响**：按 failureModes 检索或汇总时，该案例会被错误归入撕破强力类。
- **修正方向**：在 taxonomy.json 中注册合适的 failureMode（如"opacity"），再引用。
- **复核**：已确认 case.json 第 11 行 failureModes 存在。

---

### F-03 [Major｜已证实] APP-016 failureModes 标注为"pilling"，与案例实际失效模式（刺痒感）无关

- **位置**：`staging/APP/APP-016_alpaca-turtleneck-itchiness/case.json:11-13`
- **原文**：`"failureModes": ["pilling"]`
- **问题**：案例全文讨论的是纤维直径分布尾端粗纤维（>30 μm）引起的皮肤刺痒感，从未涉及起毛起球。"pilling"与纤维刺痒是不同的失效机理。GOV-06 要求分类与内容一致。
- **影响**：案例被错误归类，影响检索和统计。
- **修正方向**：在 taxonomy.json 中注册适合的 failureMode（如"prickle"），再引用。
- **复核**：已确认 case.json 第 11 行 failureModes 存在。

---

### F-04 [Major｜已证实] 全部 10 个案例共使用 19 个未注册的 metric ID

- **位置**：10 个 case.json 各自的 `metrics[].metric` 字段
- **涉及指标**（HT 侧 9 个 + APP 侧 10 个，去重后 19 个）：
  - HT-013: `touch-complaint-rate`, `hand-feel-score`
  - HT-014: `down-leakage-complaint-rate`, `downproof-air-permeability`
  - HT-015: `loft-complaint-rate`, `loft-retention-pct`
  - HT-016: `noise-complaint-rate`（`hydrostatic-mm` 已注册，OK）
  - HT-017: `thin-complaint-rate`, `fabric-gsm`
  - APP-013: `size-exchange-rate`（`fit-return-rate` 已注册但语义错配，见 F-08）
  - APP-014: `opacity-pct`
  - APP-015: `seam-slippage-mm`, `seam-break-force-N`（注册表有 `seam-break-force-lbf`，单位不一致）
  - APP-016: `prickle-factor-pct`, `fiber-diameter-cv-pct`, `itch-return-rate`
  - APP-017: `dimensional-change-pct`, `felting-shrinkage-pct`, `shrinkage-return-rate`
- **问题**：GOV-03 规定"指标定义的唯一来源是 `registry/metrics.json`"，GOV-02 section 3.3 要求所有 `case.json.metrics` 使用注册 ID。案例迁入 `cases/` 后将无法通过校验。
- **修正方向**：在 `registry/metrics.json` 中逐一登记所需指标（含 label、unit、type、direction、cpkAllowed、definition），再在 case.json 中引用。
- **复核**：已用脚本逐一比对 registry/metrics.json 中 57 个已登记指标，确认 19 个不存在。

---

### F-05 [Major｜已证实] HT-013 引用未注册标准 AATCC-TM202

- **位置**：`staging/HT/HT-013_percale-sheet-rough-feel/case.json:25`
- **原文**：`"standards": ["AATCC-TM202"]`
- **问题**：`registry/standards.json` 中无 `AATCC-TM202` 条目。GOV-02 section 3.2 规定"只能引用 `registry/standards.json` 中存在的方法"。此外，叙述中将 AATCC TM 202 称为"Handle-O-Meter 柔软度评分（AATCC TM 202 改良），5 分制"——TM 202 的输出为仪器相对手感值 (RHV)，并非 1-5 等级评分。
- **修正方向**：在标准注册表中登记 AATCC TM 202；叙述中写清使用的是内部改良方法并注明与原标准的差异。
- **复核**：已确认 case.json 第 25 行原文存在。

---

### F-06 [Major｜很可能] HT-016 改变 TPU 膜厚度但未提及 16 CFR 1632 阴燃要求

- **位置**：`staging/HT/HT-016_mattress-protector-noise/case.json:26`（`"regulations": []`）及 `case.md` 全文
- **问题**：该产品为防水床垫护垫，行业通常按 16 CFR 1632 适用处理。改善措施将 TPU 膜从 0.025mm 减薄至 0.018mm（减幅 28%），膜材变更可能影响阴燃隔热行为。本库同类案例 HT-005 在其 `regulations` 中明确引用 `CFR-16-1632` 并做了原型测试补测，构成先例。
- **修正方向**：在 regulations 中引用 `CFR-16-1632`；叙述中至少一句提及膜材变更后需按 16 CFR 1632 做原型测试验证。
- **复核**：已确认 case.json 第 26 行 regulations 为空数组。

---

## Minor 发现

### F-07 [Minor｜已证实] APP-013 使用 fit-return-rate 指标，但该指标定义为床垫/内芯适配退货率

- **位置**：`staging/APP/APP-013_rigid-jeans-fit-inconsistency/case.json:33`
- **问题**：registry/metrics.json 中 `fit-return-rate` 的定义为"原因编码为床垫/内芯适配的退货件数 / 售出件数"，适用于家纺。案例应使用已注册的 `size-return-rate`。
- **修正方向**：将 metric 改为 `size-return-rate`。

### F-08 [Minor｜已证实] APP-015 STAR 使用"投诉归零"措辞，属于绝对化结果表述

- **位置**：`staging/APP/APP-015_silk-pants-seam-failure/case.md` 第五节 STAR Result
- **原文**：「接缝撕裂投诉归零」
- **问题**：GOV-02 3.6 禁止"零投诉"类表述。STAR 去除了观察期限定，变成绝对化声明。
- **修正方向**：改为"10 周观察期内接缝撕裂相关新增评论 0 条"。

### F-09 [Minor｜很可能] APP-017 涉及洗涤标签合规但未引用 FTC-423（16 CFR 423）

- **位置**：`staging/APP/APP-017_cashmere-tee-shrinkage/case.json:27`（regulations 为空）
- **问题**：产品标注 Hand Wash 但手洗后经向缩率 -8.5%，远超消费者合理预期。16 CFR 423.6(c) 要求洗涤保养指令须有"合理依据"。案例将此仅作为质量问题讨论，未提及法规依据。
- **修正方向**：在 regulations 中加入 `FTC-423`，叙述中说明原洗涤标签合规风险。

### F-10 [Minor｜已证实] APP-014 引用不明确的"AATCC 评估方法"测量不透光率，无对应标准

- **位置**：`staging/APP/APP-014_crepe-skirt-transparency/case.md` 第四节 Do 步骤
- **原文**：「按 AATCC 评估方法测量不透光率」
- **问题**：AATCC 标准体系中没有专门针对纺织品不透光率的测试方法。case.json 的 standards 数组为空。
- **修正方向**：明确测试方法编号（如 ASTM D4907 或内部方法），在标准注册表登记后引用。

### F-11 [Minor｜已证实] HT-013 叙述与 STAR 均缺少成本或代价说明

- **位置**：`staging/HT/HT-013_percale-sheet-rough-feel/case.md` STAR 部分及全文
- **问题**：GOV-02 section 3.7 要求"Result 同时写清代价"。优化退浆 + 生物抛光是额外湿处理工序，必然增加成本，但案例未做任何成本说明。对比其余 4 个 HT 案例均提及了 FOB 增加幅度。
- **修正方向**：补充工艺改善带来的 FOB 变化。

### F-12 [Minor｜已证实] 五个 APP 案例 STAR Result 均未写明改进代价（GOV-02 3.7）

- **位置**：五个 APP case.md 的 STAR Result 部分
- **问题**：GOV-02 3.7 要求 Result 同时写清代价。五个 STAR Result 均只列改善数字。各案例叙述正文中存在代价信息但未进入 STAR。
- **修正方向**：每个 STAR Result 补充一句主要代价。

### F-13 [Minor｜已证实] HT-016 静水压测试未注明测试条件

- **位置**：`staging/HT/HT-016_mattress-protector-noise/case.md:82, 102`
- **问题**：registry/metrics.json 中 `hydrostatic-mm` 的定义要求注明"平面或接缝、洗前或洗后"。案例既未说明取样位置也未说明洗涤状态。
- **修正方向**：注明测试取样位置和洗涤状态。

### F-14 [Minor｜已证实] 全部 10 个案例的 review.notes 包含真实品牌名 "Quince"

- **位置**：10 个 case.json 各自的 `review.notes` 字段
- **原文**：「基于 Quince 真实消费者评论数据的 CI 案例草稿，待审计」
- **问题**：GOV-02 section 1 规定不出现真实品牌名。provenance 为 `composite`（去标识化合成），叙述中正确使用匿名表述，但 case.json 的 review.notes 直接写出了 "Quince"。
- **修正方向**：将品牌名替换为通用描述。

### F-15 [Minor｜已证实] APP-015 使用 Martindale 磨耗作为接缝穿着模拟的表述不清

- **位置**：`staging/APP/APP-015_silk-pants-seam-failure/case.md` 第四节 Check 步骤
- **原文**：「穿着模拟测试（Martindale 磨耗 + 拉伸循环 500 次）后缝线无脱出」
- **问题**：Martindale 磨耗是面料表面测试，非接缝测试。当前写法将二者合为一个括号内，读者可能理解为 Martindale 用于接缝测试。

### F-16 [Minor] APP-016 叙述引用 IWTO-47 未在标准注册表登记

- **位置**：`staging/APP/APP-016_alpaca-turtleneck-itchiness/case.md` 第二节
- **原文**：「对 3 批来料进行纤维直径检测（IWTO-47 / 光学纤维直径分析仪）」
- **修正方向**：在 registry/standards.json 中登记 IWTO-47。

---

## Observation

### F-17 [Observation] 7 个案例的 failureModes 借用了不精确的 taxonomy 编码

HT-013 `"pilling"`（实际为手感粗糙）、HT-015 `"fill-migration"`（实际为蓬松度损失）、HT-016 `"waterproofing"`（实际为异响）、HT-017 `"tear-strength"`（实际为克重不足）、APP-014 `"tear-strength"`（实际为透光）、APP-016 `"pilling"`（实际为刺痒）。其中 APP-014 和 APP-016 因差异过大已升级为 Major（F-02/F-03）。建议在 taxonomy.json 中增加 `hand-feel`、`noise`、`loft-loss`、`weight-deficiency`、`opacity`、`prickle` 等编码。

### F-18 [Observation] HT-016 DOE 主效应百分比之和恰好 100%，未说明交互效应

三个主效应 45%+30%+25%=100%，在 2^3 全因子 DOE 中交互效应为零不太常见。建议补充交互项说明或注明"此处仅报告主效应"。

### F-19 [Observation] HT-014 / HT-015 羽绒产品材料变更后未提及标签与声明合规

两个案例均涉及羽绒填充物规格重大变更，但未提及 filling law label 注册信息的更新（本库 HT-004 有先例引用 `FTC-ACT-5` 和 `STATE-LAW-LABEL`）。

### F-20 [Observation] HT-014 / HT-015 绒子含量与标称 Fill Power 的对应关系需核实

当绒子含量分别只有 82-85% 和 80-83% 时，标称的 750+ FP 和 700+ FP 是否经过批次检验证实？在商业实践中，如此低的绒子含量比很少与 700+ FP 并存。

### F-21 [Observation] APP-015 使用 Martindale 磨耗 + 拉伸循环的组合测试需明确

若为两个独立测试，应分开描述并说明各自目的。

---

## 需要作者补充的信息

1. **APP-013**：版型臀腰差 25 cm 与人体臀腰差 28-30 cm 的比较口径是否一致？请修正使数字、投诉方向和结论三者一致。
2. **APP-014**：不透光率具体测试方法编号和条件？
3. **APP-015**：Martindale + 拉伸循环是两个独立测试还是一个组合测试？
4. **HT-013**：Handle-O-Meter "5 分制"是否为内部自定义？
5. **HT-014/HT-015**：改善前实际 Fill Power 测试结果？
6. **HT-016**：静水压测试取样位置与洗涤状态？

---

## 已核对范围（未发现问题）

- 叙述数字与 case.json 指标值的一致性
- Pareto 表格算术正确性
- 根因贡献度加总（标注为估计值，合理）
- 编辑规则禁用表述扫描（STAR 中一处已报告）
- 案例 ID 与既有 cases/ 无冲突
- 观察期长度（8-16 周，满足 GOV-03 要求）
- STAR 讲稿数字与叙述正文一致性
- ci 类型的必备章节标记（背景、根因、验证、STAR 均存在）
- ci 类型无需 ledger 和 disposition（全部为 null，合规）
- 技术机理正确性（除 APP-013 逻辑方向外，其余案例的材料学与纺织工艺阐述均成立）
