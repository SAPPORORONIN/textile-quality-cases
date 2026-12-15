---
id: "GOV-12"
title: "文风规范"
docType: "governance"
owner: null
status: "draft"
version: "0.1.1"
reviewedAt: null
updatedAt: "2026-12-15"
---
# 文风规范

> 草稿，待评审。本页是全站文字的统一写法，按现有大多数页面的写法整理。标为“自动检查”的规则由 `npm run check:style` 检查，其中能机械修改的可以用 `node scripts/check-style.mjs --fix` 修改；已批准的文档不在检查范围，按 [GOV-07](doc:GOV-07) 走变更控制。写作内容的要求（数字口径、处置、STAR）见 [GOV-02](doc:GOV-02)。

## 1. 视角
- 案例正文、SOP、方法工具页、参考文档用第三人称，写“品牌 QA”“工厂”“供应商”，不写“我”“我们”。
- STAR 讲稿和案例末尾的简版 STAR 用第一人称“我”，指讲述人；“我们”指讲述人所在的公司或团队。
- 面试题库和使用说明可以直接对读者说“你”。
- 消费者评论、对话等引语照录，放在引号里。

## 2. 术语与中英对照
同一个概念全站只用一个写法；首次出现可在括号里附英文或缩写。

| 中文 | English | 说明 |
| :--- | :--- | :--- |
| 大货 | bulk production | 不写“批量生产” |
| 产前会 | pre-production meeting (PPM) | 不写 `PP 会`、`PP 会议`；英文首次写全称，之后写 PPM |
| 产前样（PP 样） | PP sample | |
| 首件 | first article | 首件检验写 first article inspection（FAI）；不写 `first piece`（自动检查） |
| 中期检验（中查） | inline inspection | 不写 `in-line` |
| 尾查 / 终检 | end-of-line inspection / final inspection | |
| 来料检验（IQC） | incoming inspection | |
| 不合格品 | nonconforming product | 英文不写 `non-conforming` |
| 纠正措施 | corrective action | |
| 质量原因退货率 | quality return rate | 与 [GOV-03](doc:GOV-03) 一致，不写 `quality-related return rate` |
| 第三方实验室 | third-party lab | |
| 克重 | fabric weight | 数值写 g/m²，GSM 可作缩写 |
| 色牢度 | colorfastness | |
| 缩率 | dimensional change / shrinkage | |

英文用美式拼写：color、fiber、center、labor、analyze、canceled。专有名称和标准原题照原文，不改拼写，如 Colour Index、ISO 105 系列的 Colour Fastness 标题、International Labour Organization。

## 3. 数字、单位与货币（自动检查）
- 千位以上用千分位：12,000、3,000 万件；中文大额可写“约 64 万美元”。
- 美元金额写 $12,000，$ 后不空格；不写 `USD 12,000`、`12,000 USD` 或 `$12,000 USD`。英文大额可写 $1.2M、$18K。
- 百分号紧贴数字：5%。数值范围用 en dash（–），两侧不空格：3–5 次、$0.30–0.50、10–12%；中文也可以写“3 至 5 周”。
- 牌号（如 18-8 不锈钢）和标准编号里的年份（如 ANSI/ISEA 107-2020、AS/NZS 4602.1-2011）用连字符，不是范围，不改。
- 数字与单位之间空一格：0.025 mm、180 g/m²、62 lbf；% 和角度 ° 紧贴数字。
- 温度写 40 °C，不用 `℃`；面积单位用上标：g/m²、m²。
- 标准与法规编号照原文：ISO 2859-1、16 CFR 1610、15(b)、ΔE CMC(2:1)，其中的连字符和括号不改。

## 4. 标点（自动检查）
- 中文句子用全角标点：，。；：？！（）“”‘’……。冒号、括号跟着句子走：句子是中文就用“：”“（）”，括号里是英文也一样，如“产前会（Pre-Production Meeting）”；英文句子、编号与时间（6330:2012、10:30）用半角。
- 中文引号用“”，引号里再引用用‘’，不用直引号 `"` 和 `「」`。英文用直引号 `"` 和 `'`。
- 汉字与英文、数字、$、% 之间空一格：“FOB 增加约 5%”；全角标点前后不加空格，序号写“一、背景”。
- 连接号：中文用“—”连接相关的词（“订单行—组件—箱号”），用“——”表示破折号。

## 5. 草稿、版本与状态
- 状态只写在 front matter 的 `status` 里，取值 `draft`（草稿）、`approved`（已批准）、`generated`（构建生成）、`retired`（已退役）；站点按界面语言显示中文或英文标签。
- 正文中文写“草稿”“已批准”；字段值写在代码格式里，如 `draft`。
- 草稿文档可以在正文开头用一句“> 草稿，待评审。”说明用途；`status` 改为 `approved` 时删掉这句（自动检查）。
- 版本号写三段 x.y.z：第一次评审前用 0.x.y，评审通过后从 1.0.0 起；文字修正升修订号，内容变化升次版本（[GOV-07](doc:GOV-07)）。正文提到版本写“0.6.0 版”或“version 0.6.0”，不写 `v0.6` 或 `0.6`。

## 6. 标题与编号
- 文档 ID 前缀对应类型（自动检查）：GOV 治理、PB 方法工具、SOP 作业程序、REF 参考、FW 管理框架、INT 面试、TPL 模板、FORM 工厂表单；案例 APP、HT、RM、SYS 加三位流水号，永不复用。
- front matter 的 `title` 与正文一级标题一致（自动检查），中英文各自一致。
- 标题写内容，不加“权威”“宝典”“卓越”“实战”“经典”等修饰词，正文小标题也一样（照录面试官原话的问句除外）；编号放在标题末尾的括号里，如“变更控制 SOP（F-24）”。
- 新文件名用小写英文加连字符（`f24-change-control.md`）；治理文件用 `GOV-NN_slug.md`。

## 7. 暂不自动处理的情况
以下情况要人工判断，检查只提醒、不修改：公式里的半角括号；表示英寸的直引号（如 `1/4"`，同一行有两个也不会配成引号）；TeX 公式（`$…$`、`$$…$$`）照公式写法，用半角括号，不检查；标题里的修饰词；案例正文里出现的“我”。
