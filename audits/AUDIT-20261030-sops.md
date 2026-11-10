# 审计报告：4 个新增 SOP

- 审计日期：2026-10-30
- 审计范围：SOP-IQC、SOP-RCL、SOP-8D、SOP-PPM
- 校验器结果：未运行（SOP 文件不在校验器的案例检查范围内）
- 发现汇总：Critical 0 / Major 1 / Minor 2 / Observation 0

---

## 发现

### F-01 [Major｜已证实] SOP-IQC 纽扣拉力测试引用了错误的 ASTM 标准

- **位置**：`sops/incoming-inspection.md:110`
- **原文**：「拉力测试（≥ 15 lbs，ASTM D7138）」
- **问题**：ASTM D7138 的实际标题是 *Standard Test Method to Determine Melting Temperature of Synthetic Fibers*（合成纤维熔点测定），与纽扣附着强力无关。纽扣（tack and prong 类型）附着强力的正确标准是 ASTM D7842/D7842M *Standard Test Method for Holding Strength of Tack and Prong Fastener Attached Buttons*。15 lbs 的最低要求值本身在行业实践中是合理的，但方法号完全错误。
- **依据**：ASTM 官方目录及标准销售页面确认 D7138 为熔点测试方法；D7842 为纽扣附着强力测试方法。
- **影响**：IQC 操作人员若按标准号查找方法，将得到一份熔点测试规程而非拉力测试规程，导致无法执行检验或执行错误检验。
- **修正方向**：将 ASTM D7138 更正为 ASTM D7842/D7842M，并注明 D7842 适用于 tack-and-prong 类纽扣；对于缝制纽扣，应注明按客户规格或内部方法执行拉力测试。

---

### F-02 [Minor｜已证实] SOP-RCL 引用了错误的 16 CFR 1115.13 小节号

- **位置**：`sops/product-recall.md:118`
- **原文**：「16 CFR 1115.13(d) 要求"立即"报告」
- **问题**：16 CFR 1115.13(d) 规定的是完整报告（full report）的内容要求和信息补充义务，并不包含"立即"（immediately）的时限要求。"立即"报告义务出现在 16 CFR 1115.13(c)，该小节要求企业在获得合理支持结论后"immediately"提交初步报告（initial report）。
- **依据**：Cornell Law Institute eCFR 全文：1115.13(c) 包含 "immediately after obtaining information" 语句；1115.13(d) 无此语句。
- **影响**：合规培训或法务审查时可能按 (d) 小节去核实原文而找不到对应条款，降低文件可信度。结论本身（需立即报告）是正确的，不影响实际操作。
- **修正方向**：将 "(d)" 更正为 "(c)"。

---

### F-03 [Minor｜已证实] SOP-PPM 色差红旗阈值未指定色差公式

- **位置**：`sops/pre-production-meeting.md:74`
- **原文**：「ΔE > 1.0」
- **问题**：ΔE 的数值随色差公式不同而差异显著。同一对色样在 CIE ΔE*ab、CMC(2:1)、CIEDE2000 三种公式下可给出不同结果，差异可达 0.3–0.5 个单位。未注明公式和光源/观察者条件（如 D65/10°），阈值 1.0 的判定结果不可复现。
- **依据**：行业实践中，零售商规格通常会注明 "ΔE CMC(2:1) ≤ 1.0 under D65/10°" 或 "CIEDE2000 ≤ 1.0"。SOP-IQC 第 89 行已正确引用了 AATCC 173 作为色差评价方法，但 SOP-PPM 的红旗规则未对应到具体方法和公式。
- **影响**：工厂品质经理与品牌 QA 使用不同色差公式时，同一批面料可能一方判定红旗、另一方判定通过，造成争议和延误。
- **修正方向**：在 ΔE > 1.0 后补充公式名称与光源条件（如 "CIEDE2000, D65/10°"），或引用 SOP-IQC 中的 AATCC 173 条件。

---

## 需要作者补充的信息

无。

## 已核对范围

以下维度已逐项检查，未发现需要报告的问题：

- **交叉引用完整性**：四个 SOP 中所有 `case:` 引用（SYS-009、SYS-011、SYS-012、RM-005–RM-008、APP-012）均在 `cases/` 目录下存在对应文件夹；所有 `doc:` 引用（PB-AQL、PB-MSA、PB-SPC、PB-RCA、PB-FMEA、PB-QCP、SOP-IQC、SOP-DFQ、SOP-RCL）均在 `playbooks/` 或 `sops/` 中存在对应文件且 ID 匹配。
- **法规引用准确性**：16 CFR 1610（服装燃烧性）、CPSIA Sec. 101（铅含量）、CPSA Sec. 15(b)/Sec. 20（报告义务与罚则）、16 CFR 1115（报告程序）、16 CFR 1120（绳带实质性危害清单）、16 CFR 1615/1616（儿童睡衣燃烧性）均核实正确。saferproducts.gov 作为 Section 15(b) 报告提交入口经 CPSC 官网确认正确。
- **测试方法引用**（除 F-01 外）：ASTM D5430（四分制）、ASTM D3776（克重）、AATCC 173（色差）、AATCC 135/150（缩水率）、AATCC 61/8（色牢度）、ASTM D1424（撕破）、ASTM D3786（顶破）、AATCC 112（甲醛）、CPSC-CH-E1001（铅）、AATCC 22（拒水）、AATCC 81（pH）均为正确方法且适用条件匹配。
- **编辑规则合规**：四个 SOP 中出现的"确保""必须""100% 检验/筛选/复检"均为标准 SOP 程序性用语，不属于 `registry/editorial-rules.json` 中的禁用表述模式（禁用模式针对的是结果性绝对化表述如"100% 合格""零缺陷"等）。未发现品牌名称泄露。
- **流程完整性**：SOP-IQC 涵盖收货→检验→测试→处置→记录完整链条；SOP-RCL 涵盖触发→分级→追溯→隔离→监管报告→消费者通知→根因→演练；SOP-8D 涵盖 D0–D8 完整 8D 流程加索赔回收与重复问题管理；SOP-PPM 涵盖时机→角色→八项必检→红旗机制→行动追踪→QCP 联动→记录模板。
- **数字一致性**：SOP-8D 引用的 SYS-011 数字（索赔回收率 28%→61%、重复问题率 34%→12%）与 SYS-011 case.json 中的 metrics 一致。
- **技术合理性**（除已报告发现外）：四分制判定标准（≤ 28 或 ≤ 40 分/100 码）、验布速度（≤ 15 码/分钟）、供应商质量等级转换规则、AQL 抽检方案联动逻辑、8D 时限设定、召回响应分级与时限、产前会红旗阈值（克重偏差 > 5%、缩水差异 > 2%、尺寸偏差 > 1 cm）均在行业合理范围内。
