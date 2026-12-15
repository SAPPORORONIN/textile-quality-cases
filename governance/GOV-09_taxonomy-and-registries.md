---
id: "GOV-09"
title: "分类体系与注册表维护"
docType: "governance"
owner: null
status: "approved"
version: "2.4.0"
reviewedAt: "2026-12-15"
updatedAt: "2026-12-15"
---
# 分类体系与注册表维护

## 1. 注册表一览
| 文件 | 内容 | 维护人 | 校验器如何使用 |
| :--- | :--- | :--- | :--- |
| `registry/taxonomy.json` | 领域、阶段、案例类型、失效模式、专业、工具、处置决策、来源属性、评审状态、ID 前缀、台账口径、注册表与文档的状态值 | 库主 | 案例字段必须取自这里的枚举值 |
| `registry/standards.json` | 检测方法与标准：机构、编号、状态、类型、现行版本、来源链接、核实日期 | 注册表维护人 | 撤销或术语类标准被当作方法引用时报错；缺少 `edition` 字段、或未核实就填写 `edition` 时报错 |
| `registry/regulations.json` | 法规：辖区、机构、条款、要点、状态、来源、核实日期 | 注册表维护人（合规） | 已废止法规只能作为历史引用；未核实/过期给警告 |
| `registry/metrics.json` | 指标定义：单位、类型、方向、是否允许 Cpk | 库主 | 指标 ID 必须存在；等级型指标禁止 Cpk |
| `registry/editorial-rules.json` | 禁用表述、品牌名单、数字检查级别 | 库主 | 叙述扫描 |
| `registry/case-schema.json` | `case.json` 的字段清单 | 库主 | 缺少必备字段或出现清单之外的字段时报错 |

## 2. 分类维度
一个案例同时有以下标签，用于检索与统计：
- **领域** `domain`：服装 / 家纺 / 原料与辅料 / 体系与供应链；
- **阶段** `stage`：问题被发现的环节（产前/开发、产中、出货/到港、售后），不是根因发生的环节；
- **类型** `caseType`：质量事故、产前门禁、持续改进、体系建设；
- **失效模式** `failureModes`（可多选）；
- **专业** `disciplines`（可多选）；
- **工具** `tools`（可多选）。

## 3. 新增枚举值
1. 先确认现有值不能覆盖；
2. 在 taxonomy 中新增，写清中文名与定义；
3. 在 CHANGELOG 记录；
4. 同一概念不允许出现两个 ID（如 `seam-burst` 与 `seam-failure`）。

## 4. 注册表条目新增与核实
- 新增标准/法规时至少填写：编号、标题、类型/状态、来源链接；`verifiedAt` 只有在对照来源核实后才填写；
- 标准条目都有 `edition` 字段：核实时照录官方目录页上的现行版本编号，并把 `sourceUrl` 指向该页；未核实或查不到填 `null`（写法见 [GOV-04](doc:GOV-04) §2）；
- 每季度复盘时导出“未核实 / 即将过期”清单（站点“治理健康度”页面直接显示），由维护人逐条处理。

## 5. 品牌名单的匹配方式
- `brandWatchlist.names` 只扫描案例（`scope: cases`），区分大小写，按整词匹配：名称前后紧接英文字母时不算命中，紧接汉字、数字或标点仍算命中。例如“Target门店”会报错，“Targeting”不会。
- 部分零售商名称同时是普通英文单词（如 Target、Gap）。本版正文用中文书写，这类单词很少以英文出现，所以只用 `names` 整词匹配；需要表达其普通含义时（如“目标值”“差距”）用中文。
- 英文版正文为英文，另设 `brandWatchlist.patterns`，只在零售语境下匹配（如“Target stores”“Gap Inc.”），避免把指标表中的“Target”等普通用法误报。本版目前没有 `patterns` 字段。

## 6. 文档类型与目录
文档按类型放在固定目录，ID 前缀与类型对应（校验器检查）。新增类型要同时改校验脚本、站点导航和 [GOV-12](doc:GOV-12) 的前缀清单，并在 CHANGELOG 记录。

| 目录 | `docType` | ID 前缀 | 内容 |
| :--- | :--- | :--- | :--- |
| `governance/` | `governance` | GOV | 治理文件 |
| `playbooks/` | `playbook` | PB | 方法与工具 |
| `sops/` | `sop` | SOP | 作业程序和工厂 SOP 基座 |
| `references/` | `reference` | REF | 参考资料 |
| `frameworks/` | `framework` | FW | 管理框架 |
| `interview/` | `interview` | INT | 面试材料 |
| `templates/` | `template` | TPL | 写作模板 |
| `forms/` | `form` | FORM | 工厂表单：现场填写的记录单，每份对应一份或几份 SOP |

工厂表单另有两项自动检查：评估打分表的控制点行与 [SOP-BASE-02](doc:SOP-BASE-02) 逐行一致，红线项和首次评估必查项标为必查；送测申请单只引用有效、已核实的标准和现行法规。
