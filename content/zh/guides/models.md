---
title: "模型与分组"
seoTitle: "模型与分组：模型广场、分组倍率与价格单位 | CDKAPI"
summary: "在模型广场挑选模型与分组，核对协议类型、客户端限制、输入输出价格单位、分组倍率与实时运行状态，确认线路能否支撑你的用途。"
keywords: "模型广场，模型分组，分组倍率，claude gpt gemini 模型"
icon: boxes
sort: 5
---

# 模型与分组

先[登录](/zh/guides/account)，打开[模型广场](https://cdkapi.com/pricing)。模型决定能力，分组决定能用哪些模型、走哪种接口协议、按多少倍率计费。同一个模型在不同分组的协议、价格和可用状态可能不同。

## 怎么选分组

| 客户端或用途 | 建议分组 |
| --- | --- |
| Claude Code | CCMAX（推荐）、CC-均衡、CC-特惠 |
| Codex | GPT-优质、GPT-特惠 |
| Gemini CLI、Antigravity | Gemini |
| Grok Build | Grok |
| 在 Claude Code 中使用 DeepSeek | DeepSeek |

倍率越低价格越低，倍率越高通常渠道质量越好。卡片单价已经含分组倍率，算账时不要再乘一次，详见[定价说明](/zh/guides/pricing)。

## Claude 系列

三个 CC 分组覆盖同一批 Claude 模型，区别在倍率和渠道。

::: groups

::: group CCMAX
高质量 Claude 渠道，使用 Claude Code 建议选择此分组。
:::

::: group CC-均衡
第三方较为稳定的渠道。
:::

::: group CC-特惠
优惠的 Claude 分组。
:::

:::

## GPT / Codex 系列

::: groups

::: group GPT-优质
高质量 GPT 渠道，使用 Codex 建议选择此分组。
:::

::: group GPT-特惠
优惠的 GPT 分组。
:::

:::

## Gemini 系列

::: groups

::: group Gemini
Gemini 优惠渠道，Gemini CLI、Antigravity 等客户端选择此分组。
:::

:::

## DeepSeek 系列

::: groups

::: group DeepSeek
DeepSeek 优惠渠道。
:::

:::

## Grok 系列

::: groups

::: group Grok
Grok 优惠渠道。
:::

:::

## 协议与地址怎么对应

模型名字相似不代表协议相同。分组支持哪种接口格式，以上面的请求格式为准；客户端配置时按对应教程选择协议。

API 地址从[控制台总览的「API 信息」](https://cdkapi.com/dashboard/overview)或[线路说明](/zh/guides/endpoints)核对。官网地址、模型名称和 API 地址分别填在不同位置，不要混用。

## 价格怎么算

文本按 token 计费，输入、输出和缓存可能有不同单价；`gpt-image` 系列按张计费，每张 ￥0.1。模型广场显示的是**已含分组倍率**的人民币单价，实际扣费到[用量日志](/zh/guides/usage)核对。

## 遇到问题

| 情况 | 处理方法 |
| --- | --- |
| 找不到模型 | 检查搜索词和厂商、分组筛选，确认当前账户与分组是否可用。 |
| 模型可见但客户端不能调用 | 核对密钥分组、模型标识、协议与客户端使用限制。 |
| 分组异常或维护 | 查看服务状态，按提示等待或选择其他可用分组。 |
| 改了分组后费用不同 | 新请求按新分组计费，重新核对价格和日志。 |

## 下一步

[创建 API Key](/zh/guides/api-keys)，发送简短测试请求，再[核对用量](/zh/guides/usage)。
