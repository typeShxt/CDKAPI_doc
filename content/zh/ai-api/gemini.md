---
title: "Gemini 接口"
summary: "Gemini generateContent 格式。"
sort: 2
---

# Gemini 接口

路由：`POST /v1beta/models/{model}:{action}`，例如 `generateContent`、`streamGenerateContent`。认证使用 `x-goog-api-key` 请求头或 `key` 查询参数。

```bash
curl "https://YOUR_DOMAIN/v1beta/models/MODEL_NAME:generateContent" \
  -H "x-goog-api-key: sk-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contents": [{"parts": [{"text": "你好"}]}]}'
```

`GET /v1beta/models` 返回 Gemini 格式的模型列表。`:countTokens` 当前未开放。
