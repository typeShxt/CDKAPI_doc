---
title: "模型列表"
seoTitle: "查询可用模型：三种格式的模型列表接口 | CDKAPI"
summary: "用 CDKAPI 的模型列表接口查询密钥当前可调用的模型：OpenAI、Claude、Gemini 三种格式的请求方式，以及模型名该填在哪里。"
keywords: "模型列表，模型列表接口，cdkapi 模型"
icon: list
sort: 3
---

# 模型列表

能调用哪些模型取决于你的密钥绑定的分组。写代码前先查一次模型列表，把返回的模型名原样填进请求，可以避开大部分“模型不存在”报错。

## 三种格式的查询方式

**OpenAI 格式**：

```bash
curl https://www.cdkapi.com/v1/models -H "Authorization: Bearer sk-YOUR_KEY"
```

**Claude 格式**：同时带上 `x-api-key` 和 `anthropic-version` 时返回 Claude 格式的列表。

```bash
curl https://www.cdkapi.com/v1/models \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01"
```

**Gemini 格式**：

```bash
curl "https://www.cdkapi.com/v1beta/models" -H "x-goog-api-key: sk-YOUR_KEY"
```

## 模型名填在哪里

| 接口格式 | 模型名位置 |
| --- | --- |
| OpenAI（Chat Completions、Responses） | 请求体的 `model` 字段 |
| Claude（Messages） | 请求体的 `model` 字段 |
| Gemini（generateContent） | URL 路径：`/v1beta/models/{model}:generateContent` |

## 价格与分组

模型的价格见控制台的「模型价格」页面。分组、倍率和接口格式的说明见[模型与分组](/zh/guides/models)，计费方式见[定价说明](/zh/guides/pricing)。

## 相关文档

- [OpenAI 兼容接口](/zh/ai-api/openai)
- [Claude 接口](/zh/ai-api/claude)
- [Gemini 接口](/zh/ai-api/gemini)
