# 审计报告：Frameworks (FW-QMM / FW-COQ / FW-SQA / FW-QDA) 与 Reference (REF-CPSIA)

- 审计日期：2026-10-30
- 审计范围：`frameworks/quality-maturity-model.md`、`frameworks/cost-of-quality.md`、`frameworks/supplier-quality-architecture.md`、`frameworks/quality-data-architecture.md`、`references/cpsia-flammability-guide.md`
- 校验器结果：错误 0，警告 23（均为法规条目核实日期过期，与本次审计范围无直接关系）
- 发现汇总：Critical 2 / Major 4 / Minor 4 / Observation 1

---

## 发现

### F-01 [Critical｜已证实] REF-CPSIA 邻苯二甲酸酯适用范围严重扩大

- **位置**：`references/cpsia-flammability-guide.md:27`（Sec. 1.1 表格 Sec. 106 行）
- **原文**：「Sec. 106 | 邻苯二甲酸酯 | **12 岁及以下儿童产品**」
- **问题**：16 CFR 1307 的适用范围是"children's toys and child care articles"（儿童玩具与儿童护理用品），不是全部"12 岁及以下儿童产品"。普通童装不在联邦邻苯二甲酸酯法定管辖范围内（仅按客户 RSL）。`registry/regulations.json` 条目 CFR-16-1307 正确写明"儿童玩具与儿童护理用品（含 3 岁及以下睡衣、围兜）"及"普通童装不在法定范围，按客户 RSL"。
- **依据**：16 CFR 1307.1 原文及 CPSC 2017 年终版规则（82 FR 49938）明确将范围限定为 children's toys and child care articles。REF-CPSIA 的描述与自身声明的"以注册表为准"原则矛盾。
- **影响**：读者可能误认为全部童装必须进行邻苯第三方测试并纳入 CPC，增加不必要的测试成本并错误理解合规义务。
- **修正方向**：将适用范围改为"儿童玩具与儿童护理用品"，并注明普通童装按客户 RSL，与注册表一致。

---

### F-02 [Critical｜已证实] REF-CPSIA 绳带法规用年龄替代尺码，可能导致错误判定

- **位置**：`references/cpsia-flammability-guide.md:118-119`（Sec. 3.4 绳带安全）
- **原文**：「**2 岁至 12 岁**儿童外衣上衣的帽子和颈部区域**禁止拉绳**」「**2 岁至 16 岁**儿童外衣下摆和底部拉绳不得超出服装底部」
- **问题**：16 CFR 1120.3 使用**尺码**（sizes 2T–12 / 2T–16）而非**年龄**作为适用依据。尺码与年龄并非直接对应关系（CPSC FAQ 明确指出 sizes 2T–12 对应的年龄约为 18 个月–10 岁，而非"2 岁至 12 岁"）。`registry/regulations.json` 条目 CFR-16-1120 正确使用"2T–12 码""2T–16 码"。
- **依据**：16 CFR 1120.3 原文及 CPSC FAQ。
- **影响**：标注 L 码（等同 12 码）的服装如果只看年龄可能被排除在管辖范围外；或者生产尺码 14 但标注年龄"12 岁"的产品可能被错误纳入风帽/颈部禁令。
- **修正方向**：将"岁"改为"码"（2T–12 码 / 2T–16 码），与注册表一致。

---

### F-03 [Major｜已证实] REF-CPSIA 邻苯二甲酸酯"可口接触部件额外限制"为旧规描述

- **位置**：`references/cpsia-flammability-guide.md:27`（Sec. 1.1 表格 Sec. 106 行）
- **原文**：「DINP, DIBP, DPENP, DHEXP, DCHP: ≤ 1,000 ppm（**可口接触部件额外限制**）」
- **问题**：2017 年 CPSC 终版规则（effective 2018-04-25）取消了 DINP 仅限"可放入口中的玩具"的旧临时规则区分，将全部 8 种邻苯统一适用于所有 children's toys and child care articles，无"可口接触"附加条件。`registry/regulations.json` 条目 CFR-16-1307 正确写为"8 种邻苯各 ≤ 0.1%"，无可口接触区分。
- **依据**：82 FR 49938（2017-10-27 Federal Register）终版规则。
- **影响**：读者可能误以为第二组邻苯（含 DINP）对非可口部件可以不测试。
- **修正方向**：删除"可口接触部件额外限制"注释，统一表述为全部适用于法定范围内的 children's toys and child care articles。

---

### F-04 [Major｜已证实] REF-CPSIA 护理标签合理依据被窄化为"测试验证"

- **位置**：`references/cpsia-flammability-guide.md:107`（Sec. 3.2 护理标签）
- **原文**：「标签方法**必须经过测试验证**——品牌对护理标签的准确性负责」
- **问题**：16 CFR 423.6(c) 要求的是"reasonable basis"（合理依据），可以是测试、可靠证据、技术文献或行业知识，不要求必须测试。`registry/regulations.json` 条目 FTC-423 正确写明"可为测试、可靠证据、技术文献或行业知识，不要求第三方，未规定洗涤次数"。
- **依据**：16 CFR 423.6(c) 原文。
- **影响**：读者可能错误地要求所有护理标签都必须有实验室测试报告支撑，导致不必要的成本和流程负担。属于 GOV-02 §3.1"写清楚要求属于哪一类"的违反。
- **修正方向**：改为"须有合理依据（可为测试、技术文献或行业知识）"，与注册表一致。

---

### F-05 [Major｜已证实] REF-CPSIA 儿童睡衣单个试样炭长判据错误（≤ 10 vs < 10）

- **位置**：`references/cpsia-flammability-guide.md:73`（Sec. 2.2 表格"合格标准"行）
- **原文**：「5 个试样的平均 char length ≤ 7 英寸，且**单个试样 ≤ 10 英寸**」
- **问题**：16 CFR 1615.4(b)(2)(ii) 原文为 "No individual specimen shall have a char length of 10.0 inches"，即 char length 达到 10 英寸（全长炭化）即不合格。"≤ 10 英寸"意味着 10.0 英寸合格，放宽了判据。`registry/regulations.json` 正确表述为"单块不得全长炭化"。
- **依据**：16 CFR 1615.4(b)(2)(ii)；试样长度为 10 英寸，char length of 10 inches = 全长炭化 = 不合格。
- **影响**：如果测试得到恰好 10.0 英寸的炭长，按本指南判为合格，实际违反法规。
- **修正方向**：改为"单个试样不得全长炭化（即 char length 不得达到 10 英寸）"。

---

### F-06 [Major｜已证实] FW-SQA 与 FW-QDA 将 SYS-002 错误描述为"FTR 度量"

- **位置**：`frameworks/supplier-quality-architecture.md:167`、`frameworks/quality-data-architecture.md:62`、`frameworks/quality-data-architecture.md:131`
- **原文**：
  - FW-SQA:167「质量数据治理 | [SYS-002](case:SYS-002) FTR 度量」
  - FW-QDA:62「[SYS-002](case:SYS-002)」用于 FTR 行
  - FW-QDA:131「参考 [SYS-002](case:SYS-002) 中 FTR 统一口径的实践」
- **问题**：SYS-002 的实际标题是"COPQ 核算、故障成本削减与供应商追偿"，其 case.md 中不包含任何 FTR 相关内容。FTR 口径的讨论实际上不在 SYS-002 中。
- **依据**：`cases/SYS/SYS-002_copq-accounting-claims/case.json` 标题为"COPQ 核算、故障成本削减与供应商追偿"；全文搜索 SYS-002 case.md 未发现 "FTR" 或 "first time right"。
- **影响**：读者按链接跳转后找不到 FTR 相关内容，降低文档可信度。
- **修正方向**：核实 FTR 口径讨论实际位于哪个案例（可能是 SYS-001 或其他），修正链接和描述文字。

---

### F-07 [Minor｜已证实] REF-CPSIA 16 CFR 1610 Class 2 描述不准确

- **位置**：`references/cpsia-flammability-guide.md:61`（Sec. 2.1 表格"分类"行）
- **原文**：「Class 2（中度可燃性）— **仅限大面积面料需提示**」
- **问题**：16 CFR 1610 中 Class 2 仅适用于起绒面料（raised-fiber-surface textiles），非"大面积面料"。平面织物无 Class 2 分类。Class 2 起绒面料可以销售，法规未要求特定"提示"。"大面积面料"（large-area fabrics）与"起绒面料"（raised-surface textiles）是不同概念。
- **依据**：16 CFR 1610.4 定义。
- **影响**：读者可能误解 Class 2 的适用对象和处置要求。
- **修正方向**：改为"Class 2 仅适用于起绒面料，可销售"。

---

### F-08 [Minor｜很可能] REF-CPSIA 儿童睡衣适用范围先写年龄后补尺码，易误导

- **位置**：`references/cpsia-flammability-guide.md:70`（Sec. 2.2 表格"适用范围"行）
- **原文**：「**0–14 岁**儿童睡衣（1615: 0–6X 码；1616: 7–14 码）」
- **问题**：16 CFR 1615/1616 以尺码而非年龄界定适用范围。`registry/regulations.json` 正确标注"儿童睡衣（按尺码）"。虽然括号内给出了尺码，但主句用"0–14 岁"可能让读者认为年龄是判定依据。
- **依据**：registry/regulations.json 条目 CFR-16-1615-1616。
- **影响**：轻度误导，但因尺码信息已在括号中提供，实际影响有限。
- **修正方向**：主句改为以尺码为主（"0–6X 码 / 7–14 码儿童睡衣"），年龄作为参考放在括号中。

---

### F-09 [Minor｜很可能] REF-CPSIA 测试矩阵甲醛行未区分要求来源

- **位置**：`references/cpsia-flammability-guide.md:142`（Sec. 4 测试矩阵"甲醛"行）
- **原文**：「甲醛 | 必测 | — | 必测 | **全部面料**」
- **问题**：美国联邦层面不存在针对纺织品甲醛含量的法定限值（`registry/regulations.json` 中无甲醛条目）。甲醛测试通常是客户要求或出口至有法定限值的市场（EU、日本、中国）的需要。本指南标题为"CPSIA 与燃烧性法规快速参考指南"，测试矩阵中甲醛行标注"全部面料"且"必测"，未区分这是客户要求而非联邦法规要求，违反 GOV-02 §3.1（要求的来源必须写清楚）。
- **依据**：`registry/regulations.json` 全文搜索无甲醛/formaldehyde 相关条目。
- **影响**：读者可能误认为甲醛测试是美国联邦法定要求。
- **修正方向**：在备注列注明"无联邦限值，按客户要求或出口目的地法规"。

---

### F-10 [Minor｜很可能] REF-CPSIA 测试矩阵 PFAS 备注仅写"拒水产品"，范围偏窄

- **位置**：`references/cpsia-flammability-guide.md:143`（Sec. 4 测试矩阵"PFAS"行）
- **原文**：「PFAS（加州市场）| 必测 | — | 必测 | **拒水产品**」
- **问题**：加州 AB 1817 适用于所有有意添加 PFAS 的纺织品，不限于拒水产品。防污、防油处理也可能使用 PFAS。`registry/regulations.json` 条目 CA-AB1817 的适用范围写的是"纺织品"，无"拒水"限定。
- **依据**：AB 1817 Section 108610(a) 原文。
- **影响**：非拒水但含 PFAS 处理的纺织品（如防污整理）可能被遗漏。
- **修正方向**：备注改为"含 PFAS 处理的纺织品（含拒水、防污等）"。

---

### F-11 [Observation] FW-QDA "退货质量率"未使用注册表标准指标名称

- **位置**：`frameworks/quality-data-architecture.md:63`（Sec. 3.1 结果指标表格）
- **原文**：「**退货质量率** | 因质量原因退货的比例 | 质量退货件数 / 发货总件数」
- **问题**：`registry/metrics.json` 中对应指标为 `quality-return-rate`，标准名称是"质量原因退货率"。FW-QDA 使用"退货质量率"，名称不同。此外分母写为"发货总件数"而非注册表定义的"售出件数"，口径有细微差异（发货 vs 售出）。
- **依据**：`registry/metrics.json` 条目 `quality-return-rate`。
- **影响**：不影响框架的概念性价值，但与注册表不一致时容易引起"用发货还是售出做分母"的争议。
- **修正方向**：使用注册表标准名称"质量原因退货率"，分母统一为"售出件数"或注明差异。

---

## 需要作者补充的信息

1. **F-06**：FTR 口径统一的实践讨论实际在哪个案例中？是否应链接到 SYS-001（DQA 自检认证）或其他案例？
2. **REF-CPSIA Sec. 2.2 紧身合体豁免**（line 75）：「不含易燃面料（如聚酯纤维起绒）」——16 CFR 1615/1616 紧身合体豁免的面料限制条件的准确表述是什么？建议对照 16 CFR 1615.1(c) 原文核实后补充。

---

## 已核对范围

以下维度已逐项核对，未发现需要报告的问题：

- **交叉引用存在性**：五个文件中全部 `(case:*)` 和 `(doc:*)` 引用的案例 ID 和文档 ID 均在案例库中实际存在
- **FW-COQ 损失金额一致性**：RM-005 ($76,520) 和 RM-006 ($124,500) 的金额与对应 case.json 的 `ledger.totalUsd` 一致
- **FW-COQ COQ 四分类百分比**：Level 1/3/5 各行预防+鉴定+内部失败+外部失败=100%，量级符合质量管理文献常见水平
- **FW-QMM 成熟度模型结构**：五级与 CMMI 框架对应合理，各维度从 Level 1 到 Level 5 的递进在逻辑上成立
- **FW-SQA 供应商生命周期五阶段**：寻源→准入→监控→发展→退出的逻辑完整
- **编辑规则**：五个文件未触发 `editorial-rules.json` 中的禁用表述（"100% 检验"用于描述检验强度而非结果声明，属于合理用法）
- **品牌名单**：五个文件未出现 `brandWatchlist` 中的真实品牌名
