---
title: "OpenAI 兼容接口"
summary: "Chat Completions、Responses、Embeddings 等。"
sort: 0
---

# OpenAI 兼容接口

认证：`Authorization: Bearer sk-YOUR_KEY`。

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

## 请求示例

```bash
curl https://YOUR_DOMAIN/v1/chat/completions \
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

## 流式响应

在请求中加入 `"stream": true`，响应为 `text/event-stream`，以 `data: [DONE]` 结束。
