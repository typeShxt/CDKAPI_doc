---
title: "Claude 接口"
seoTitle: "Claude API 中转接入教程 | CDKAPI"
summary: "通过 CDKAPI 的 Claude API 中转调用 Claude 模型：Messages 接口地址、认证请求头、cURL 示例、模型列表查询与常见报错排查。"
keywords: "claude api 中转，claude api，claude 接口，claude api 教程"
icon: braces
sort: 1
---

# Claude 接口

CDKAPI 提供 Anthropic Messages 格式的接口，请求体与 Anthropic 官方 `/v1/messages` 一致。已有 Claude 代码时，通常只需要替换地址和密钥。

只想在终端里用 Claude 写代码？直接看 [Claude Code 安装配置](/zh/cli/claude-code)，不需要手写请求。

## 地址与认证

| 项目 | 值 |
| --- | --- |
| API 根地址 | `https://www.cdkapi.com` |
| 路由 | `POST /v1/messages` |
| 认证 | 请求头 `x-api-key: sk-YOUR_KEY`，同时带上 `anthropic-version`；也可以用 `Authorization: Bearer sk-YOUR_KEY` |

密钥使用你在 CDKAPI 控制台创建的 API Key，不是 Anthropic 官方控制台的密钥。创建方法见 [API Key 管理](/zh/guides/api-keys)。

## 发送第一个请求

把 `MODEL_NAME` 换成你的分组下可用的模型名，`sk-YOUR_KEY` 换成自己的密钥：

```bash
curl https://www.cdkapi.com/v1/messages \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

Messages 格式要求填写 `max_tokens`，这一点和 OpenAI 的 Chat Completions 不同。

## 查询可用模型

请求头同时带有 `x-api-key` 和 `anthropic-version` 时，`GET /v1/models` 返回 Claude 格式的模型列表：

```bash
curl https://www.cdkapi.com/v1/models \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01"
```

能调用哪些模型取决于密钥绑定的分组，详见[模型列表](/zh/ai-api/models)与[模型与分组](/zh/guides/models)。

## 当前限制

- `/v1/messages/count_tokens` 当前未开放，调用会失败。需要核对用量时，以[用量日志](/zh/guides/usage)中的实际记录为准。
- 能否成功还取决于所选模型对应的渠道是否支持该请求。

## 常见报错

| 表现 | 优先检查 |
| --- | --- |
| 401 / 鉴权失败 | 密钥是否完整复制、是否已停用；请求头是否为 `x-api-key` 或 `Authorization: Bearer` |
| 404 / 路径重复 | 完整地址应为 `https://www.cdkapi.com/v1/messages`。客户端只要根地址时，不要再手动加 `/v1` |
| 模型不可用 | 模型名是否与模型列表一致；该模型是否在密钥绑定的分组内 |
| 连接超时 | 本机网络与代理规则，详见[线路说明](/zh/guides/endpoints) |

Claude Code 相关的报错见 [Claude Code 常见问题](/zh/faq/claude-code)。

## 相关文档

- [Claude Code 安装配置](/zh/cli/claude-code)
- [OpenAI 兼容接口](/zh/ai-api/openai)
- [Gemini 接口](/zh/ai-api/gemini)
- [线路说明](/zh/guides/endpoints)
