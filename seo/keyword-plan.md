# CDKAPI 文档站关键词规划

- 数据：`keywords/` 下两份导出，合并去重后 **108 个关键词，合计印象数 368,205**
  - [KeywordStats_2026_12_11.csv](keywords/KeywordStats_2026_12_11.csv)（50 词）
  - [KeywordStats_2026_12_11 (1).csv](keywords/KeywordStats_2026_12_11%20(1).csv)（93 词）
- 字段：关键字、趋势（各期数值）、印象数。格式与 Bing Webmaster 关键词研究导出一致，**反映的是 Bing 搜索量，不代表百度或 Google**。同一关键词在两份文件中重复时取较大值。
- 重新统计：`node seo/keyword-stats.mjs seo/keywords/*.csv`

## 1. 分类结果

| 分类 | 词数 | 印象数 | 占比 | 处理 |
|---|---:|---:|---:|---|
| 竞品与工具品牌 | 33 | 201,470 | 54.7% | 不做 |
| 中转核心词 | 48 | 138,382 | 37.6% | 已写入现有页面（第 2 节） |
| 推荐 / 测评 | 11 | 18,862 | 5.1% | 第二阶段评估（第 3 节） |
| 排行榜 | 6 | 4,365 | 1.2% | 第二阶段评估 |
| 无关 / 噪音 | 5 | 2,841 | 0.8% | 不做 |
| 疑问 / 解释 | 3 | 1,170 | 0.3% | 第二阶段候选 |
| 其他 | 2 | 1,115 | 0.3% | 不做 |

**一半以上的量在竞品品牌词上，做不了。** 其中 aizex 56,987、云雾商店 86,112、xsimple 9,948、北望江山 10,807、ccmax 1,442、claude kiro 889，以及 totokens、天天中转站、忘忧api、lazyman 等中小平台。搜这些词的用户已经在用别家，转化极低，还有商标风险。

**噪音词**：垃圾站、信息工程大学学报、api.com、transfer station、api站，与业务无关。

## 2. 已落地：关键词与页面对应

只改中文页的 `<title>`（frontmatter 新增 `seoTitle`）和 description（`summary`）。侧边栏名称和页面 H1 不变。

| 关键词（印象数） | 页面 | 改动 |
|---|---|---|
| 中转站 49,803 · api中转站 20,428 · ai中转站 15,562 · 中转站api 9,709 · 模型中转站 1,167 · 大模型中转站 1,608 | `/zh/start/introduction` | title、description，正文首段加“也就是常说的 AI API 中转站” |
| api中转 2,014 · 中转api 438 · api 中转站 553 | `/zh/guides/endpoints` | title、description |
| claude 中转站 1,273 · claude 中转 655 · claude api 中转 563 · claude code 中转站 336 | `/zh/cli/claude-code` | title、description |
| codex中转站 3,338 · codex中转 831 · codex api中转站 449 · codex api中转 432 | `/zh/cli/codex` | title、description |
| chatgpt中转站 3,720 | `/zh/desktop/chatgpt-desktop` | title、description |
| gemini 中转站 618 · gemini中转 1,162 · gemini api 中转站 426 | `/zh/cli/gemini-cli` | title、description |
| deepseek 中转站 497 · deepseek 中转 122 | `/zh/cli/deepseek-claude-code` | title、description |
| 国模中转站 277 | `/zh/cli/glm-claude-code`、`/zh/cli/kimi-code` | 只改 description |

原则：每页只自然加入一次“中转”，不堆砌；表述以页面已有内容为准，不新增未经验证的能力描述。

## 3. 关键词簇与趋势

| 簇 | 代表词 | 合计 | 趋势 |
|---|---|---:|---|
| GPT / ChatGPT | gpt中转站 7,205、chatgpt中转站 3,720、gpt 中转站 957 | ≈16,000 | 整体下行 ▼ |
| Codex | codex中转站 3,338、codex中转 831 | ≈6,600 | 下行 ▼ |
| Claude | claude 中转站 1,273、claude 中转 655 | ≈2,900 | 上行 ▲ |
| Gemini | gemini中转 1,162、gemini 中转站 618 | ≈2,500 | 上行 ▲ |
| DeepSeek / 国模 | deepseek 中转站 497、国模中转站 277 | ≈900 | 平稳 |

Gemini 和 Claude 是唯二明显上涨的簇，Gemini 相关词 13 期内翻了约 3 倍，应优先补内容。

## 4. 第二阶段候选（待确认）

按优先级：

1. **Gemini API 中转接入**：承接 gemini中转、gemini 中转站、gemini api 中转站（约 2,500），是趋势最好的簇。
2. **Claude / GPT API 中转接入**：对应未构建的 `content/zh/ai-api/claude.md`、`openai.md`，承接 claude api 中转、gpt api中转站。
3. **什么是 API 中转站**：承接 ai中转站是什么 497、中转站是什么意思 347、中转站是什么 326。纯解释型内容，不夸大，适合做入口页。
4. **国产模型中转汇总**：把 DeepSeek、GLM、Kimi 合并到一页，承接国模中转站、deepseek 中转站、大模型中转站。
5. **如何验证中转站返回的是真模型**：承接中转站检测网站 118、claude中转站检测 37。只写可复现的验证方法，不点名其他平台。
6. **如何选择 API 中转站**：承接推荐、测评、排行类合计约 23,000。建议写成选型标准，不做“把 CDKAPI 排第一”的排行榜；这类页面容易被判低质，也有广告合规风险。

不建议做的词：免费api中转站 601、便宜的中转站 15（与定价模式不符，写了会误导）、github中转站 249、ai视频中转站 34（业务不覆盖）、antigravity 中转站 16（量太小，现有 Antigravity 页面已覆盖）。

第 1–2 项取决于 `ai-api` 目录是否启用，需要你先定。
