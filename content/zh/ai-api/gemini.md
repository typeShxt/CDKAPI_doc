---
title: "Gemini 接口"
seoTitle: "Gemini API 中转接入教程 | CDKAPI"
summary: "通过 CDKAPI 的 Gemini API 中转调用 Gemini 模型：generateContent 与流式接口的地址、认证方式、cURL 示例与常见报错排查。"
keywords: "gemini api 中转，gemini api，gemini 接口，gemini api 教程"
icon: braces
sort: 2
---

# Gemini 接口

CDKAPI 提供 Gemini 原生格式的接口，路径、请求体与 Google 官方 `generateContent` 一致。已有 Gemini 代码时，通常只需要替换地址和密钥。

只想在终端里用 Gemini 写代码？直接看 [Gemini CLI 安装配置](/zh/cli/gemini-cli)，不需要手写请求。

## 地址与认证

| 项目 | 值 |
| --- | --- |
| API 根地址 | `https://www.cdkapi.com` |
| 路由 | `POST /v1beta/models/{model}:{action}` |
| 常用 action | `generateContent`（一次性返回）、`streamGenerateContent`（流式） |
| 认证 | 请求头 `x-goog-api-key: sk-YOUR_KEY`，或查询参数 `?key=sk-YOUR_KEY` |

密钥使用你在 CDKAPI 控制台创建的 API Key，不是 Google AI Studio 的密钥。创建方法见 [API Key 管理](/zh/guides/api-keys)。

优先使用请求头传密钥。查询参数会出现在完整 URL 里，更容易被日志、代理或截图泄露。

## 发送第一个请求

把 `MODEL_NAME` 换成你的分组下可用的 Gemini 模型名，`sk-YOUR_KEY` 换成自己的密钥：

```bash
curl "https://www.cdkapi.com/v1beta/models/MODEL_NAME:generateContent" \
  -H "x-goog-api-key: sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"parts": [{"text": "你好"}]}]}'
```

模型名写在 URL 路径里，不写在请求体里。这是 Gemini 格式和 OpenAI 格式最容易搞混的地方。

## 查询可用模型

```bash
curl "https://www.cdkapi.com/v1beta/models" -H "x-goog-api-key: sk-YOUR_KEY"
```

返回 Gemini 格式的模型列表。能调用哪些模型取决于密钥绑定的分组，详见[模型列表](/zh/ai-api/models)与[模型与分组](/zh/guides/models)。

## 当前限制

- `:countTokens` 当前未开放，调用会失败。需要估算用量时，以[用量日志](/zh/guides/usage)中的实际记录为准。
- 某个 action 能否成功，还取决于所选模型对应的渠道是否支持。

## 常见报错

| 表现 | 优先检查 |
| --- | --- |
| 401 / 鉴权失败 | 密钥是否完整复制、是否已停用；请求头名称是否为 `x-goog-api-key` |
| 404 / 路径错误 | 是否误加了 `/v1`。Gemini 格式使用 `/v1beta/models/...`，根地址不带 `/v1` |
| 模型不存在 | 模型名是否写在 URL 路径中；该模型是否在密钥绑定的分组内 |
| 连接超时 | 本机网络与代理规则，详见[线路说明](/zh/guides/endpoints) |

更多问题见 [Gemini CLI 常见问题](/zh/faq/gemini-cli)。

## 相关文档

- [Gemini CLI 安装配置](/zh/cli/gemini-cli)
- [Claude 接口](/zh/ai-api/claude)
- [OpenAI 兼容接口](/zh/ai-api/openai)
- [线路说明](/zh/guides/endpoints)
