---
title: "OpenAI 兼容接口"
seoTitle: "GPT API 中转：OpenAI 兼容接口 | CDKAPI"
summary: "通过 CDKAPI 的 GPT API 中转调用 OpenAI 兼容接口：Chat Completions 与 Responses 的地址、认证、cURL 示例、流式输出与常见报错。"
keywords: "gpt api 中转，openai 兼容接口，chat completions，responses api"
icon: braces
sort: 0
---

# OpenAI 兼容接口

CDKAPI 提供 OpenAI 兼容格式的接口，路径和请求体与 OpenAI 官方一致。已经在用 OpenAI SDK 或其他兼容客户端时，只需要替换 Base URL 和密钥。

只想用 Codex 写代码？直接看 [Codex 安装配置](/zh/cli/codex)，不需要手写请求。

## 地址与认证

| 项目 | 值 |
| --- | --- |
| Base URL | `https://www.cdkapi.com/v1` |
| 认证 | 请求头 `Authorization: Bearer sk-YOUR_KEY` |

密钥使用你在 CDKAPI 控制台创建的 API Key，不是 OpenAI 官方的密钥。创建方法见 [API Key 管理](/zh/guides/api-keys)。

OpenAI 格式的 Base URL **需要带 `/v1`**，这一点和 Claude、Gemini 格式不同。

## 已注册的路由

| 路径 | 方法 | 说明 |
| --- | --- | --- |
| `/v1/chat/completions` | POST | 对话补全 |
| `/v1/completions` | POST | 文本补全 |
| `/v1/responses` | POST | Responses API |
| `/v1/responses/compact` | POST | Responses 压缩 |
| `/v1/embeddings` | POST | 向量 |
| `/v1/moderations` | POST | 内容审核 |
| `/v1/audio/transcriptions` | POST | 语音转文字 |
| `/v1/audio/translations` | POST | 语音翻译 |
| `/v1/audio/speech` | POST | 文字转语音 |
| `/v1/rerank` | POST | 重排序 |
| `/v1/models` | GET | 模型列表 |

文件、微调类路由已注册但返回「未实现」。某个路由能否成功，还取决于你选择的模型对应的渠道是否支持。

## Chat Completions 请求

把 `MODEL_NAME` 换成你的分组下可用的模型名：

```bash
curl https://www.cdkapi.com/v1/chat/completions \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "MODEL_NAME", "messages": [{"role": "user", "content": "你好"}]}'
```

响应是标准的 Chat Completions JSON：

```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "choices": [{"index": 0, "message": {"role": "assistant", "content": "..."}, "finish_reason": "stop"}],
  "usage": {"prompt_tokens": 9, "completion_tokens": 12, "total_tokens": 21}
}
```

## Responses 请求

GPT 模型优先使用 Responses 格式，Codex 也走这个接口。分组页会标注模型支持的接口格式，详见[模型与分组](/zh/guides/models)。

```bash
curl https://www.cdkapi.com/v1/responses \
  -H "Authorization: Bearer sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "MODEL_NAME", "input": "你好"}'
```

## 流式响应

在请求中加入 `"stream": true`，响应为 `text/event-stream`，以 `data: [DONE]` 结束。

## 常见报错

| 表现 | 优先检查 |
| --- | --- |
| 401 / 鉴权失败 | 密钥是否完整复制、是否已停用；请求头是否为 `Authorization: Bearer` |
| 404 / 路径重复 | 出现 `/v1/v1/...` 说明 Base URL 和请求路径都带了 `/v1` |
| 模型不可用 | 模型名是否与模型列表一致；该模型是否在密钥绑定的分组内；接口格式是否匹配 |
| 连接超时 | 本机网络与代理规则，详见[线路说明](/zh/guides/endpoints) |

Codex 相关的报错见 [Codex 常见问题](/zh/faq/codex)。

## 相关文档

- [Python、Node.js 与 cURL](/zh/sdk/python-node-curl)
- [Codex 安装配置](/zh/cli/codex)
- [Claude 接口](/zh/ai-api/claude)
- [Gemini 接口](/zh/ai-api/gemini)
