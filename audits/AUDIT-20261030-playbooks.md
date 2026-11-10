# 审计报告：Playbooks PB-SPC / PB-MSA / PB-AQL / PB-DOE
- 审计日期：2026-10-30
- 审计范围：playbooks/spc-cpk.md (PB-SPC)、playbooks/msa-gage-rr.md (PB-MSA)、playbooks/aql-sampling.md (PB-AQL)、playbooks/doe-experiment-design.md (PB-DOE)
- 校验器结果：错误 0，警告 23（均与本次审计范围无关，属案例法规核实过期警告）
- 发现汇总：Critical 0 / Major 0 / Minor 3 / Observation 0

## 发现

### F-01 [Minor｜已证实] PB-SPC 引用 GOV-03 章节号错误

- **位置**：`playbooks/spc-cpk.md:29`
- **原文**：「**使用纪律**（GOV-02 §3.3、GOV-03 §4）」
- **问题**：GOV-03 §4 是"损失台账（case.json → ledger）"，Cpk 与过程能力的规则在 GOV-03 §5"过程能力"。读者按此引用跳转将找到无关内容。
- **依据**：GOV-03 正文标题：§1 退货类指标、§2 FTR、§3 质量成本、§4 损失台账、§5 过程能力、§6 小样本与比率、§7 观察期。
- **影响**：使用者按引用查找 Cpk 规则时会被误导到损失台账章节。
- **修正方向**：将"GOV-03 §4"改为"GOV-03 §5"。

---

### F-02 [Minor｜已证实] PB-SPC 将 MSA 合格阈值简化为 ≤ 30%，与 GOV-03 和 PB-MSA 的三级判定标准不一致

- **位置**：`playbooks/spc-cpk.md:31`、`playbooks/spc-cpk.md:105`；另见 `playbooks/doe-experiment-design.md:167`
- **原文**：「MSA 结果（Gage R&R % Study Var ≤ 30%）」（第 31 行）；「MSA 已通过（Gage R&R % Study Var ≤ 30%，参考 PB-MSA）」（第 105 行）；「必须确认测量系统合格（GRR ≤ 30%）」（PB-DOE 第 167 行）
- **问题**：GOV-03 §5 写明"%GRR 一般 < 10%，10–30% 需说明"；PB-MSA §3.2 将判定分为三级（≤ 10% 合格、10–30% 边界需说明、> 30% 不合格）。PB-SPC 和 PB-DOE 将 ≤ 30% 一律表述为"已通过/合格"，等于把 GOV-03 定义的"边界、需额外说明"区间默认为通过，可能导致使用者在 %GRR 处于 10–30% 时跳过说明义务。
- **依据**：GOV-03 第 43 行原文；PB-MSA 第 53–61 行三级判定表。
- **影响**：Cpk 前提条件的表述不够严谨；内行追问时会发现 playbook 之间自相矛盾。
- **修正方向**：在 PB-SPC 和 PB-DOE 中将阈值表述与 GOV-03 §5 / PB-MSA §3.2 的三级体系保持一致，写明 10–30% 区间需要说明理由。

---

### F-03 [Minor｜需核实] PB-AQL 中 Z1.4 暂停检验（Discontinuance）条件描述可能不准确

- **位置**：`playbooks/aql-sampling.md:71`
- **原文**：「Tightened → 暂停: Tightened 下连续 5 批拒收 → 暂停接单」
- **问题**：多个参考来源（SQC Online、质量工程教材）将 Z1.4 / MIL-STD-105E 的暂停检验条件描述为"一定数量的连续批次处于 Tightened 状态而未满足切回 Normal 的条件"，而非"连续 N 批拒收"。两者有实质区别：在 Tightened 下仍可能有批次被接收但尚未凑够 5 批连续接收来切回 Normal，此时这些被接收的批次也计入"仍处于 Tightened"的批次数。至于触发数量，部分来源写 5 批、部分写 10 批，可能与标准版本或引用的具体条款有关。
- **依据**：SQC Online (sqconline.com/switching-rules-mil-std-105e-z14) 描述为"5 consecutive batches remain on tightened inspection"（不是"5 consecutive rejections"）。另有参考来源写 10 批。
- **影响**：实施切换规则的人员若按"连续 5 批拒收才暂停"操作，可能在本应暂停的情况下继续接单。
- **修正方向**：核对 ANSI/ASQ Z1.4-2003 (R2018) 原文 Section 9 的具体条款，修正暂停条件的描述，区分"拒收"与"仍处于 Tightened 状态"。

---

## 需要作者补充的信息

1. F-03：请核对手边的 ANSI/ASQ Z1.4-2003 (R2018) 原文，确认 Discontinuance 的准确触发条件和批次数量。

## 已核对范围

以下维度已逐项核对，未发现需报告的问题：
- 四份 playbook 中所有案例交叉引用（case:RM-001, RM-006, RM-007, RM-008, APP-001, APP-009, HT-003, HT-007, SYS-001, SYS-004, SYS-009）均在 cases/ 目录中存在；
- 所有文档交叉引用（doc:PB-MSA, doc:PB-SPC, doc:PB-FMEA, doc:PB-RCA, doc:SOP-DFQ）均有对应文件且 ID 匹配；
- PB-SPC 的 SPC 常数（A2, D3, D4, d2, E2/2.66, D4(n=2)/3.267）均与标准表一致；
- PB-SPC 的 Cpk 公式、控制图选择逻辑、判稳规则（Western Electric）、Cpk 解读等级划分技术上正确；
- PB-MSA 的 Gage R&R ANOVA 法设计、ndc 公式、属性一致性分析流程、kappa 阈值、破坏性测试嵌套设计说明技术上正确；
- PB-AQL 的 Z1.4 样本量代码表（抽查了 Code G/J/K/L/M 的 Ac/Re 值）与标准表一致；Normal→Tightened 和 Tightened→Normal 的切换条件正确；四分制扣分规则与 ASTM D5430 和 registry/standards.json 一致；OC 曲线概率说明（AQL 2.5/n=80 对 5% 不良率的漏检概率约 25%）经二项分布近似验算合理；
- PB-DOE 的全因子/部分因子/CCD/Taguchi 选择逻辑、实验次数公式、六步流程、确认实验要求技术上正确；
- 四份 playbook 的 editorial-rules.json 禁用表述（零投诉、100% 合格/杜绝、彻底杜绝、世界级、美标限值等）扫描未命中；
- 引用的标准编号（AATCC 22, AATCC 135, ASTM D1776, ASTM D5430, ANSI/ASQ Z1.4）均在 registry/standards.json 中存在且 status 为 active。
