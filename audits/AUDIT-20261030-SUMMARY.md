# 审计汇总报告 — 2026-10-30 新增内容批次

- 审计日期：2026-10-30
- 校验器结果：`npm run validate` → **0 errors**, 23 warnings（均为已有法规核实过期，不在本次审计范围）
- 审计范围：6 案例 + 4 Playbooks + 4 SOPs + 4 Frameworks + 1 Reference = **19 个文件**

## 汇总统计

| 审计组 | Critical | Major | Minor | Observation | 报告文件 |
|--------|----------|-------|-------|-------------|----------|
| APP-011 / APP-012 | 0 | 0 | 4 | 2 | `AUDIT-20261030-APP-011-012.md` |
| HT-011 / HT-012 | 0 | 0 | 7 | 2 | `AUDIT-20261030-HT-011-012.md` |
| RM-009 / RM-010 | 0 | 0 | 5 | 4 | `AUDIT-20261030-RM-009-010.md` |
| SOPs (IQC/RCL/8D/PPM) | 0 | 1 | 2 | 0 | `AUDIT-20261030-sops.md` |
| Playbooks (SPC/MSA/AQL/DOE) | 0 | 0 | 3 | 0 | `AUDIT-20261030-playbooks.md` |
| Frameworks + REF-CPSIA | 2 | 4 | 4 | 1 | `AUDIT-20261030-frameworks-refs.md` |
| **合计** | **2** | **5** | **25** | **9** | — |

## Critical 发现（2 条，均在 REF-CPSIA）

1. **REF-CPSIA F-01**：邻苯二甲酸酯适用范围写成"12 岁及以下儿童产品"，实际仅限"儿童玩具与儿童护理用品"（16 CFR 1307），可能导致普通童装被错误要求邻苯测试。
2. **REF-CPSIA F-02**：绳带法规用年龄（2–12 岁/2–16 岁）替代法定尺码（2T–12 码/2T–16 码），可能导致产品被错误纳入或排除管辖范围。

## Major 发现（5 条）

3. **REF-CPSIA F-03**：邻苯"可口接触部件额外限制"为 2018 年前旧规描述，现已统一适用。
4. **REF-CPSIA F-04**：护理标签 reasonable basis 被窄化为"必须经过测试验证"，实际可含技术文献或行业知识。
5. **REF-CPSIA F-05**：儿童睡衣单个试样炭长判据写"≤ 10 英寸"，实际 10 英寸=全长炭化=不合格（应为 < 10）。
6. **SOP-IQC F-01**：纽扣拉力测试引用 ASTM D7138（合成纤维熔点测定），正确标准应为 ASTM D7842（纽扣附着强力）。
7. **FW-SQA/FW-QDA F-06**：将 SYS-002（COPQ 核算）错误描述为"FTR 度量"，SYS-002 实际不含 FTR 内容。

## Minor 发现（25 条）— 按主题分组

### STAR 讲稿问题（6 条）
- APP-011 F-02: STAR 中 FTR 86%/93% 为四舍五入，正文为 86.3%/93.1%
- APP-011 F-03: STAR Result 未写明代价
- APP-012 F-01: STAR 写"8 项必检清单"，正文实为 9 项
- APP-012 F-04: STAR Result 未写明代价
- HT-011 F-05: STAR Result 未写出代价/投入
- HT-012 F-06: STAR Result 未写出代价/投入

### 指标/数据一致性问题（5 条）
- RM-009 F-01: ftr-audited 用于来料合格率，与注册表"终检"定义不匹配
- RM-009 F-03: 改善后 Cpk 跨厂平均值缺乏可验证性（厂 B/C 数据缺失）
- RM-010 F-05: 剥离强力 6.0 N/cm 最低要求未注明来源类别
- HT-011 F-04: qa-cost-net 实际仅测第三方测试费，窄于注册表全口径定义
- HT-012 F-07: total-return-rate 作为唯一 headline 指标，GOV-03 规定不得单独作为质量 KPI

### 标准/法规引用问题（5 条）
- HT-011 F-01: AATCC 20/20A 不在 registry/standards.json 中
- HT-011 F-02: case.json standards 与叙述测试矩阵不一致
- HT-011 F-03: case.json regulations 缺少 CFR-16-1610
- RM-010 F-04: ASTM D5035 未注册且 case.json standards 为空
- SOP-RCL F-02: 16 CFR 1115.13(d) 应为 (c)

### Playbook 内部一致性问题（3 条）
- PB-SPC F-01: 引用 GOV-03 §4（损失台账），应为 §5（过程能力）
- PB-SPC/PB-DOE F-02: MSA ≤ 30% 简化为"合格"，与 PB-MSA 三级判定不一致
- PB-AQL F-03: Z1.4 暂停条件描述可能不准确（"连续 5 批拒收" vs "5 批仍处于 Tightened"）

### REF-CPSIA 技术细节（4 条）
- F-07: Class 2 描述"大面积面料"应为"起绒面料"
- F-08: 儿童睡衣范围先写年龄后补尺码，易误导
- F-09: 甲醛行未区分是客户要求而非联邦法规
- F-10: PFAS 备注仅写"拒水产品"，AB 1817 适用范围更广

### 其他（2 条）
- RM-009 F-02: MSA ≤ 30% 边际阈值未说明选择理由
- SOP-PPM F-03: ΔE > 1.0 未指定色差公式和光源条件

## Observation（9 条）

- APP-011 F-05: case.json 列出 ASTM-D5585 但叙述未提及
- APP-012 F-06: "产前阶段拦截率"无注册表 metric ID
- RM-009 F-06: STAR Result 未提及代价
- RM-010 F-07: STAR Result 未提及首季清理成本
- RM-010 F-08: 摘要"消除"措辞与实际结果（6.2→1.1，非归零）不符
- RM-010 F-09: ftr-audited 备注措辞易引起歧义
- HT-011 F-08: 床单矩阵 CPSIA 铅测试行未限定仅适用于儿童产品线
- HT-012 F-09: 质量相关退货占比 38% 未纳入 case.json metrics 结构化追踪
- FW-QDA F-11: "退货质量率"名称和分母与注册表不一致

## 需要作者补充的信息

1. RM-009：厂 B 和厂 C 改善后的克重 Cpk 与色差 Cpk 各是多少？
2. RM-010：6.0 N/cm 剥离强力最低要求的来源是客户规格、品牌内部标准还是供应商推荐值？
3. FW-SQA/FW-QDA F-06：FTR 口径统一的实践讨论实际在哪个案例中？
4. PB-AQL F-03：请核对 ANSI/ASQ Z1.4-2003 原文确认 Discontinuance 的准确触发条件。

## 优先修复建议

1. **立即修复**（Critical + Major = 7 条）：REF-CPSIA 的 5 条法规错误 + SOP-IQC 标准号错误 + FW-SQA/FW-QDA 案例引用错误
2. **下轮修复**（Minor = 25 条）：STAR 讲稿代价补充、指标口径对齐、标准注册补全
3. **可选改进**（Observation = 9 条）：指标注册、措辞优化
