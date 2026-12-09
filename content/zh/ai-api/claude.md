---
title: "Claude 接口"
summary: "Anthropic Messages 格式。"
sort: 1
---

# Claude 接口

路由：`POST /v1/messages`。认证使用 `x-api-key` 请求头（同时带上 `anthropic-version`），也可以用 `Authorization: Bearer`。

```bash
curl https://YOUR_DOMAIN/v1/messages \
  -H "x-api-key: sk-YOUR_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "MODEL_NAME",
    "max_tokens": 1024,
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

同时带有 `x-api-key` 和 `anthropic-version` 时，`GET /v1/models` 返回 Claude 格式的模型列表。

`/v1/messages/count_tokens` 当前未开放。
